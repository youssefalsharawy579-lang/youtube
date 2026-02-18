import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  useRef,
} from "react";
import { AuthContext } from "./AuthContext";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const { axiosInstance, isAuthenticated } = useContext(AuthContext);

  const [videos, setVideos] = useState([]);
  const [uploadedVideos, setUploadedVideos] = useState([]);
  const [shorts, setShorts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingData, setLoadingData] = useState(true);

  // 🔥 Guard لمنع تكرار التحميل
  const hasFetched = useRef(false);

  // =========================
  // Fetch all data
  // =========================
  const fetchData = async () => {
    try {
      setLoadingData(true);

      const [videosRes, uploadedVideosRes, shortsRes, notifRes] =
        await Promise.all([
          axiosInstance.get("/api/videos/"),
          axiosInstance.get("/api/uploaded-videos/"),
          axiosInstance.get("/api/shorts/"),
          axiosInstance.get("/api/notifications/"),
        ]);

      // ===== YouTube videos =====
      const youtubeVideos = Array.isArray(videosRes.data.results)
        ? videosRes.data.results.map((v) => ({
            ...v,
            content_type: "video",
            isUploaded: false,
            duration: v.duration || "00:00",
            likes_count: v.likes_count || 0,
            dislikes_count: v.dislikes_count || 0,
            user_reaction: v.user_reaction || null,
            channel: v.channel,
          }))
        : [];

      // ===== Uploaded videos =====
      const uploadedVideosFormatted = Array.isArray(
        uploadedVideosRes.data.results
      )
        ? uploadedVideosRes.data.results.map((v) => ({
            ...v,
            id: `uploaded-${v.id}`,
            content_type: "uploadedvideo",
            isUploaded: true,
            user: v.user || null,
            username: v.user?.username || null,
            channel: v.user?.username || null,
            ownerId: v.user?.id || null,
            likes_count: v.likes_count || 0,
            dislikes_count: v.dislikes_count || 0,
            user_reaction: v.user_reaction || null,
            views_count: v.views_count || 0,
          }))
        : [];

      setUploadedVideos(uploadedVideosFormatted);
      setVideos([...uploadedVideosFormatted, ...youtubeVideos]);

      // ===== Shorts =====
      setShorts(
        Array.isArray(shortsRes.data.results)
          ? shortsRes.data.results.map((s) => ({
              ...s,
              content_type: "short",
              likes_count: s.likes_count || 0,
              dislikes_count: s.dislikes_count || 0,
              user_reaction: s.user_reaction || null,
            }))
          : []
      );

      // ===== Notifications =====
      setNotifications(
        Array.isArray(notifRes.data.results) ? notifRes.data.results : []
      );
    } catch (err) {
      console.error("API error:", err.response?.data || err.message);
      setVideos([]);
      setUploadedVideos([]);
      setShorts([]);
      setNotifications([]);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated || hasFetched.current) return;

    hasFetched.current = true;
    fetchData();
  }, [isAuthenticated]);

  // =========================
  // Add video instantly after upload
  // =========================
  const addVideo = (uploadedVideo) => {
    const formattedVideo = {
      id: `uploaded-${uploadedVideo.id}`,
      title: uploadedVideo.title,
      user: uploadedVideo.user,
      username: uploadedVideo.user?.username,
      channel: uploadedVideo.user?.username,
      ownerId: uploadedVideo.user?.id,
      views_count: 0,
      time: new Date(uploadedVideo.created_at).toLocaleDateString(),
      video_link: uploadedVideo.video_link,
      thumbnail: uploadedVideo.thumbnail,
      isUploaded: true,
      content_type: "uploadedvideo",
      likes_count: 0,
      dislikes_count: 0,
      user_reaction: null,
    };

    setUploadedVideos((prev) => [formattedVideo, ...prev]);
    setVideos((prev) => [formattedVideo, ...prev]);
  };

  // =========================
  // Delete video
  // =========================
  const deleteVideo = (videoId) => {
    setUploadedVideos((prev) => prev.filter((v) => v.id !== videoId));
    setVideos((prev) => prev.filter((v) => v.id !== videoId));
  };

  // =========================
  // LIKE / DISLIKE
  // =========================
  const reactVideo = async (video, action) => {
    try {
      const objectId =
        video.content_type === "uploadedvideo"
          ? video.id.replace("uploaded-", "")
          : video.id;

      const res = await axiosInstance.post("/api/react/", {
        content_type: video.content_type,
        object_id: objectId,
        action,
      });

      const update = (v) =>
        v.id === video.id
          ? {
              ...v,
              likes_count: res.data.likes_count,
              dislikes_count: res.data.dislikes_count,
              user_reaction: res.data.user_reaction,
            }
          : v;

      setUploadedVideos((prev) => prev.map(update));
      setVideos((prev) => prev.map(update));
      setShorts((prev) => prev.map(update));
    } catch (err) {
      console.error("Error reacting:", err.response?.data || err.message);
    }
  };

  const toggleLike = (video) => reactVideo(video, "like");
  const toggleDislike = (video) => reactVideo(video, "dislike");

  // =========================
  // Views
  // =========================
  const incrementView = async (video) => {
    if (video.content_type !== "uploadedvideo") return;

    try {
      const realId = video.id.replace("uploaded-", "");
      const res = await axiosInstance.post(
        `/api/uploaded-videos/${realId}/play/`
      );

      setVideos((prev) =>
        prev.map((v) =>
          v.id === video.id ? { ...v, views_count: res.data.total_views } : v
        )
      );

      setUploadedVideos((prev) =>
        prev.map((v) =>
          v.id === video.id ? { ...v, views_count: res.data.total_views } : v
        )
      );
    } catch (err) {
      console.error("Views error:", err.response?.data || err.message);
    }
  };

  const fetchViewsDetailsHandler = async (video) => {
    if (video.content_type !== "uploadedvideo") return [];
    try {
      const realId = video.id.replace("uploaded-", "");
      const res = await axiosInstance.get(
        `/api/uploaded-videos/${realId}/views/`
      );
      return Array.isArray(res.data) ? res.data : [];
    } catch {
      return [];
    }
  };

  return (
    <DataContext.Provider
      value={{
        videos,
        uploadedVideos,
        shorts,
        notifications,
        searchQuery,
        setSearchQuery,
        loadingData,
        addVideo,
        deleteVideo,
        refetchVideos: fetchData,
        toggleLike,
        toggleDislike,
        incrementView,
        fetchViewsDetails: fetchViewsDetailsHandler,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
