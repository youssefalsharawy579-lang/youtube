// AuthContext.jsx
import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [avatar, setAvatar] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const BASE_URL = "http://127.0.0.1:8000";
  const DEFAULT_AVATAR = "/default-avatar.png";

  // Axios instance with baseURL
  const axiosInstance = axios.create({
    baseURL: BASE_URL,
  });

  // Attach token to all requests
  axiosInstance.interceptors.request.use((config) => {
    const access = localStorage.getItem("access");
    if (access) {
      config.headers.Authorization = `Bearer ${access}`;
    }
    return config;
  });

  axiosInstance.interceptors.response.use(
    (res) => res,
    (err) => Promise.reject(err)
  );

  // Load user profile on mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("access");

      if (!storedToken) {
        setAvatar(DEFAULT_AVATAR);
        setUser(null);
        setLoading(false);
        return;
      }

      setToken(storedToken);
      setIsAuthenticated(true);

      try {
        const res = await axiosInstance.get("/api/profile/");

        setUser({
          username: res.data.username,
          email: res.data.email,
        });

        const avatarUrl = res.data.avatar
          ? res.data.avatar.startsWith("http")
            ? res.data.avatar
            : `${BASE_URL}${res.data.avatar}`
          : DEFAULT_AVATAR;

        setAvatar(avatarUrl);
        localStorage.setItem("avatar", avatarUrl);
      } catch (err) {
        const savedAvatar = localStorage.getItem("avatar");
        setAvatar(savedAvatar || DEFAULT_AVATAR);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // LOGIN
  const login = async (username, password) => {
    const res = await axios.post(`${BASE_URL}/auth/jwt/create/`, {
      username,
      password,
    });

    localStorage.setItem("access", res.data.access);
    setToken(res.data.access);
    setIsAuthenticated(true);

    const profileRes = await axiosInstance.get("/api/profile/");

    setUser({
      username: profileRes.data.username,
      email: profileRes.data.email,
    });

    const avatarUrl = profileRes.data.avatar
      ? profileRes.data.avatar.startsWith("http")
        ? profileRes.data.avatar
        : `${BASE_URL}${profileRes.data.avatar}`
      : DEFAULT_AVATAR;

    setAvatar(avatarUrl);
    localStorage.setItem("avatar", avatarUrl);
  };

  // REGISTER
  const register = async (username, email, password, password2) => {
    await axios.post(`${BASE_URL}/auth/users/`, {
      username,
      email,
      password,
      re_password: password2,
    });

    // Auto login after register
    await login(username, password);
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("avatar");
    setToken(null);
    setAvatar(DEFAULT_AVATAR);
    setUser(null);
    setIsAuthenticated(false);
  };

  // Update avatar
  const updateAvatar = (newAvatar) => {
    const avatarUrl = newAvatar.startsWith("http")
      ? newAvatar
      : `${BASE_URL}${newAvatar}`;

    setAvatar(avatarUrl);
    localStorage.setItem("avatar", avatarUrl);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        avatar: avatar || DEFAULT_AVATAR,
        isAuthenticated,
        login,
        register,
        logout,
        updateAvatar,
        axiosInstance,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
