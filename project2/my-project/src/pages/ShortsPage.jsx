import React, { useState, useEffect, useRef, useContext } from "react";
import { DataContext } from "../DataContext";

export default function ShortsPage() {
  const { shorts, loadingData, toggleLike, toggleDislike, incrementView } =
    useContext(DataContext);

  const [localShorts, setLocalShorts] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const videoRefs = useRef([]);

  // =============================
  // Sync context → local state
  // =============================
  useEffect(() => {
    if (Array.isArray(shorts)) {
      setLocalShorts(shorts);
    }
  }, [shorts]);

  // =============================
  // Intersection Observer
  // =============================
  useEffect(() => {
    if (!localShorts.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActiveVideo(entry.target.dataset.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    videoRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [localShorts]);

  if (loadingData) return <div className="p-4">Loading Shorts...</div>;
  if (!localShorts.length)
    return <div className="p-4">No Shorts available</div>;

  // =============================
  // Optimistic LIKE
  // =============================
  const handleLike = (video) => {
    setLocalShorts((prev) =>
      prev.map((v) =>
        v.id === video.id
          ? {
              ...v,
              likes_count:
                v.user_reaction === "like"
                  ? v.likes_count - 1
                  : v.likes_count + 1,
              dislikes_count:
                v.user_reaction === "dislike"
                  ? v.dislikes_count - 1
                  : v.dislikes_count,
              user_reaction:
                v.user_reaction === "like" ? null : "like",
            }
          : v
      )
    );

    toggleLike(video);
  };

  // =============================
  // Optimistic DISLIKE
  // =============================
  const handleDislike = (video) => {
    setLocalShorts((prev) =>
      prev.map((v) =>
        v.id === video.id
          ? {
              ...v,
              dislikes_count:
                v.user_reaction === "dislike"
                  ? v.dislikes_count - 1
                  : v.dislikes_count + 1,
              likes_count:
                v.user_reaction === "like"
                  ? v.likes_count - 1
                  : v.likes_count,
              user_reaction:
                v.user_reaction === "dislike" ? null : "dislike",
            }
          : v
      )
    );

    toggleDislike(video);
  };

  const handleVideoPlay = (video) => {
    if (video.content_type === "uploadedvideo") {
      incrementView(video);
    }
  };

  // =============================
  // Reusable Action Button
  // =============================
  const ActionButton = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      className={`w-12 h-12 flex flex-col items-center justify-center rounded-full transition
        ${
          active
            ? "bg-blue-600"
            : "bg-gray-800 hover:bg-gray-700"
        }`}
    >
      {children}
    </button>
  );

  return (
    <div className="flex flex-col gap-6 p-4">
      {localShorts.map((video, index) => (
        <div key={video.id} className="flex items-center gap-4 mx-auto">
          {/* VIDEO */}
          <div
            ref={(el) => (videoRefs.current[index] = el)}
            data-id={video.id}
            className="w-[360px] h-[640px] bg-black rounded-xl overflow-hidden"
          >
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${video.id}?autoplay=${
                activeVideo === video.id ? "1" : "0"
              }&mute=1&controls=0&loop=1`}
              title={video.title}
              allow="autoplay"
              onLoad={() => handleVideoPlay(video)}
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col items-center gap-4">
            {/* LIKE */}
            <ActionButton
              active={video.user_reaction === "like"}
              onClick={() => handleLike(video)}
            >
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.3l.9-4.3v-.2c0-.4-.2-.8-.5-1.1L13 1 6.6 7.4c-.4.4-.6.9-.6 1.4V19c0 1.1.9 2 2 2h8c.8 0 1.5-.5 1.8-1.2l3-7c.1-.2.2-.5.2-.8v-2z" />
              </svg>
              <span className="text-xs text-white mt-1">
                {video.likes_count}
              </span>
            </ActionButton>

            {/* DISLIKE */}
            <ActionButton
              active={video.user_reaction === "dislike"}
              onClick={() => handleDislike(video)}
            >
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22 3h-4v12h4V3zM2 14c0 1.1.9 2 2 2h6.3l-.9 4.3v.2c0 .4.2.8.5 1.1L11 23l6.4-6.4c.4-.4.6-.9.6-1.4V5c0-1.1-.9-2-2-2H8c-.8 0-1.5.5-1.8 1.2l-3 7c-.1.2-.2.5-.2.8v2z" />
              </svg>
              <span className="text-xs text-white mt-1">
                {video.dislikes_count}
              </span>
            </ActionButton>

            {/* COMMENT */}
            <ActionButton>
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </ActionButton>

            {/* SHARE */}
            <ActionButton>
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" />
                <path d="M16 6l-4-4-4 4M12 2v14" />
              </svg>
            </ActionButton>

            {/* REPEAT */}
            <ActionButton>
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M17 1l4 4-4 4" />
                <path d="M3 11V9a4 4 0 014-4h14" />
                <path d="M7 23l-4-4 4-4" />
                <path d="M21 13v2a4 4 0 01-4 4H3" />
              </svg>
            </ActionButton>
          </div>
        </div>
      ))}
    </div>
  );
}
