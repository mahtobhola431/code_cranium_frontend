// hooks/useInitAuth.ts
"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAuth, logout } from "@/store/authSlice";
import { api } from "@/services/api";
import { RootState } from "@/store/store";


export const useInitAuth = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const { user, token: currentToken } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");

      // If no token, clear auth and stop loading
      if (!token) {
        dispatch(logout());
        setIsLoading(false);
        return;
      }

      // If we already have user data and token, no need to fetch again
      if (user && currentToken === token) {
        setIsLoading(false);
        return;
      }

      try {
        // Set token in API headers
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        // Fetch user data
        const response = await api.get("/auth/me");

        dispatch(setAuth({
          user: response.data,
          token
        }));
      } catch (error) {
        console.error("Auth initialization failed:", error);
        // Clear invalid token
        localStorage.removeItem("token");
        delete api.defaults.headers.common["Authorization"];
        dispatch(logout());
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, [dispatch, user, currentToken]);

  return isLoading;
};