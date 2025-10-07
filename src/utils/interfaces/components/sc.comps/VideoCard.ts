export interface VideoCardProps {
  video?: {
    videoId: string;
    publishedAt: string;
    channelId: string;
    title: string;
    description: string;
    thumbnails: {
      default: string | null;
      medium: string | null;
      high: string | null;
      maxres?: string | null;
    };
    statistics: {
      duration: string; 
      viewCount?: string;
      likeCount?: string;
      favoriteCount?: string;
      commentCount?: string;
    };
    channelInfo?: {
      channelTitle?: string;
      channelThumbnail?: string;
      banner?: string | null;
    };
  };
  onSelect: (videoId: string) => void;
  loading?: boolean;
}
