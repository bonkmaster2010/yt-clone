export function formatNumber(num?: string) {
    if (!num) return "0";
    const number = parseInt(num, 10);
    if (number >= 1_000_000) return (number / 1_000_000).toFixed(1) + "M";
    if (number >= 1_000) return (number / 1_000).toFixed(1) + "K";
    return number.toString();
  }

  export function formatDuration(isoDuration?: string) {
    if (!isoDuration) return "";
    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return isoDuration;
    const hours = parseInt(match[1] || "0");
    const minutes = parseInt(match[2] || "0");
    const seconds = parseInt(match[3] || "0");
    const hDisplay = hours > 0 ? hours + ":" : "";
    const mDisplay = hours > 0 && minutes < 10 ? "0" + minutes : minutes;
    const sDisplay = seconds < 10 ? "0" + seconds : seconds;
    return hDisplay + mDisplay + ":" + sDisplay;
  }

  export function getTimeAgo(dateString: string) {
    const now = new Date();
    const published = new Date(dateString);
    const diff = now.getTime() - published.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);
    if (years > 0) return `${years} year${years > 1 ? "s" : ""} ago`;
    if (months > 0) return `${months} month${months > 1 ? "s" : ""} ago`;
    if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
  }

  export function getRandomVideos(videos: any, count = 20) {
    const shuffled = [...videos];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; 
    }
    return shuffled.slice(0, count);
   }

    export function parseDuration(isoDuration: string) {
    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    const hours = parseInt(match[1] || "0");
    const minutes = parseInt(match[2] || "0");
    const seconds = parseInt(match[3] || "0");
    return hours * 3600 + minutes * 60 + seconds;
    }

    export function decodeHtml(html: string) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
    }
