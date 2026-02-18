// Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

// ==========================
// SVG icons for Sidebar
// ==========================
const icons = {
  home: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 9.5l9-7 9 7V21a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V9.5z" />
    </svg>
  ),
  shorts: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M10 3h4v18h-4V3zM3 9h3v6H3V9zm15 0h3v6h-3V9z" />
    </svg>
  ),
  subscriptions: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 4h16v2H4V4zm0 4h16v2H4V8zm0 4h16v2H4v-2zm0 4h16v2H4v-2z" />
    </svg>
  ),
  history: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M13 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm-.5 3v5l4.5 2.7.5-.85-3.75-2.25V8H12.5z" />
    </svg>
  ),
  library: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 6h16v2H4V6zm0 4h16v2H4v-2zm0 4h16v2H4v-2z" />
    </svg>
  ),
  playlists: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 6h14v2H3V6zm0 4h14v2H3v-2zm0 4h10v2H3v-2zm16 0v6h-2v-6h2z" />
    </svg>
  ),
  yourVideos: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4V6.5l-4 4z" />
    </svg>
  ),
  watchLater: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 11h4v-2h-3V7h-2v6z" />
    </svg>
  ),
  likedVideos: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  music: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3v10.55A4 4 0 1014 17V7h4V3h-6z" />
    </svg>
  ),
  live: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3a9 9 0 109 9 9 9 0 00-9-9zm1 13h-2v-2h2zm0-4h-2V7h2z" />
    </svg>
  ),
  gaming: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4 6h16v2H4V6zm0 4h16v2H4V10zm0 4h16v2H4v-2z" />
    </svg>
  ),
  sports: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  ),
  youtubePremium: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M10 15l5-3-5-3v6z" />
    </svg>
  ),
  youtubeStudio: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M21 6H3v12h18V6zM12 17l-5-5h10l-5 5z" />
    </svg>
  ),
  youtubeMusic: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3v10.55A4 4 0 1014 17V7h4V3h-6z" />
    </svg>
  ),
  youtubeKids: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  ),
};

// ==========================
// Sidebar Component
// ==========================
export default function Sidebar() {
  return (
    <aside className="w-full bg-white h-full p-3 flex-col overflow-y-auto text-sm">
      <nav className="flex flex-col gap-2">
        <Link
          to="/"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.home} Home
        </Link>
        <Link
          to="/shorts"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.shorts} Shorts
        </Link>
        <Link
          to="/subscriptions"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.subscriptions} Subscriptions
        </Link>

        <hr className="my-2" />

        <Link
          to="/library"
          className="flex items-center justify-between gap-4 px-3 py-2 rounded-lg hover:bg-gray-100 font-bold"
        >
          Library &gt;
        </Link>
        <Link
          to="/history"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.history} History
        </Link>
        <Link
          to="/playlists"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.playlists} Playlists
        </Link>
        <Link
          to="/your-videos"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.yourVideos} Your videos
        </Link>
        <Link
          to="/watch-later"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.watchLater} Watch later
        </Link>
        <Link
          to="/liked-videos"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.likedVideos} Liked videos
        </Link>

        <hr className="my-2" />

        <div className="px-3 py-2 font-bold text-gray-700">Explore</div>
        <Link
          to="/music"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.music} Music
        </Link>
        <Link
          to="/live"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.live} Live
        </Link>
        <Link
          to="/gaming"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.gaming} Gaming
        </Link>
        <Link
          to="/sports"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.sports} Sports
        </Link>

        <hr className="my-2" />

        <div className="px-3 py-2 font-bold text-gray-700">More from YouTube</div>
        <Link
          to="/youtube-premium"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.youtubePremium} YouTube Premium
        </Link>
        <Link
          to="/youtube-studio"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.youtubeStudio} YouTube Studio
        </Link>
        <Link
          to="/youtube-music"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.youtubeMusic} YouTube Music
        </Link>
        <Link
          to="/youtube-kids"
          className="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-gray-100"
        >
          {icons.youtubeKids} YouTube Kids
        </Link>
      </nav>
    </aside>
  );
}
