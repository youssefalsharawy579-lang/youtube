// HomePage.jsx
import React, { useContext, useState, useEffect } from "react";
import { DataContext } from "../DataContext";
import { AuthContext } from "../AuthContext";
import { Link } from "react-router-dom";

export default function HomePage() {
  const { videos, searchQuery, loadingData, refetchVideos } = useContext(DataContext);
  const { axiosInstance } = useContext(AuthContext);

  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [selectedVideos, setSelectedVideos] = useState([]);
  const [videoDurations, setVideoDurations] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const videosPerPage = 10;

  // =====================
  // Filter videos by search
  // =====================
  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(searchQuery?.toLowerCase() || "")
  );

  // =====================
  // Pagination logic
  // =====================
  const indexOfLast = currentPage * videosPerPage;
  const indexOfFirst = indexOfLast - videosPerPage;
  const currentVideos = filteredVideos.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredVideos.length / videosPerPage);

  const nextPage = () =>
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  const prevPage = () => setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));

  // =====================
  // Select / Deselect videos for deletion
  // =====================
  const toggleSelectVideo = (videoId) => {
    setSelectedVideos((prev) =>
      prev.includes(videoId) ? prev.filter((id) => id !== videoId) : [...prev, videoId]
    );
  };

  // =====================
  // Delete selected uploaded videos
  // =====================
  const handleDeleteSelected = async () => {
    if (selectedVideos.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedVideos.length} video(s)?`))
      return;

    try {
      for (let id of selectedVideos) {
        const video = videos.find((v) => v.id === id);
        if (!video || !video.isUploaded) continue;

        const numericId = parseInt(id.toString().replace("uploaded-", ""), 10);
        await axiosInstance.delete(`/api/uploaded-videos/${numericId}/`);
      }

      // Refetch all videos after delete
      await refetchVideos();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete some videos.");
    } finally {
      setSelectedVideos([]);
      setIsDeleteMode(false);
    }
  };

  // =====================
  // Format helpers
  // =====================
  const formatDuration = (seconds) => {
    if (!seconds || isNaN(seconds)) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const formatViews = (num) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K";
    return num;
  };

  // =====================
  // Loading / No data states
  // =====================
  if (loadingData) return <div className="p-4">Loading videos...</div>;
  if (!videos || videos.length === 0) return <div className="p-4">No videos available</div>;

  // =====================
  // Render
  // =====================
  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-bold text-xl">Home Page</h1>

        <div className="flex gap-2">
          {isDeleteMode && (
            <button
              onClick={handleDeleteSelected}
              className="bg-red-600 text-white px-3 py-1 rounded text-sm"
            >
              OK ({selectedVideos.length})
            </button>
          )}

          <button
            onClick={() => {
              setIsDeleteMode(!isDeleteMode);
              setSelectedVideos([]);
            }}
            className={`px-3 py-1 rounded text-sm ${
              isDeleteMode ? "bg-gray-300" : "bg-red-600 text-white"
            }`}
          >
            {isDeleteMode ? "Cancel" : "Delete"}
          </button>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentVideos.map((video) => {
          const isYouTube = !video.isUploaded;

          const thumbnail = isYouTube
            ? `https://img.youtube.com/vi/${video.id}/0.jpg`
            : video.thumbnail || "/video-placeholder.png";

          const duration = isYouTube
            ? video.duration || "00:00"
            : videoDurations[video.id] || "00:00";

          return (
            <div key={video.id} className="relative">
              {/* Hidden video to read duration */}
              {video.isUploaded && !videoDurations[video.id] && (
                <video
                  src={video.video_link}
                  preload="metadata"
                  className="hidden"
                  onLoadedMetadata={(e) => {
                    const d = formatDuration(e.target.duration);
                    setVideoDurations((prev) => ({ ...prev, [video.id]: d }));
                  }}
                />
              )}

              {/* Checkbox for delete */}
              {isDeleteMode && video.isUploaded && (
                <input
                  type="checkbox"
                  checked={selectedVideos.includes(video.id)}
                  onChange={() => toggleSelectVideo(video.id)}
                  className="absolute top-2 left-2 w-5 h-5 z-20"
                />
              )}

              <Link to={`/video/${video.id}`}>
                <div className="bg-white hover:bg-gray-100 rounded-md overflow-hidden shadow p-2 transition">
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

                  <div className="p-3 flex flex-col gap-1">
                    <h2 className="text-sm font-semibold">{video.title}</h2>

                    {video.isUploaded && (
                      <p className="text-xs text-gray-500">
                        Uploaded by {video.uploaded_by || video.username}
                      </p>
                    )}

                    <p className="text-xs text-gray-500">
                      {isYouTube ? video.channel : ""}
                      {isYouTube && " • "}
                      {video.isUploaded
                        ? `${formatViews(video.views_count)} views`
                        : video.views}
                      {" • "}
                      {video.time}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 gap-6">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition disabled:opacity-40 disabled:hover:scale-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <span className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition disabled:opacity-40 disabled:hover:scale-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
