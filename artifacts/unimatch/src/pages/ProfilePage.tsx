import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { universities } from "@/data/universities";
import { lawSchools } from "@/data/lawSchools";
import { mbaPrograms } from "@/data/mbaPrograms";
import { medSchools } from "@/data/medSchools";
import { useProfile, useFollowedSchools, useFollowedUsers, makeProfileFromUsername, SUGGESTED_USERS } from "@/lib/userStore";
import { User, Mail, Edit3, Heart, Users, LogIn, Save, X } from "lucide-react";

const AVATAR_COLORS = ["#7C3AED", "#06B6D4", "#EC4899", "#F59E0B", "#10B981", "#EF4444", "#3B82F6", "#A855F7"];

export default function ProfilePage() {
  const [profile, setProfile] = useProfile();
  const { followed: followedSchools, toggle: toggleSchool } = useFollowedSchools();
  const { followed: followedUsers, isFollowing: isFollowingUser, toggle: toggleUser } = useFollowedUsers();
  const [editing, setEditing] = useState(false);
  const [signInName, setSignInName] = useState("");
  const [draft, setDraft] = useState(profile);

  const startEdit = () => {
    setDraft(profile);
    setEditing(true);
  };

  const saveEdit = () => {
    if (draft) setProfile(draft);
    setEditing(false);
  };

  const signIn = () => {
    if (!signInName.trim()) return;
    setProfile(makeProfileFromUsername(signInName));
    setSignInName("");
  };

  // Resolve followed school IDs across all 4 datasets
  const allSchools = [
    ...universities.map((u) => ({ id: u.id, name: u.name, loc: u.location, color: u.color, kind: "Undergrad", href: `/university/${u.id}` })),
    ...lawSchools.map((l) => ({ id: l.id, name: l.name, loc: l.loc, color: l.color, kind: "Law", href: "/law" })),
    ...mbaPrograms.map((p) => ({ id: p.id, name: p.name, loc: p.loc, color: p.color, kind: "MBA", href: "/mba" })),
    ...medSchools.map((m) => ({ id: m.id, name: m.name, loc: m.loc, color: m.color, kind: "Med", href: "/med" })),
  ];
  const followingSchoolList = allSchools.filter((s) => followedSchools.includes(s.id));

  if (!profile) {
    return (
      <div className="min-h-screen px-4 py-20 max-w-md mx-auto">
        <div className="rounded-3xl border border-border bg-card p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground mb-4 shadow-lg">
            <LogIn className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black mb-2">Sign In</h1>
          <p className="text-muted-foreground mb-6 text-sm">Create a local profile to follow schools, save comparisons, and follow other students.</p>
          <input
            value={signInName}
            onChange={(e) => setSignInName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && signIn()}
            placeholder="Pick a username"
            className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm mb-3"
            data-testid="input-signin-username"
          />
          <button
            onClick={signIn}
            disabled={!signInName.trim()}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold hover-elevate disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            data-testid="button-signin-submit"
          >
            Sign In
          </button>
          <div className="text-xs text-muted-foreground mt-4">
            Your profile is stored locally in your browser. No password, no email required.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10 max-w-5xl mx-auto">
      {/* Profile header */}
      <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/5 p-8 mb-8">
        <div className="flex items-start gap-6 flex-wrap">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-4xl font-black flex-shrink-0 shadow-xl"
            style={{ backgroundColor: profile.avatarColor }}
          >
            {profile.displayName.charAt(0).toUpperCase()}
          </div>

          {editing ? (
            <div className="flex-1 min-w-[260px] space-y-3">
              <input
                value={draft?.displayName ?? ""}
                onChange={(e) => setDraft((d) => d && { ...d, displayName: e.target.value })}
                placeholder="Display name"
                className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none font-bold text-xl"
                data-testid="input-display-name"
              />
              <textarea
                value={draft?.bio ?? ""}
                onChange={(e) => setDraft((d) => d && { ...d, bio: e.target.value })}
                placeholder="Bio (e.g., Senior · CS major · UPenn '30 hopeful)"
                rows={2}
                className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none text-sm"
                data-testid="input-bio"
              />
              <input
                value={draft?.email ?? ""}
                onChange={(e) => setDraft((d) => d && { ...d, email: e.target.value })}
                placeholder="Email (optional)"
                type="email"
                className="w-full px-4 py-2 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none text-sm"
                data-testid="input-email"
              />
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Avatar Color</div>
                <div className="flex gap-2 flex-wrap">
                  {AVATAR_COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setDraft((d) => d && { ...d, avatarColor: c })}
                      className={`w-8 h-8 rounded-full transition-all ${draft?.avatarColor === c ? "ring-2 ring-offset-2 ring-foreground scale-110" : ""}`}
                      style={{ backgroundColor: c }}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={saveEdit} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover-elevate" data-testid="button-save-profile">
                  <Save className="w-4 h-4" /> Save
                </button>
                <button onClick={() => setEditing(false)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-foreground font-bold text-sm hover-elevate">
                  <X className="w-4 h-4" /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 min-w-[260px]">
              <h1 className="text-3xl font-black mb-1">{profile.displayName}</h1>
              <div className="text-sm text-muted-foreground mb-2">@{profile.username} · joined {profile.joinedAt}</div>
              {profile.bio && <p className="text-foreground mb-2">{profile.bio}</p>}
              {profile.email && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-3.5 h-3.5" /> {profile.email}
                </div>
              )}
              <div className="flex gap-2 mt-4">
                <button onClick={startEdit} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary font-bold text-sm hover-elevate" data-testid="button-edit-profile">
                  <Edit3 className="w-4 h-4" /> Edit Profile
                </button>
                <button
                  onClick={() => { if (confirm("Sign out and clear your local profile?")) setProfile(null); }}
                  className="px-4 py-2 rounded-lg bg-muted text-foreground font-bold text-sm hover-elevate"
                  data-testid="button-signout"
                >
                  Sign Out
                </button>
              </div>
            </div>
          )}

          <div className="flex gap-6 flex-shrink-0">
            <div className="text-center">
              <div className="text-3xl font-black text-primary">{followedSchools.length}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Schools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-primary">{followedUsers.length}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Following</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Following schools */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary fill-current" /> Schools You Follow
            </h2>
            <span className="text-xs text-muted-foreground">{followingSchoolList.length}</span>
          </div>

          {followingSchoolList.length === 0 ? (
            <div className="text-center py-12 rounded-2xl border border-border/60 bg-card text-muted-foreground">
              <Heart className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p className="text-sm">Not following any schools yet</p>
              <Link href="/rankings" className="text-xs text-primary mt-2 block hover:underline">Browse undergrad rankings →</Link>
            </div>
          ) : (
            <div className="space-y-2">
              {followingSchoolList.map((s, i) => (
                <motion.div
                  key={`${s.kind}-${s.id}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-border/60 bg-card group"
                >
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate text-sm">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.loc}</div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-bold flex-shrink-0">{s.kind}</span>
                  <button
                    onClick={() => toggleSchool(s.id)}
                    className="p-2 rounded-lg text-primary hover:bg-primary/10 transition-all"
                    data-testid={`unfollow-${s.id}`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Following / suggested users */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" /> Community
            </h2>
            <span className="text-xs text-muted-foreground">{followedUsers.length} following</span>
          </div>

          <div className="space-y-2">
            {SUGGESTED_USERS.map((u, i) => {
              const following = isFollowingUser(u.id);
              return (
                <motion.div
                  key={u.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-border/60 bg-card"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black flex-shrink-0"
                    style={{ backgroundColor: u.avatarColor }}
                  >
                    {u.displayName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm truncate">{u.displayName}</div>
                    <div className="text-xs text-muted-foreground truncate">{u.bio}</div>
                  </div>
                  <div className="text-[10px] text-muted-foreground flex-shrink-0 hidden sm:block">{u.followers.toLocaleString()} followers</div>
                  <button
                    onClick={() => toggleUser(u.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex-shrink-0 ${following ? "bg-primary/10 text-primary" : "bg-primary text-primary-foreground hover-elevate"}`}
                    data-testid={`follow-user-${u.id}`}
                  >
                    {following ? "Following" : "Follow"}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper for type checking; uses User icon to avoid unused import warning
export const _u = User;
