import { useEffect, useState, useCallback } from "react";

export type UserProfile = {
  username: string;
  displayName: string;
  bio: string;
  avatarColor: string;
  email: string;
  joinedAt: string;
};

const KEY_PROFILE = "explorisity:profile";
const KEY_SCHOOLS = "explorisity:followedSchools";
const KEY_USERS = "explorisity:followedUsers";

const DEFAULT_AVATAR_COLORS = ["#7C3AED", "#06B6D4", "#EC4899", "#F59E0B", "#10B981", "#EF4444", "#3B82F6"];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("explorisity:store", { detail: { key } }));
  } catch {
    // ignore quota errors
  }
}

export function useProfile(): [UserProfile | null, (p: UserProfile | null) => void] {
  const [profile, setProfileState] = useState<UserProfile | null>(() => read<UserProfile | null>(KEY_PROFILE, null));
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { key: string } | undefined;
      if (!detail || detail.key === KEY_PROFILE) setProfileState(read<UserProfile | null>(KEY_PROFILE, null));
    };
    window.addEventListener("explorisity:store", handler);
    return () => window.removeEventListener("explorisity:store", handler);
  }, []);
  const setProfile = useCallback((p: UserProfile | null) => {
    if (p === null) {
      window.localStorage.removeItem(KEY_PROFILE);
      window.dispatchEvent(new CustomEvent("explorisity:store", { detail: { key: KEY_PROFILE } }));
    } else {
      write(KEY_PROFILE, p);
    }
  }, []);
  return [profile, setProfile];
}

export function useFollowedSchools(): {
  followed: string[];
  isFollowing: (id: string) => boolean;
  toggle: (id: string) => void;
} {
  const [followed, setFollowed] = useState<string[]>(() => read<string[]>(KEY_SCHOOLS, []));
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { key: string } | undefined;
      if (!detail || detail.key === KEY_SCHOOLS) setFollowed(read<string[]>(KEY_SCHOOLS, []));
    };
    window.addEventListener("explorisity:store", handler);
    return () => window.removeEventListener("explorisity:store", handler);
  }, []);
  const toggle = useCallback((id: string) => {
    const cur = read<string[]>(KEY_SCHOOLS, []);
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    write(KEY_SCHOOLS, next);
  }, []);
  return { followed, isFollowing: (id) => followed.includes(id), toggle };
}

export function useFollowedUsers(): {
  followed: string[];
  isFollowing: (id: string) => boolean;
  toggle: (id: string) => void;
} {
  const [followed, setFollowed] = useState<string[]>(() => read<string[]>(KEY_USERS, []));
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as { key: string } | undefined;
      if (!detail || detail.key === KEY_USERS) setFollowed(read<string[]>(KEY_USERS, []));
    };
    window.addEventListener("explorisity:store", handler);
    return () => window.removeEventListener("explorisity:store", handler);
  }, []);
  const toggle = useCallback((id: string) => {
    const cur = read<string[]>(KEY_USERS, []);
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    write(KEY_USERS, next);
  }, []);
  return { followed, isFollowing: (id) => followed.includes(id), toggle };
}

export function makeProfileFromUsername(username: string): UserProfile {
  const trimmed = username.trim() || "you";
  const colorIdx = Math.abs(trimmed.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) % DEFAULT_AVATAR_COLORS.length;
  return {
    username: trimmed.toLowerCase().replace(/[^a-z0-9_]/g, ""),
    displayName: trimmed.charAt(0).toUpperCase() + trimmed.slice(1),
    bio: "",
    avatarColor: DEFAULT_AVATAR_COLORS[colorIdx],
    email: "",
    joinedAt: new Date().toISOString().slice(0, 10),
  };
}

// Mock community of suggested users to follow
export const SUGGESTED_USERS = [
  { id: "ivy_admit_2026", displayName: "Ivy Admit '26", bio: "Yale '30 hopeful · debate · cello", avatarColor: "#0F4D92", followers: 4821 },
  { id: "premed_grind", displayName: "PreMed Grind", bio: "MCAT 521 · UCSF or bust", avatarColor: "#10B981", followers: 2103 },
  { id: "wharton_dreams", displayName: "Wharton Dreams", bio: "Finance recruiting takes only", avatarColor: "#011F5B", followers: 7340 },
  { id: "stem_mom", displayName: "Stem Mom", bio: "Helping my kid pick CS programs", avatarColor: "#EC4899", followers: 988 },
  { id: "lac_truther", displayName: "LAC Truther", bio: "Williams > Harvard, fight me", avatarColor: "#512888", followers: 3211 },
  { id: "first_gen_first", displayName: "First Gen First", bio: "Demystifying the application game", avatarColor: "#F59E0B", followers: 12440 },
  { id: "intl_student_uk", displayName: "Intl Student UK", bio: "Oxbridge interviews · A-levels", avatarColor: "#002147", followers: 1876 },
  { id: "law_school_lurker", displayName: "Law School Lurker", bio: "T14 admit · LSAT 175", avatarColor: "#A51C30", followers: 5290 },
];
