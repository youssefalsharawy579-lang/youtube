// UserProfilePage.jsx
import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function UserProfilePage() {
  const { axiosInstance } = useContext(AuthContext);
  const { username } = useParams();

  const [userProfile, setUserProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [videoDurations, setVideoDurations] = useState({});
  const [loading, setLoading] = useState(true);

  // =========================
  // Fetch user profile + videos
  // =========================
  const fetchUserData = async () => {
    try {
      setLoading(true);

      
      const profileRes = await axiosInstance.get(`/api/profile/${username}/`);
      setUserProfile(profileRes.data);

      
      const videosRes = await axiosInstance.get(
        `/api/users/${username}/videos/`
      );

      const userVideos = Array.isArray(videosRes.data.results)
        ? videosRes.data.results
        : [];

      setVideos(userVideos);
    } catch (err) {
      console.error("Error fetching user data:", err);
      setUserProfile(null);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [username]);

  // =========================
  // Format video duration
  // =========================
  const formatDuration = (seconds) => {
    if (!seconds || isNaN(seconds)) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, "0")}:${s
      .toString()
      .padStart(2, "0")}`;
  };

  if (loading) return <div className="p-4">Loading user profile...</div>;
  if (!userProfile) return <div className="p-4">User not found.</div>;

  // =========================
  // Full backend URL helper
  // =========================
  const BASE_URL = "http://127.0.0.1:8000"; 

  return (
    <div className="p-4 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-6 mb-8">
        {/* Avatar container زي Topbar */}
        <div className="w-28 h-28 rounded-full border overflow-hidden flex items-center justify-center">
          <img
            src={
              userProfile.avatar
                ? `${BASE_URL}/${userProfile.avatar}`
                : "/avatar-placeholder.png"
            }
            alt={userProfile.username}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h1 className="text-2xl font-semibold">
            {userProfile.username}
          </h1>
          <p className="text-gray-500">
            {userProfile.bio || "This user has no bio yet."}
          </p>
        </div>
      </div>

      {/* Uploaded Videos */}
      <h2 className="font-bold text-xl mb-4">Uploaded Videos</h2>
      {videos.length === 0 && (
        <p>This user has not uploaded any videos yet.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => {
          const videoId = `uploaded-${video.id}`;

          return (
            <div key={videoId} className="relative">
              {/* hidden video for duration */}
              {!videoDurations[videoId] && (
                <video
                  src={video.video_link}
                  preload="metadata"
                  className="hidden"
                  onLoadedMetadata={(e) => {
                    const d = formatDuration(e.target.duration);
                    setVideoDurations((prev) => ({
                      ...prev,
                      [videoId]: d,
                    }));
                  }}
                />
              )}

              <a href={`/video/${videoId}`}>
                <div className="bg-white hover:bg-gray-100 rounded-md overflow-hidden shadow p-2">
                  <div className="aspect-video relative">
                    <img
                      src={video.thumbnail || "/video-placeholder.png"}
                      alt={video.title}
                      className="w-full h-full object-cover rounded-md"
                    />
                    <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-1 rounded">
                      {videoDurations[videoId] || "00:00"}
                    </span>
                  </div>

                  <div className="p-3 flex gap-2">
                    <div className="w-10 h-10 bg-gray-400 rounded-full flex-shrink-0" />
                    <div>
                      <h2 className="text-sm font-semibold">
                        {video.title}
                      </h2>
                      <p className="text-xs text-gray-500">
                        {userProfile.username} •{" "}
                        {new Date(video.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
