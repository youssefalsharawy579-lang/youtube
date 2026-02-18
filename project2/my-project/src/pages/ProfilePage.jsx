import React, { useState, useEffect, useContext } from "react";
import { getProfile, updateProfile } from "../ProfileService";
import { AuthContext } from "../AuthContext";

const ProfilePage = () => {
  const { avatar, updateAvatar } = useContext(AuthContext);

  const [profile, setProfile] = useState({
    username: "",
    bio: "",
    avatar: "",
  });
  const [bio, setBio] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
        setBio(data.bio || "");
        if (data.avatar) {
          updateAvatar(`http://127.0.0.1:8000${data.avatar}`);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    try {
      const updated = await updateProfile({
        bio,
        avatar: avatarFile,
      });

      setProfile(updated);

      if (updated.avatar) {
        updateAvatar(`http://127.0.0.1:8000${updated.avatar}`);
      }

      
      setAvatarPreview(null);
      setAvatarFile(null);

      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile.");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading profile...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-24 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md border border-gray-200 p-8">
        
        {/* Header */}
        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <img
              src={avatarPreview || avatar} 
              alt="avatar"
              className="w-28 h-28 rounded-full object-cover border"
            />
            <label className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-2 py-1 rounded-full cursor-pointer hover:bg-black transition">
              Edit
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setAvatarFile(file);
                    setAvatarPreview(URL.createObjectURL(file)); 
                  }
                }}
              />
            </label>
          </div>

          <div>
            <h1 className="text-2xl font-semibold">
              {profile.username}
            </h1>
            <p className="text-gray-500 text-sm">
              Public profile
            </p>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            placeholder="Tell people about yourself..."
            className="w-full border rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-black transition"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end">
          <button
            onClick={handleUpdate}
            className="px-6 py-2 rounded-full bg-black text-white font-medium
                       hover:bg-gray-800 transition-all duration-200
                       focus:ring-2 focus:ring-offset-2 focus:ring-black"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
