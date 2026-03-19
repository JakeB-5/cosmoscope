// NASA API client

const API_KEY = process.env.NASA_API_KEY || "DEMO_KEY";
const NASA_BASE = "https://api.nasa.gov";

async function fetchNasa<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(endpoint, NASA_BASE);
  url.searchParams.set("api_key", API_KEY);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`NASA API error: ${res.status} ${res.statusText}`);
  return res.json();
}

export async function getApod() {
  return fetchNasa<import("./types").ApodData>("/planetary/apod");
}

export async function getNeoFeed() {
  const today = new Date().toISOString().split("T")[0];
  return fetchNasa<import("./types").NeoFeed>("/neo/rest/v1/feed", {
    start_date: today,
    end_date: today,
  });
}

export async function getMarsPhotos() {
  return fetchNasa<{ photos: import("./types").MarsPhoto[] }>(
    "/mars-photos/api/v1/rovers/curiosity/photos",
    { sol: "1000", page: "1" }
  );
}

export async function getISSPosition(): Promise<import("./types").ISSPosition> {
  const res = await fetch("https://api.open-notify.org/iss-now.json", { cache: "no-store" });
  if (!res.ok) throw new Error("ISS API error");
  const data = await res.json();
  return {
    latitude: parseFloat(data.iss_position.latitude),
    longitude: parseFloat(data.iss_position.longitude),
    timestamp: data.timestamp,
  };
}

export async function getDonkiNotifications() {
  const end = new Date().toISOString().split("T")[0];
  const start = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  return fetchNasa<import("./types").DonkiEvent[]>("/DONKI/notifications", {
    startDate: start,
    endDate: end,
    type: "all",
  });
}
