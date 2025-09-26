import https from "https";
import fs from "fs";

const API_KEY = "AIzaSyCRRqbdBmW22ReQZAOtjLqK2x8OQqRn520";

// Fetch JSON helper
function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (err) {
            reject(new Error("Failed to parse JSON: " + err.message));
          }
        });
      })
      .on("error", (err) => reject(err));
  });
}

// Chunk array into batches
function chunkArray(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

// Fetch videos for a single query across multiple categories
async function fetchVideos(query, maxResults = 25, duration = "any") {
  const categories = ["28", "27"]; // Example categories: Technology + Education
  let videos = [];

  for (const category of categories) {
    const url = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&part=snippet&type=video&videoDuration=${duration}&videoCategoryId=${category}&maxResults=${maxResults}&q=${encodeURIComponent(query)}&relevanceLanguage=en&regionCode=US`;
    try {
      const data = await fetchJSON(url);
      if (data.items) videos.push(...data.items);
    } catch (err) {
      console.error(`Error fetching category ${category}:`, err.message);
    }
  }

  return videos.slice(0, maxResults);
}

// Fetch detailed video stats & duration
async function fetchVideoDetails(videoIds) {
  const uniqueIds = Array.from(new Set(videoIds));
  const batches = chunkArray(uniqueIds, 50);
  const detailsMap = {};

  for (const batch of batches) {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${batch.join(",")}&key=${API_KEY}`;
    const data = await fetchJSON(url);
    if (data.items) {
      data.items.forEach((video) => {
        detailsMap[video.id] = {
          viewCount: video.statistics?.viewCount || "0",
          likeCount: video.statistics?.likeCount || "0",
          favoriteCount: video.statistics?.favoriteCount || "0",
          commentCount: video.statistics?.commentCount || "0",
          duration: video.contentDetails?.duration || null,
        };
      });
    }
  }

  return detailsMap;
}

// Fetch channel details
async function fetchChannelDetails(channelIds) {
  const uniqueIds = Array.from(new Set(channelIds));
  const batches = chunkArray(uniqueIds, 50);
  const channelsMap = {};

  for (const batch of batches) {
    const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,brandingSettings&id=${batch.join(",")}&key=${API_KEY}`;
    const data = await fetchJSON(url);
    if (data.items) {
      data.items.forEach((channel) => {
        channelsMap[channel.id] = {
          channelTitle: channel.snippet.title,
          channelThumbnail: channel.snippet.thumbnails?.default?.url || null,
          banner: channel.brandingSettings?.image?.bannerExternalUrl || null,
        };
      });
    }
  }

  return channelsMap;
}

// Main function with multiple queries
async function main() {
  try {
    const queries = ["technology", "self improvement", "education"];
    let allVideos = [];

    for (const query of queries) {
      console.log(`Fetching long videos for "${query}"...`);
      const longVideos = await fetchVideos(query, 25, "long");
      allVideos.push(...longVideos);

      console.log(`Fetching short videos for "${query}"...`);
      const shortVideos = await fetchVideos(query, 25, "short");
      allVideos.push(...shortVideos);
    }

    const videoIds = allVideos.map((v) => v.id.videoId);
    const channelIds = allVideos.map((v) => v.snippet.channelId);

    console.log("Fetching video statistics & durations...");
    const videoDetails = await fetchVideoDetails(videoIds);

    console.log("Fetching channel details...");
    const channels = await fetchChannelDetails(channelIds);

    const enrichedVideos = allVideos.map((video) => ({
      videoId: video.id.videoId,
      publishedAt: video.snippet.publishedAt,
      channelId: video.snippet.channelId,
      title: video.snippet.title,
      description: video.snippet.description,
      thumbnails: {
        default: video.snippet.thumbnails.default?.url || null,
        medium: video.snippet.thumbnails.medium?.url || null,
        high: video.snippet.thumbnails.high?.url || null,
        maxres: video.snippet.thumbnails.maxres?.url || null,
      },
      statistics: videoDetails[video.id.videoId] || {},
      channelInfo: channels[video.snippet.channelId] || {},
    }));

    fs.writeFileSync("videos.json", JSON.stringify(enrichedVideos, null, 2));
    console.log(`✅ Saved ${enrichedVideos.length} videos with stats, durations, and channel info.`);
  } catch (err) {
    console.error("❌ Error in main:", err.message);
  }
}

main();
