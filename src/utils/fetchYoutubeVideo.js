export async function fetchYoutubeVideo(query) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ Missing YouTube API Key");
      return null;
    }

    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(
      query + " Nigerian recipe"
    )}&key=${apiKey}&maxResults=1`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("YouTube API Error: " + res.status);

    const data = await res.json();
    if (!data.items.length) return null;

    return `https://www.youtube.com/watch?v=${data.items[0].id.videoId}`;
  } catch (err) {
    console.error("❌ YouTube Error:", err);
    return null;
  }
}
