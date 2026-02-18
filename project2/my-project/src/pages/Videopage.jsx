// VideoPage.jsx
import React, { useContext, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { DataContext } from "../DataContext";

export default function VideoPage() {
  const {
    videos,
    loadingData,
    toggleLike,
    toggleDislike,
    incrementView,
    fetchViewsDetails,
  } = useContext(DataContext);

  const { id } = useParams();

  const [viewsDetails, setViewsDetails] = useState([]);
  const [showViewsModal, setShowViewsModal] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    setHasPlayed(false);
  }, [id]);

  const video = videos.find((v) => v.id.toString() === id);

  if (loadingData) return <div className="p-4">Loading...</div>;
  if (!video) return <div className="p-4">Video not found</div>;

  function formatViews(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "k";
    return num;
  }

  const handleViewsClick = async () => {
    const data = await fetchViewsDetails(video);
    setViewsDetails(data);
    setShowViewsModal(true);
  };

  const handlePlayClick = () => {
    if (video.isUploaded && !hasPlayed) {
      incrementView(video);
      setHasPlayed(true);
    }
  };

  return (
    <div className="flex flex-col md:flex-row p-4 gap-6">
      {/* ================= VIDEO MAIN ================= */}
      <div className="flex-1">
        <div className="aspect-video mb-3">
          {video.isUploaded ? (
            <video
              key={id}
              className="w-full h-full rounded-xl"
              src={video.video_link}
              controls
              onPlay={handlePlayClick}
            />
          ) : (
            <iframe
              key={id}
              className="w-full h-full rounded-xl"
              src={`https://www.youtube.com/embed/${id}`}
              title={video.title}
              allowFullScreen
            />
          )}
        </div>

        {/* ================= TITLE + LIKE/DISLIKE ================= */}
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold">{video.title}</h2>

          <div className="flex items-center gap-4">
            {/*  VIEWS BUTTON (NO COUNTER) */}
            {video.isUploaded && (
              <button
                onClick={handleViewsClick}
                className="text-gray-700 text-sm font-medium hover:underline"
              >
                Views
              </button>
            )}

            {/*  LIKE / DISLIKE */}
            <div className="flex rounded-full overflow-hidden border bg-gray-100 shadow-sm">
              {/* LIKE */}
              <button
                onClick={() => toggleLike(video)}
                className={`flex items-center gap-1 px-5 py-2 text-sm transition rounded-l-full ${
                  video.user_reaction === "like"
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-200 text-gray-700"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M2 21h4V9H2v12zM22 10c0-1.1-.9-2-2-2h-6.3l.9-4.3v-.2c0-.4-.2-.8-.5-1.1L13 1 6.6 7.4C6.2 7.8 6 8.3 6 8.8V19c0 1.1.9 2 2 2h8c.8 0 1.5-.5 1.8-1.2l3-7c.1-.2.2-.5.2-.8v-2z" />
                </svg>
                {video.likes_count || 0}
              </button>

              <div className="w-px bg-gray-300" />

              {/* DISLIKE */}
              <button
                onClick={() => toggleDislike(video)}
                className={`flex items-center gap-1 px-5 py-2 text-sm transition rounded-r-full ${
                  video.user_reaction === "dislike"
                    ? "bg-red-600 text-white"
                    : "hover:bg-gray-200 text-gray-700"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M22 3h-4v12h4V3zM2 14c0 1.1.9 2 2 2h6.3l-.9 4.3v.2c0 .4.2.8.5 1.1L11 23l6.4-6.4c.4-.4.6-.9.6-1.4V5c0-1.1-.9-2-2-2H8c-.8 0-1.5.5-1.8 1.2l-3 7c-.1.2-.2.5-.2.8v2z" />
                </svg>
                {video.dislikes_count || 0}
              </button>
            </div>
          </div>
        </div>

        {/* ================= UPLOADER + REAL VIEWS COUNT ================= */}
        <p className="text-gray-500 text-sm mb-2">
          Uploaded by{" "}
          <Link
            to={`/user/${video.isUploaded ? video.uploaded_by : video.channel}`}
            className="font-semibold text-blue-600 hover:underline"
          >
            {video.isUploaded ? video.uploaded_by : video.channel}
          </Link>{" "}
          • {formatViews(video.views_count)} views • {video.time}
        </p>
      </div>

      {/* ================= SIDE VIDEOS ================= */}
      <div className="w-full md:w-1/3 space-y-4">
        {videos
          .filter((v) => v.id.toString() !== id)
          .map((v) => (
            <div
              key={v.id}
              className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg transition cursor-pointer"
              onClick={() => (window.location.href = `/video/${v.id}`)}
            >
              <img
                src={
                  v.thumbnail
                    ? v.thumbnail
                    : `https://img.youtube.com/vi/${v.id}/0.jpg`
                }
                alt={v.title}
                className="w-32 h-20 rounded-lg object-cover"
              />

              <div className="flex flex-col">
                <span className="font-medium line-clamp-2">{v.title}</span>

                {v.isUploaded && (
                  <span className="text-xs text-gray-500">
                    Uploaded by{" "}
                    <Link
                      to={`/user/${v.uploaded_by}`}
                      className="text-blue-600 font-medium hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {v.uploaded_by}
                    </Link>
                  </span>
                )}
              </div>
            </div>
          ))}
      </div>

      {/* ================= VIEWS MODAL ================= */}
      {showViewsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-4 rounded-lg w-96 max-h-[80vh] overflow-y-auto relative">
            <h3 className="text-lg font-bold mb-2">Viewers</h3>
            <button
              onClick={() => setShowViewsModal(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✖
            </button>

            {viewsDetails.length === 0 ? (
              <p className="text-gray-500">No viewers yet.</p>
            ) : (
              <ul className="space-y-2">
                {viewsDetails.map((v) => (
                  <li key={v.username} className="flex justify-between">
                    <span>{v.username}</span>
                    <span className="text-gray-500 text-sm">
                      {v.views_count} times
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
