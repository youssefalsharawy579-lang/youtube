import { useEffect, useState, useContext, useMemo } from "react";
import { AuthContext } from "../AuthContext";
import { DataContext } from "../DataContext";
import { Link, useNavigate } from "react-router-dom";

export default function HistoryPage() {
  const { axiosInstance } = useContext(AuthContext);
  const { videos } = useContext(DataContext);
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // =========================
  // Fetch history from backend
  // =========================
  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/api/history/");

      if (!Array.isArray(res.data)) {
        setHistory([]);
        return;
      }

      // map backend history to local videos list
      const mapped = res.data
        .map((h) => {
          const video = videos.find((v) => {
            if (v.isUploaded) return v.id === `uploaded-${h.video_id}`;
            return v.id === h.video_id;
          });

          if (!video) return null;

          return {
            ...video,
            last_viewed_at: h.last_viewed_at,
          };
        })
        .filter(Boolean)
        .sort((a, b) => new Date(b.last_viewed_at) - new Date(a.last_viewed_at));

      setHistory(mapped);
    } catch (err) {
      console.error("History fetch error:", err.response?.data || err.message);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (videos.length > 0) fetchHistory();
  }, [videos]);

  // =========================
  // Handle click on video (YouTube or Uploaded)
  // =========================
  const handleVideoClick = (video) => {
    // Update history in local state
    setHistory((prev) => {
      const index = prev.findIndex((v) => v.id === video.id);
      let newHistory = [...prev];

      if (index !== -1) {
        newHistory.splice(index, 1); // remove old instance
      }

      const now = new Date().toISOString();
      newHistory = [{ ...video, last_viewed_at: now }, ...newHistory];

      return newHistory;
    });

    // Redirect to video page
    navigate(`/video/${video.id}`);
  };

  // =========================
  // Search
  // =========================
  const filteredHistory = useMemo(() => {
    const q = search.toLowerCase();
    return history.filter((v) => v.title.toLowerCase().includes(q));
  }, [history, search]);

  if (loading) {
    return <div className="p-4">Loading watch history...</div>;
  }

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <h1 className="text-xl font-bold mb-4">Watch History</h1>

      <div className="flex gap-6">
        {/* ================= LEFT (Videos List) ================= */}
        <div className="flex-1">
          {filteredHistory.length === 0 ? (
            <p>No watched videos yet</p>
          ) : (
            filteredHistory.map((video) => {
              const isYouTube = !video.isUploaded;
              const thumbnail = isYouTube
                ? `https://img.youtube.com/vi/${video.id}/0.jpg`
                : video.thumbnail || "/video-placeholder.png";

              return (
                <div
                  key={video.id}
                  onClick={() => handleVideoClick(video)}
                  className="cursor-pointer mb-4"
                >
                  <div className="flex gap-4 bg-white p-3 rounded shadow hover:bg-gray-100 transition">
                    <img
                      src={thumbnail}
                      alt={video.title}
                      className="w-60 h-36 object-cover rounded bg-gray-200"
                    />

                    <div className="flex flex-col gap-1">
                      <h2 className="font-semibold text-sm">{video.title}</h2>

                      <p className="text-xs text-gray-500">
                        {video.channel || video.uploaded_by || "Unknown uploader"}
                      </p>

                      <p className="text-xs text-gray-400">
                        {video.views_count || 0} views
                      </p>

                      <p className="text-xs text-gray-400">
                        {video.last_viewed_at
                          ? new Date(video.last_viewed_at).toLocaleString()
                          : ""}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* ================= RIGHT (Search + Actions) ================= */}
        <div className="w-72">
          <input
            type="text"
            placeholder="Search watch history"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-2 rounded-md border mb-4"
          />

          <div className="flex flex-col gap-3">
            <HistoryButton text="Clear watch history" />
            <HistoryButton text="Pause watch history" />
            <HistoryButton text="Manage history" />
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================
// Reusable button
// =========================
function HistoryButton({ text }) {
  return (
    <button className="border rounded-md p-2 text-sm hover:bg-gray-100">
      {text}
    </button>
  );
}
