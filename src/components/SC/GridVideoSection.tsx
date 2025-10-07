import VideoCard from "./VideoCard";
import useMainStore from "../../states/MainStore.store";
import { getRandomVideos, parseDuration } from "../../utils/util_fns";
import { useEffect, useState, useRef, useCallback } from "react";
import '../../styles/Sections.css';

const CHUNK_SIZE = 24;

function GVS({ last = false }: { last?: boolean }) {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const hasMoreRef = useRef(true);
  useEffect(() => { hasMoreRef.current = hasMore; }, [hasMore]);

  const addVideos = useMainStore(state => state.addVideos);
  const getUnusedVideos = useMainStore(state => state.getUnusedVideos);

  const sentinelRef = useRef<HTMLDivElement>(null);

  const fetchVideos = useCallback(async () => {
    if (!hasMoreRef.current) return;
    setLoading(true);

    try {
      const res = await fetch("/videos.json");
      if (!res.ok) throw new Error(`Failed to fetch videos.json: ${res.status}`);
      const allVideos = await res.json();

      const validVideos = allVideos.filter(
        (v: any) =>
          parseDuration(v.statistics?.duration) > 90 &&
          v.thumbnails?.medium &&
          v.channelInfo?.channelThumbnail &&
          v.title
      );

      const unusedVideos = getUnusedVideos(validVideos);

      if (unusedVideos.length === 0) {
        hasMoreRef.current = false;
        setHasMore(false);
        return;
      }

      const selectedVideos = getRandomVideos(unusedVideos, Math.min(CHUNK_SIZE, unusedVideos.length));
      addVideos(selectedVideos.map(v => v.videoId));
      setVideos(prev => [...prev, ...selectedVideos]);
    } catch (err) {
      console.error("Video fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [addVideos, getUnusedVideos]);

  // Initial fetch
  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  // Infinite scroll with IntersectionObserver
  useEffect(() => {
    if (!last) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loading && hasMoreRef.current) {
          fetchVideos();
        }
      },
      { root: null, rootMargin: "200px", threshold: 0.1 }
    );

    if (sentinelRef.current) observer.observe(sentinelRef.current);

    return () => {
      if (sentinelRef.current) observer.unobserve(sentinelRef.current);
    };
  }, [last, fetchVideos, loading]);

  return (
    <div className="gvs-main-cont">
      <div className="gvs-videos-cont">
        {videos.map((v, i) => (
          <VideoCard
            key={`${v.videoId}-${i}`}
            video={v}
            onSelect={(vi: any) => console.log(vi)}
          />
        ))}
      </div>

      {/* Sentinel div triggers next fetch */}
      <div ref={sentinelRef} style={{ height: "1px" }} />

      {/* Loading placeholders */}
      {loading && Array.from({ length: 10 }).map((_, i) => (
        <VideoCard
          key={`loading-${i}`}
          loading={true}
          onSelect={() => {}}
        />
      ))}
    </div>
  );
}

export default GVS;
