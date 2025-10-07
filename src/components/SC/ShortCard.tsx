import Svg from "../../utils/extra/Svg";
import { useEffect, useState } from "react";
import { formatNumber } from "../../utils/util_fns";
import type { VideoCardProps } from "../../utils/interfaces/components/sc.comps/VideoCard";
import '../../styles/Cards.css';

function ShortCard({ video, onSelect }: VideoCardProps){

      const [hovered, setHovered] = useState('');
      const [isIframeReady, setIsIframeReady] = useState(false);
      const [isEmbeddable, setIsEmbeddable] = useState(true);

      if(!video) return 'idk';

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
        className="short-card-cont"
        onMouseEnter={() => setHovered(video.videoId)}
        onMouseLeave={() => setHovered('')}
        >
        <div className="short-card-video-area" style={{ position: 'relative' }}>
        {/* Always show thumbnail */}
        <img
          className="short-thumbnail"
          src={video.thumbnails.high || ""}
          alt={video.title}
        />

        {/* Show iframe preview only if embeddable */}
        {hovered === video.videoId && isEmbeddable && (
          <iframe
            className="short-preview"
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${video.videoId}&modestbranding=1&rel=0`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            title={video.title}
            onLoad={() => setIsIframeReady(true)}
          />
        )}
        </div>

        <div className="short-card-title-area">
        
          <div className="short-card-title-wrapper">
           <p className="short-card-title">{video.title}</p>
           <p className="short-card-views-text">{formatNumber(video.statistics.viewCount)} views</p>
          </div>

        <p className="video-card-options">
          <Svg type="video-options" />
        </p>
        </div>
        </div>
    )
};
export default ShortCard;