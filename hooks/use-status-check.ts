"use client";

import { useState, useEffect, useCallback } from "react";

type SystemStatus = {
  database: boolean;
  ai: boolean;
  message: string;
};

export function useStatusCheck() {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const checkStatus = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      // We will build this API route later
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("Failed to fetch status");
      const data = await res.json();
      setStatus(data);
    } catch (error) {
      console.error("Health check failed:", error);
      setIsError(true);
      setStatus(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Check on mount
  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  return { 
    status, 
    isLoading, 
    isError, 
    refetch: checkStatus 
  };
}