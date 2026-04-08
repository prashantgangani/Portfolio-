import { useState, useEffect } from 'react';

export function useImagePreloader(imageUrls) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;
    const total = imageUrls.length;

    if (total === 0) {
      setLoaded(true);
      return;
    }

    const loaders = imageUrls.map((url) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
          if (isCancelled) return;
          loadedCount++;
          setProgress((loadedCount / total) * 100);
          resolve(url);
        };
        img.onerror = () => {
          if (isCancelled) return;
          loadedCount++;
          setProgress((loadedCount / total) * 100);
          resolve(url); // Resolve anyway to not break Promise.all
        };
      });
    });

    Promise.all(loaders).then(() => {
      if (!isCancelled) {
        // Small delay to ensure smooth transition
        setTimeout(() => setLoaded(true), 300);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [imageUrls]);

  return { loaded, progress };
}
