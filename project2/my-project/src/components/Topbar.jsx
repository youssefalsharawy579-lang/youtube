// Topbar.jsx
import React, { useState, useContext, useRef, useEffect } from "react";
import { DataContext } from "../DataContext";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import UploadVideoModal from "./UploadVideos";
import axios from "axios";

// =========================
// SVG Icons
// =========================
const icons = {
  menu: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  search: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" strokeWidth="2"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  mic: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M12 1v11m0 0a3 3 0 003-3V3a3 3 0 00-6 0v6a3 3 0 003 3zM5 11v2a7 7 0 0014 0v-2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  plus: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  upload: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 17v2h16v-2M12 3v12m-4-4l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  goLive: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
      <path d="M2.05 12a10 10 0 0119.9 0" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
  createPost: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 20h9M12 4h9M4 12h16M12 12v8M12 12V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  bell: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11c0-3.07-1.64-5.64-4.5-6.32V4a1.5 1.5 0 00-3 0v.68C7.64 5.36 6 7.929 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0a3 3 0 11-6 0h6z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

// =========================
// Topbar Component
// =========================
export default function Topbar({ setSidebarOpen }) {
  const { searchQuery, setSearchQuery, notifications } = useContext(DataContext);
  const { logout, token, avatar, user } = useContext(AuthContext);

  const [openDropdown, setOpenDropdown] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const navigate = useNavigate();
  const createRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // =========================
  // Search Handler
  // =========================
  const handleSearch = async (e) => {
    if (e.key === "Enter") {
      const query = e.target.value.trim();
      if (!query) return;

      try {
        
        const res = await axios.get(
          `http://127.0.0.1:8000/api/profile/${query}/`
        );
        if (res.data?.username) {
          navigate(`/user/${query}`);
        }
      } catch (err) {
        console.error("User search error:", err);
        alert("User not found"); 
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        (createRef.current && createRef.current.contains(e.target)) ||
        (notifRef.current && notifRef.current.contains(e.target)) ||
        (profileRef.current && profileRef.current.contains(e.target))
      ) return;
      setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="bg-white h-14 w-full fixed top-0 left-0 z-50 flex items-center px-4 shadow-sm">
        {/* Left */}
        <div className="flex items-center shrink-0">
          <button
            className="p-2 rounded-full hover:bg-gray-100 cursor-pointer"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            {icons.menu}
          </button>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="YouTube"
            className="h-5 ml-2 cursor-pointer"
          />
        </div>

        {/* Center */}
        <div className="flex-1 flex justify-center px-4 min-w-0">
          <div className="flex items-center w-full max-w-xl min-w-0">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery || ""}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch} 
              className="flex-1 min-w-0 h-11 px-3 border border-gray-300 border-r-0 rounded-l-full focus:outline-none"
            />
            <div className="h-11 w-14 flex justify-center items-center bg-gray-100 border border-gray-300 rounded-r-full shrink-0 cursor-pointer">
              {icons.search}
            </div>
            <div className="w-11 h-11 pr-1 flex justify-center items-center bg-gray-100 rounded-full hover:bg-gray-200 shadow-sm ml-4 shrink-0 cursor-pointer">
              {icons.mic}
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0 relative">
          {/* Create Dropdown */}
          <div className="relative" ref={createRef}>
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "create" ? null : "create")
              }
              className="flex items-center gap-1 px-3 py-1 rounded-full hover:bg-gray-100 border border-gray-300 text-sm cursor-pointer"
            >
              {icons.plus} Create
            </button>

            {openDropdown === "create" && (
              <div className="absolute top-full mt-2 right-0 w-48 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                <button
                  className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 rounded-t-md cursor-pointer"
                  onClick={() => {
                    setShowUploadModal(true);
                    setOpenDropdown(null);
                  }}
                >
                  {icons.upload} Upload Video
                </button>
                <button className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 cursor-pointer">
                  {icons.goLive} Go Live
                </button>
                <button className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 rounded-b-md cursor-pointer">
                  {icons.createPost} Create Post
                </button>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              className="relative p-2 rounded-full hover:bg-gray-100 cursor-pointer"
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "notifications" ? null : "notifications"
                )
              }
            >
              {icons.bell}
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs px-1 rounded-full">
                {notifications.length}
              </span>
            </button>

            {openDropdown === "notifications" && (
              <div className="absolute top-full mt-2 right-0 w-80 max-h-96 bg-white shadow-xl border border-gray-300 rounded-lg overflow-auto z-50">
                <h2 className="px-4 py-2 font-semibold border-b border-gray-200">
                  Notifications
                </h2>

                {notifications.length === 0 ? (
                  <div className="flex justify-center items-center h-24 text-gray-500 text-sm">
                    No Notifications yet
                  </div>
                ) : (
                  <ul>
                    {notifications.map((notif) => (
                      <li
                        key={notif.id}
                        className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <img
                          src={notif.img}
                          alt="notif"
                          className="w-10 h-10 rounded-md object-cover"
                        />
                        <div className="flex-1 text-sm">
                          <p>{notif.text}</p>
                          <span className="text-gray-400 text-xs">
                            {notif.time}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "profile" ? null : "profile")
              }
              className="w-9 h-9 rounded-full overflow-hidden border border-gray-300 flex items-center justify-center bg-white cursor-pointer"
            >
              <img
                src={token ? avatar : ""}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </button>

            {openDropdown === "profile" && (
              <div className="absolute top-full mt-2 right-0 w-80 bg-white shadow-xl border border-gray-300 rounded-lg z-50 p-4">
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={() => navigate("/profile")}
                    className="w-12 h-12 rounded-full overflow-hidden cursor-pointer"
                  >
                    <img
                      src={token ? avatar : ""}
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1">
                    <p className="font-semibold text-sm">
                      {user?.username || ""}
                    </p>
                    <div className="text-gray-500 text-sm">
                      {user?.email || ""}
                    </div>
                  </div>
                </div>

                <hr className="mb-4" />

                <div className="flex flex-col gap-2">
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md">
                    Google Account
                  </button>
                  

                  {token && (
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-md text-red-600 font-semibold"
                    >
                      Sign Out
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {showUploadModal && (
        <UploadVideoModal onClose={() => setShowUploadModal(false)} />
      )}
    </>
  );
}
