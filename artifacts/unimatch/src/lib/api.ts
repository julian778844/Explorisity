export type ApiUser = {
  id: number;
  username: string;
  displayName: string;
  bio: string | null;
  email: string | null;
  avatarColor: string;
  instagram: string | null;
  linkedin: string | null;
  facebook: string | null;
  twitter: string | null;
  tiktok: string | null;
  youtube: string | null;
  createdAt: string;
};

export type SocialPlatform = "instagram" | "linkedin" | "facebook" | "twitter" | "tiktok" | "youtube";

export type FollowItem = {
  id: number;
  schoolType: "undergrad" | "law" | "mba" | "med" | "trade";
  schoolId: string;
  createdAt: string;
};

const API_BASE = "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-Requested-With": "explorisity",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const j = await res.json();
      if (j && typeof j.error === "string") msg = j.error;
    } catch {}
    throw new Error(msg);
  }
  return (await res.json()) as T;
}

export const api = {
  me: () => request<{ user: ApiUser | null }>("/auth/me"),
  signup: (b: { username: string; password: string; displayName?: string }) =>
    request<{ user: ApiUser }>("/auth/signup", { method: "POST", body: JSON.stringify(b) }),
  login: (b: { username: string; password: string }) =>
    request<{ user: ApiUser }>("/auth/login", { method: "POST", body: JSON.stringify(b) }),
  logout: () => request<{ ok: true }>("/auth/logout", { method: "POST" }),
  updateProfile: (
    b: Partial<
      Pick<
        ApiUser,
        | "displayName"
        | "bio"
        | "email"
        | "avatarColor"
        | "instagram"
        | "linkedin"
        | "facebook"
        | "twitter"
        | "tiktok"
        | "youtube"
      >
    >,
  ) => request<{ user: ApiUser }>("/auth/me", { method: "PATCH", body: JSON.stringify(b) }),
  listFollows: () => request<{ follows: FollowItem[] }>("/follows"),
  addFollow: (b: { schoolType: FollowItem["schoolType"]; schoolId: string }) =>
    request<{ ok: true }>("/follows", { method: "POST", body: JSON.stringify(b) }),
  removeFollow: (type: FollowItem["schoolType"], id: string) =>
    request<{ ok: true }>(`/follows/${type}/${encodeURIComponent(id)}`, { method: "DELETE" }),
};
