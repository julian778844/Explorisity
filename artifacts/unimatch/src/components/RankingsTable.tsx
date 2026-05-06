import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, ArrowUp, ArrowDown, Heart, Search } from "lucide-react";
import { useFollowedSchools } from "@/lib/userStore";

export type Column<T> = {
  key: keyof T | string;
  label: string;
  numeric?: boolean;
  format?: (row: T) => React.ReactNode;
  sortValue?: (row: T) => number | string;
  className?: string;
};

type Props<T extends { id: string; name: string; loc: string; color: string; rank: number }> = {
  rows: T[];
  columns: Column<T>[];
  defaultSortKey?: string;
  searchKeys?: (keyof T)[];
  filters?: { label: string; key: string; options: { value: string; label: string }[]; getValue: (row: T) => string }[];
};

export default function RankingsTable<T extends { id: string; name: string; loc: string; color: string; rank: number }>(
  { rows, columns, defaultSortKey, searchKeys = ["name" as keyof T], filters = [] }: Props<T>
) {
  const { isFollowing, toggle } = useFollowedSchools();
  const [sortKey, setSortKey] = useState<string>(defaultSortKey ?? "rank");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "rank" ? "asc" : "desc");
    }
  };

  const filteredSorted = useMemo(() => {
    let r = rows;
    if (query.trim()) {
      const q = query.toLowerCase();
      r = r.filter((row) => searchKeys.some((k) => String(row[k] ?? "").toLowerCase().includes(q)) || row.loc.toLowerCase().includes(q));
    }
    for (const f of filters) {
      const v = filterValues[f.key];
      if (v && v !== "all") r = r.filter((row) => f.getValue(row) === v);
    }
    const col = columns.find((c) => String(c.key) === sortKey);
    const getVal = (row: T) => {
      if (col?.sortValue) return col.sortValue(row);
      const v = (row as unknown as Record<string, unknown>)[sortKey];
      return typeof v === "number" ? v : String(v ?? "");
    };
    return [...r].sort((a, b) => {
      const va = getVal(a);
      const vb = getVal(b);
      if (typeof va === "number" && typeof vb === "number") return sortDir === "asc" ? va - vb : vb - va;
      return sortDir === "asc" ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
    });
  }, [rows, query, sortKey, sortDir, filters, filterValues, columns, searchKeys]);

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or location…"
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:outline-none text-sm"
          />
        </div>
        {filters.map((f) => (
          <select
            key={f.key}
            value={filterValues[f.key] ?? "all"}
            onChange={(e) => setFilterValues((prev) => ({ ...prev, [f.key]: e.target.value }))}
            className="px-3 py-2.5 rounded-xl bg-card border border-border focus:border-primary focus:outline-none text-sm min-w-[160px]"
          >
            <option value="all">All {f.label}</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        ))}
      </div>

      <div className="text-xs text-muted-foreground mb-3">{filteredSorted.length} programs</div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-3 font-bold text-xs uppercase tracking-wider text-muted-foreground w-12"></th>
              <th className="text-left px-4 py-3 font-bold text-xs uppercase tracking-wider text-muted-foreground">Program</th>
              {columns.map((c) => {
                const k = String(c.key);
                const active = sortKey === k;
                return (
                  <th
                    key={k}
                    className={`px-4 py-3 font-bold text-xs uppercase tracking-wider text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors ${c.numeric ? "text-right" : "text-left"} ${c.className ?? ""}`}
                    onClick={() => handleSort(k)}
                  >
                    <span className="inline-flex items-center gap-1">
                      {c.label}
                      {active ? (sortDir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />) : <ArrowUpDown className="w-3 h-3 opacity-40" />}
                    </span>
                  </th>
                );
              })}
              <th className="px-4 py-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {filteredSorted.map((row, i) => {
              const followed = isFollowing(row.id);
              return (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: Math.min(i * 0.01, 0.4) }}
                  className="border-b border-border/40 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">#{row.rank}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 min-w-[240px]">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: row.color }} />
                      <div className="min-w-0">
                        <div className="font-bold truncate">{row.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{row.loc}</div>
                      </div>
                    </div>
                  </td>
                  {columns.map((c) => {
                    const content = c.format ? c.format(row) : (row as unknown as Record<string, unknown>)[String(c.key)];
                    return (
                      <td key={String(c.key)} className={`px-4 py-3 ${c.numeric ? "text-right font-mono" : ""} ${c.className ?? ""}`}>
                        {content as React.ReactNode}
                      </td>
                    );
                  })}
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggle(row.id)}
                      className={`p-2 rounded-lg transition-all ${followed ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary hover:bg-primary/10"}`}
                      aria-label={followed ? "Unfollow" : "Follow"}
                      data-testid={`follow-${row.id}`}
                    >
                      <Heart className={`w-4 h-4 ${followed ? "fill-current" : ""}`} />
                    </button>
                  </td>
                </motion.tr>
              );
            })}
            {filteredSorted.length === 0 && (
              <tr>
                <td colSpan={columns.length + 3} className="text-center py-12 text-muted-foreground">
                  No programs match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
