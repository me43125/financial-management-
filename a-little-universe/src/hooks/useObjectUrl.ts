import { useState, useCallback, useEffect } from "react";

export function useObjectUrl() {
  const [urls, setUrls] = useState<Set<string>>(new Set());

  const create = useCallback((file: Blob | MediaSource) => {
    const url = URL.createObjectURL(file);
    setUrls((prev) => new Set(prev).add(url));
    return url;
  }, []);

  const revoke = useCallback((url: string) => {
    URL.revokeObjectURL(url);
    setUrls((prev) => {
      const next = new Set(prev);
      next.delete(url);
      return next;
    });
  }, []);

  const revokeAll = useCallback(() => {
    urls.forEach((url) => URL.revokeObjectURL(url));
    setUrls(new Set());
  }, [urls]);

  useEffect(() => {
    return () => {
      revokeAll();
    };
  }, [revokeAll]);

  return { create, revoke, revokeAll };
}
