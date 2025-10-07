import Svg from "../../utils/extra/Svg";
import fallbackChannel from '../../assets/fallback-img.jpg';
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { formatDuration, formatNumber, getTimeAgo } from "../../utils/util_fns";
import type { VideoCardProps } from "../../utils/interfaces/components/sc.comps/VideoCard";
import '../../styles/Cards.css';

function VideoCard({ video, onSelect, loading = false }: VideoCardProps) {
  const [hovered, setHovered] = useState('');
  const [isIframeReady, setIsIframeReady] = useState(false);
  const [isEmbeddable, setIsEmbeddable] = useState(true);

  // Check if video is embeddable
  useEffect(() => {
    if (!video?.videoId || loading) return; 
    fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${video.videoId}&format=json`)
      .then(res => {
        if (!res.ok) throw new Error("Not embeddable");
        setIsEmbeddable(true);
      })
      .catch(() => setIsEmbeddable(false));
  }, [video?.videoId, loading]);

  // Render full card even if loading
  return (
    <div
      className="video-card"
      onMouseEnter={() => !loading && setHovered(video?.videoId || '')}
      onMouseLeave={() => {
        setHovered('');
        setIsIframeReady(false);
      }}
      onClick={() => !loading && video && onSelect(video.videoId)}
    >
      <div className="video-area" style={{ position: 'relative' }}>
        {/* Thumbnail */}
        {loading ? (
          <div className="video-thumbnail fallback"></div>
        ) : (
          <img
            className="video-thumbnail"
            src={video?.thumbnails?.medium || ""}
            alt={video?.title || ""}
          />
        )}

        {/* Hover preview */}
        {!loading && hovered === video?.videoId && isEmbeddable && (
          <iframe
            className="video-preview"
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=0&controls=0&loop=1&playlist=${video.videoId}&modestbranding=1&rel=0`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            title={video.title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: isIframeReady ? 1 : 0,
              transition: 'opacity 0.3s ease',
            }}
            onLoad={() => setIsIframeReady(true)}
          />
        )}

        {/* Duration overlay */}
        {!loading && (
          <p className="video-card-duration-text">
            {formatDuration(video?.statistics?.duration) || '00:00'}
          </p>
        )}
      </div>

      <div className="video-card-bottom-section">
        <div className="channel-info">
          {loading ? (
            <div className="channel-thumbnail fallback"></div>
          ) : (
            <img
              src={
                video?.channelInfo?.channelThumbnail || fallbackChannel
              }
              alt={video?.channelInfo?.channelTitle || ""}
              className="channel-thumbnail"
            />
          )}
        </div>

        <div className="title-area">
          <p className="video-card-title">
            {loading ? <div className="fetching-text"></div> : video?.title}
          </p>
          <NavLink
            className="video-card-channel-name"
            to={loading ? "#" : `/channel/${video?.channelId}`}
          >
            {loading ? <div className="fetching-text channel"></div> : video?.channelInfo?.channelTitle || ""}
          </NavLink>
          {!loading && (
            <p className="video-card-date">
              {formatNumber(video?.statistics?.viewCount)} views 
              <span className="small-text"> • </span>
              {getTimeAgo(video?.publishedAt ?? "unknown")}
            </p>
          )}
        </div>

        {!loading && (
          <p className="video-card-options">
            <Svg type="video-options" />
          </p>
        )}
      </div>
    </div>
  );
}

export default VideoCard;
