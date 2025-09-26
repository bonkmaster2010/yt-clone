import Svg from "../../utils/extra/Svg";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { formatDuration, formatNumber, getTimeAgo } from "../../utils/util_fns";
import type { VideoCardProps } from "../../utils/interfaces/components/sc.comps/VideoCard";
import '../../styles/Cards.css';

function VideoCard({ video, onSelect }: VideoCardProps) {
  const [hovered, setHovered] = useState('');
  const [isIframeReady, setIsIframeReady] = useState(false);
  const [isEmbeddable, setIsEmbeddable] = useState(true);

  // Check if the video is embeddable using YouTube oEmbed
  useEffect(() => {
    if (!video.videoId) return;
    fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${video.videoId}&format=json`)
      .then(res => {
        if (!res.ok) throw new Error("Not embeddable");
        setIsEmbeddable(true);
      })
      .catch(() => setIsEmbeddable(false));
  }, [video.videoId]);

  return (
    <div
      className="video-card"
      onMouseEnter={() => setHovered(video.videoId)}
      onMouseLeave={() => {
        setHovered('');
        setIsIframeReady(false);
      }}
      onClick={() => onSelect(video.videoId)}
    >
      <div className="video-area" style={{ position: 'relative' }}>
        {/* Always show thumbnail */}
        <img
          className="video-thumbnail"
          src={video.thumbnails.medium || ""}
          alt={video.title}
        />

        {/* Show iframe preview only if embeddable */}
        {hovered === video.videoId && isEmbeddable && (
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
        <p className="video-card-duration-text">
          {formatDuration(video.statistics?.duration) || '25:50'}
        </p>
      </div>

      <div className="video-card-bottom-section">
        <div className="channel-info">
          <img
            src={video.channelInfo?.channelThumbnail || "https://via.placeholder.com/36"}
            alt={video.channelInfo?.channelTitle || ""}
            className="channel-thumbnail"
          />
        </div>

        <div className="title-area">
          <p className="video-card-title">{video.title}</p>
          <NavLink
            className="video-card-channel-name"
            to={`/channel/${video.channelId}`}
          >
            {video.channelInfo?.channelTitle || ""}
          </NavLink>
          <p className="video-card-date">
            {formatNumber(video.statistics?.viewCount)} views 
            <span className="small-text"> • </span>
            {getTimeAgo(video.publishedAt)}
          </p>
        </div>

        <p className="video-card-options">
          <Svg type="video-options" />
        </p>
      </div>
    </div>
  );
}

export default VideoCard;
