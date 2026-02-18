import React, { useContext, useState } from "react";
import { DataContext } from "../DataContext";
import { AuthContext } from "../AuthContext";
import { Link } from "react-router-dom";

export default function YourVideosPage() {
  const { videos, loadingData } = useContext(DataContext);
  const { user } = useContext(AuthContext);

  const [videoDurations, setVideoDurations] = useState({});

  if (loadingData) return <div className="p-4">Loading your videos...</div>;

  
  const yourVideos = videos.filter(
    (video) =>
      video.isUploaded &&
      video.uploaded_by === user?.username
  );

  if (yourVideos.length === 0)
    return <div className="p-4">You have not uploaded any videos yet.</div>;

  const formatDuration = (seconds) => {
    if (!seconds || isNaN(seconds)) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  };

  const formatViews = (num) => {
    if (!num) return "0 views";
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M views";
    if (num >= 1000) return (num / 1000).toFixed(1) + "k views";
    return num + " views";
  };

  return (
    <div className="p-4">
      <h1 className="font-bold text-xl mb-4">Your Videos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {yourVideos.map((video) => {
          const thumbnail = video.thumbnail || "/video-placeholder.png";
          const duration = videoDurations[video.id] || "00:00";

          return (
            <div key={video.id} className="relative">
              {/* hidden video to read duration */}
              {!videoDurations[video.id] && (
                <video
                  src={video.video_link}
                  preload="metadata"
                  className="hidden"
                  onLoadedMetadata={(e) => {
                    const d = formatDuration(e.target.duration);
                    setVideoDurations((prev) => ({
                      ...prev,
                      [video.id]: d,
                    }));
                  }}
                />
              )}

              <Link to={`/video/${video.id}`}>
                <div className="bg-white hover:bg-gray-100 rounded-md overflow-hidden shadow p-2">
                  <div className="aspect-video relative">
                    <img
                      src={thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover rounded-md"
                    />
                    <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-1 rounded">
                      {duration}
                    </span>
                  </div>

                  <div className="p-3 flex gap-2">
                    <div className="w-10 h-10 bg-gray-400 rounded-full" />
                    <div>
                      <h2 className="text-sm font-semibold">
                        {video.title}
                      </h2>

                      <p className="text-xs text-gray-500">
                        {video.uploaded_by} •{" "}
                        {formatViews(video.views_count)} • {video.time}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
