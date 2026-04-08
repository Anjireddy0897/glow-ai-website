// centralised API helpers for talking to Flask backend
// In production we expect a full URL via VITE_API_URL. During local
// development we proxy `/api` through Vite, so leave the base URL empty
// (which causes fetch to use a same-origin path). Trim just in case.
// If VITE_API_URL is not set, default to empty string (proxy mode).
const BASE_URL = (import.meta.env.VITE_API_URL || "").trim();
// when set to "true" the frontend will avoid hitting a real server
// and instead return canned responses. useful for offline work or
// rapid UI prototyping without worrying about a backend.
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

async function request(path: string, options: RequestInit = {}) {
  if (USE_MOCK) {
    console.warn("Mock API enabled – returning fake response for", path);
    await new Promise((r) => setTimeout(r, 300));
    
    if (path.includes("/api/get_dashboard_stats")) {
      return {
        status: "success",
        total_analyses: 3,
        latest_score: 85,
        latest_date: "12/03/2026"
      };
    }
    if (path.includes("/api/get_all_recommendations")) {
      return {
        status: "success",
        results: [
          { date: "12/03/2026", score: 85, status: "Healthy", concerns: ["Photo Scan"] },
          { date: "10/03/2026", score: 78, status: "Normal", concerns: ["Survey Assessment"] },
        ]
      };
    }
    if (path.includes("/api/get_home_screen")) {
      return {
        status: "success",
        user: { id: 1, name: "Demo User", email: "demo@example.com", age: "28", gender: "Female" },
        analytics: { total_surveys: 2, total_scans: 1, total_analyses: 3 },
        latest_survey: { score: 85, score_rating: "Excellent", skin_type: "Normal", date: "12/03/2026" }
      };
    }
    return {} as any;
  }

  try {
    const normalizedBaseURL = BASE_URL.replace(/\/+$/, "");
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = normalizedBaseURL ? `${normalizedBaseURL}${normalizedPath}` : normalizedPath;

    const res = await fetch(url, {
      ...options,
    });

    if (!res.ok) {
      const text = await res.text();
      // include status and path for easier debugging
      throw new Error(`HTTP ${res.status} ${res.statusText}: ${text || ""}`);
    }

    return res.json();
  } catch (err: any) {
    // if it was an error we threw manually (e.g. HTTP status >= 400)
    // just re-throw it so the original status code and text are preserved
    if (err.message?.startsWith("HTTP ")) throw err;

    // network-level failure (DNS, refused connection, CORS, etc.)
    console.error("API request failed", { path, error: err });
    throw new Error(
      `Network error: could not reach ${BASE_URL}${path} (${err.message})`
    );
  }
}

export interface LoginResponse {
  status: string;
  user_id?: number;
  full_name?: string;
  email?: string;
  message?: string;
}

export function login(email: string, password: string) {
  if (USE_MOCK) {
    return new Promise<LoginResponse>((resolve) => {
      setTimeout(() => {
        resolve({ status: "success", user_id: 123, full_name: "Demo User" });
      }, 500);
    });
  }

  return request("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }) as Promise<LoginResponse>;
}

export function register(
  email: string,
  password: string,
  confirm_password: string,
  full_name: string,
  age: number | string,
  gender: string
) {
  if (USE_MOCK) {
    return new Promise<any>((resolve) => {
      setTimeout(() => {
        resolve({ status: "success" });
      }, 500);
    });
  }

  return request("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      password,
      confirm_password,
      full_name,
      age,
      gender,
    }),
  }) as Promise<any>;
}

export function submitSurvey(data: any) {
  return request("/api/submit_survey", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function calculateSkinScore(data: any) {
  // this mirrors the /skin-score endpoint defined in backend
  return request("/skin-score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

// Issue detected by AI with its confidence %
export interface SkinIssue {
  name: string;
  confidence: number;
}

export interface AiSkinDetectResponse {
  skin_type: string;
  detected_issue: string;
  confidence: number;
  recommendation?: string;
  // enriched fields from the improved backend
  skin_score?: number;
  oil_level?: number;
  hydration_level?: number;
  issues?: SkinIssue[];
  tips?: string[];
  status?: string;
  message?: string;
}

export async function aiSkinDetect(
  imageBlob: Blob,
  user_id: number | string
): Promise<AiSkinDetectResponse> {
  const form = new FormData();
  form.append("image", imageBlob, "photo.jpg");
  form.append("user_id", String(user_id));
  
  const url = BASE_URL ? `${BASE_URL.replace(/\/$/, "")}/api/ai_skin_detect/` : "/api/ai_skin_detect/";
  
  const res = await fetch(url, {
    method: "POST",
    body: form,
  });

  try {
    const data = await res.json();
    return data;
  } catch (err) {
    if (!res.ok) {
        throw new Error("Server error: " + res.status);
    }
    throw err;
  }
}

export function getLastRecommendation(user_id: number | string) {
  return request(`/api/get_recommendation/${user_id}`, {
    method: "GET",
  });
}

export function getDashboardStats(user_id: number | string) {
  return request(`/api/get_dashboard_stats/${user_id}`, {
    method: "GET",
  });
}

export function getHistory(user_id: number | string) {
  return request(`/api/get_all_recommendations/${user_id}`, {
    method: "GET",
  });
}

export function getLatestSurvey(user_id: number | string) {
  return request(`/api/get_latest_survey/${user_id}`, {
    method: "GET",
  });
}

export function getHomeScreen(user_id: number | string) {
  return request(`/api/get_home_screen/${user_id}`, {
    method: "GET",
  });
}

export function recommendProducts(user_id: number | string, skin_score: number) {
  return request("/api/recommend_products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, skin_score }),
  });
}

export function updateProfile(user_id: number | string, full_name: string, email: string, age: string, gender: string) {
  if (USE_MOCK) {
    return new Promise<any>((resolve) => {
      setTimeout(() => resolve({ status: "success" }), 300);
    });
  }

  return request("/api/update_profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, full_name, email, age, gender }),
  });
}

export async function uploadProfilePhoto(file: File): Promise<{ filename: string; image_url: string }> {
  const form = new FormData();
  form.append("photo", file);

  const url = BASE_URL ? `${BASE_URL.replace(/\/$/, "")}/upload-profile` : "/upload-profile";

  const res = await fetch(url, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    throw new Error(await res.text());
  }
  return res.json();
}

export default {
  login,
  register,
  submitSurvey,
  calculateSkinScore,
  aiSkinDetect,
  getLastRecommendation,
  getHistory,
  getLatestSurvey,
  getHomeScreen,
  updateProfile,
  getDashboardStats,
  uploadProfilePhoto,
  recommendProducts,
};
