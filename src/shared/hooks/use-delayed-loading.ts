'use client';

import { useEffect, useState } from 'react';

interface UseDelayedLoadingOptions {
  delay?: number;
  initialLoading?: boolean;
}

export function useDelayedLoading({
  delay = 1000,
  initialLoading = true,
}: UseDelayedLoadingOptions = {}) {
  const [isLoading, setIsLoading] = useState(initialLoading);

  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [isLoading, delay]);

  return {
    isLoading,
    setIsLoading,
  };
}
