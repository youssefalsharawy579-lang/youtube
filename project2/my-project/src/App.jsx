import React, { useState, useRef, useEffect, useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

// Components
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

// Pages
import Login from "./pages/Login";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import Videopage from "./pages/Videopage";
import ShortsPage from "./pages/ShortsPage";
import SubscriptionsPage from "./pages/SubscriptionsPage";
import HistoryPage from "./pages/HistoryPage";
import PlaylistsPage from "./pages/PlaylistsPage";
import YourVideosPage from "./pages/YourVideosPage";
import WatchLaterPage from "./pages/WatchLaterPage";
import LikedVideosPage from "./pages/LikedVideosPage";
import LibraryPage from "./pages/LibraryPage";
import SubscriptionsMainPage from "./pages/SubscriptionsMainPage";
import ExploreMainPage from "./pages/ExploreMainPage";
import MoreYouTubeMainPage from "./pages/MoreYouTubeMainPage";
import MusicPage from "./pages/MusicPage";
import LivePage from "./pages/LivePage";
import GamingPage from "./pages/GamingPage";
import SportsPage from "./pages/SportsPage";
import YouTubePremiumPage from "./pages/YouTubePremiumPage";
import YouTubeStudioPage from "./pages/YouTubeStudioPage";
import YouTubeMusicPage from "./pages/YouTubeMusicPage";
import YouTubeKidsPage from "./pages/YouTubeKidsPage";
import AliDesignPage from "./pages/AliDesignPage";
import GamingProPage from "./pages/GamingProPage";
import MusicMixPage from "./pages/MusicMixPage";
import ProfilePage from "./pages/ProfilePage"; 
import UserProfilePage from "./pages/UserProfilePage"; 

// Context
import { AuthContext } from "./AuthContext";
import { DataProvider } from "./DataContext";

function App() {
  const { isAuthenticated } = useContext(AuthContext);

  // UI states 
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const createRef = useRef(null);

  // close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target))
        setNotificationsOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
      if (createRef.current && !createRef.current.contains(e.target))
        setCreateOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Layout
  const AppLayout = ({ children }) => (
    <DataProvider>
      <div className="flex flex-col h-screen bg-white">
        <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex flex-row pt-14 ">
          {/* Sidebar */}
          <div
            className={`transition-all duration-300 ${
              sidebarOpen ? "w-60" : "w-0"
            } `}
          >
            <Sidebar />
          </div>

          {/* Main content */}
          <main className="w-full overflow-y-auto transition-all duration-300">
            {children}
          </main>
        </div>
      </div>
    </DataProvider>
  );

  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />}
      />

      {/* Register */}
      <Route
        path="/register"
        element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/" replace />}
      />

      {/* Protected App */}
      <Route
        path="/*"
        element={
          isAuthenticated ? (
            <AppLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="video/:id" element={<Videopage />} />
                <Route path="shorts" element={<ShortsPage />} />
                <Route path="subscriptions" element={<SubscriptionsPage />} />
                <Route path="history" element={<HistoryPage />} />
                <Route path="playlists" element={<PlaylistsPage />} />
                <Route path="your-videos" element={<YourVideosPage />} />
                <Route path="watch-later" element={<WatchLaterPage />} />
                <Route path="liked-videos" element={<LikedVideosPage />} />
                <Route path="library" element={<LibraryPage />} />
                <Route path="subscriptions-main" element={<SubscriptionsMainPage />} />
                <Route path="explore" element={<ExploreMainPage />} />
                <Route path="more-youtube" element={<MoreYouTubeMainPage />} />
                <Route path="music" element={<MusicPage />} />
                <Route path="live" element={<LivePage />} />
                <Route path="gaming" element={<GamingPage />} />
                <Route path="sports" element={<SportsPage />} />
                <Route path="youtube-premium" element={<YouTubePremiumPage />} />
                <Route path="youtube-studio" element={<YouTubeStudioPage />} />
                <Route path="youtube-music" element={<YouTubeMusicPage />} />
                <Route path="youtube-kids" element={<YouTubeKidsPage />} />
                <Route path="ali-design" element={<AliDesignPage />} />
                <Route path="gaming-pro" element={<GamingProPage />} />
                <Route path="music-mix" element={<MusicMixPage />} />
                <Route path="profile" element={<ProfilePage />} />

                
                <Route path="user/:username" element={<UserProfilePage />} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppLayout>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

export default App;
