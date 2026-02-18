import React, { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";
import { DataContext } from "../DataContext";

export default function UploadVideos({ onClose }) {
  const { axiosInstance } = useContext(AuthContext);
  const { addVideo } = useContext(DataContext);

  const [title, setTitle] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [previewImage, setPreviewImage] = useState(null); // ✅ preview
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !videoFile) {
      alert("Please enter title and choose a video file");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", title);
      formData.append("video_link", videoFile);
      if (thumbnail) formData.append("thumbnail", thumbnail);

      const res = await axiosInstance.post("/api/uploaded-videos/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // إضافة الفيديو فورًا في الصفحة
      addVideo(res.data);
      onClose();
    } catch (err) {
      console.error("Upload error:", err.response?.data || err.message);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleThumbnailChange = (file) => {
    setThumbnail(file);
    if (file) setPreviewImage(URL.createObjectURL(file));
    else setPreviewImage(null);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-white w-[400px] rounded-lg p-4">
        <h2 className="font-semibold text-lg mb-4">Upload Video</h2>

        {/* Video title */}
        <input
          type="text"
          placeholder="Video title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        />

        {/* Video file */}
        <label className="block mb-3 cursor-pointer">
          <span className="text-sm text-gray-600">Choose video</span>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files[0])}
            className="hidden"
          />
          <div className="mt-1 px-3 py-2 border rounded bg-gray-100 hover:bg-gray-200">
            {videoFile ? videoFile.name : "Choose video"}
          </div>
        </label>

        {/* Thumbnail image */}
        <label className="block mb-3 cursor-pointer">
          <span className="text-sm text-gray-600">Choose image</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleThumbnailChange(e.target.files[0])}
            className="hidden"
          />
          <div className="mt-1 px-3 py-2 border rounded bg-gray-100 hover:bg-gray-200">
            {thumbnail ? thumbnail.name : "Choose image"}
          </div>
        </label>

        {/* Preview */}
        {previewImage && (
          <div className="mb-3">
            <p className="text-sm text-gray-600 mb-1">Thumbnail preview:</p>
            <img src={previewImage} alt="Thumbnail preview" className="w-full h-40 object-cover rounded border" />
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </form>
    </div>
  );
}
