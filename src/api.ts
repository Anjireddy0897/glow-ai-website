// centralised API helpers for talking to Flask backend
// In production we expect a full URL via VITE_API_URL. During local
// development we proxy `/api` through Vite, so leave the base URL empty
// (which causes fetch to use a same‑origin path). Trim just in case.
const BASE_URL = (import.meta.env.VITE_API_URL || "").trim();
// when set to "true" the frontend will avoid hitting a real server
// and instead return canned responses. useful for offline work or
// rapid UI prototyping without worrying about a backend.
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

async function request(path: string, options: RequestInit = {}) {
  if (USE_MOCK) {
    console.warn("Mock API enabled – returning fake response for", path);
    await new Promise((r) => setTimeout(r, 300));
    
    if (path.includes("/api/get_dashboard_stats/")) {
      return {
        status: "success",
        total_analyses: 3,
        latest_score: 85,
        latest_date: "12/03/2026"
      };
    }
    if (path.includes("/api/get_all_recommendations/")) {
      return {
        status: "success",
        results: [
          { date: "12/03/2026", score: 85, status: "Healthy", concerns: ["Photo Scan"] },
          { date: "10/03/2026", score: 78, status: "Normal", concerns: ["Survey Assessment"] },
        ]
      };
    }
    return {} as any;
  }

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      credentials: "include", // if you later add cookie support
      ...options,
    });

    if (!res.ok) {
      const text = await res.text();
      // include status and path for easier debugging
      throw new Error(`HTTP ${res.status} ${res.statusText}: ${text || ""}`);
    }

    return res.json();
  } catch (err: any) {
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

  return request("/api/login/", {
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

  return request("/api/register/", {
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
  return request("/api/submit_survey/", {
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

export interface AiSkinDetectResponse {
  skin_type: string;
  detected_issue: string;
  confidence: number;
  recommendation: string;
}

export async function aiSkinDetect(
  imageBlob: Blob,
  user_id: number | string
): Promise<AiSkinDetectResponse> {
  const form = new FormData();
  form.append("image", imageBlob, "photo.jpg");
  form.append("user_id", String(user_id));
  const res = await fetch(`${BASE_URL}/api/ai_skin_detect/`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    throw new Error(await res.text());
  }
  return res.json();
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

export function recommendProducts(user_id: number | string, skin_score: number) {
  return request("/api/recommend_products/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, skin_score }),
  });
}

export function updateProfile(user_id: number | string, full_name: string, email: string) {
  if (USE_MOCK) {
    return new Promise<any>((resolve) => {
      setTimeout(() => resolve({ status: "success" }), 300);
    });
  }

  return request("/api/update_profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, full_name, email }),
  });
}

export default {
  login,
  register,
  submitSurvey,
  calculateSkinScore,
  aiSkinDetect,
  getLastRecommendation,
  getHistory,
  updateProfile,
  getDashboardStats,
};
