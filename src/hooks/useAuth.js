import { useState, useEffect } from "react";
import { authAPI } from "../utils/api";
import { getToken, removeToken } from "../utils/auth";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await authAPI.getProfile();
        setUser(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching user profile:", err);
        
        // Si 404, l'endpoint n'existe pas - clear token et stop
        if (err.response?.status === 404) {
          console.error("Profile endpoint not found (404). Please check your backend API.");
          removeToken();
          setUser(null);
        } else if (err.response?.status === 401) {
          // Token invalide
          removeToken();
          setUser(null);
        } else {
          setError(err.response?.data?.message || "Failed to fetch user");
        }
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const refreshUser = async () => {
    try {
      const response = await authAPI.getProfile();
      setUser(response.data);
      setError(null);
    } catch (err) {
      console.error("Error refreshing user:", err);
      setError(err.response?.data?.message || "Failed to refresh user");
      if (err.response?.status === 401 || err.response?.status === 404) {
        removeToken();
        setUser(null);
      }
    }
  };

  return { user, loading, error, refreshUser, setUser };
};
