import React, { useMemo, useState } from "react";
import creatorsData from "../data/creators";
import CreatorCard from "../components/CreatorCard";
import SearchFilter from "../components/SearchFilter";

function Home() {
  const [filters, setFilters] = useState({
    q: "",
    platform: "all",
    category: "all",
    minFollowers: null,
    maxFollowers: null
  });

  const categories = useMemo(() => {
    const set = new Set();
    creatorsData.forEach(c => set.add(c.category));
    return [...set];
  }, []);

  const filtered = useMemo(() => {
    return creatorsData.filter(c => {
      // query
      const q = (filters.q || "").toLowerCase().trim();
      if (q) {
        const hay = `${c.fullName} ${c.instaHandle} ${c.youtubeChannel} ${c.bio}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      // platform
      if (filters.platform && filters.platform !== "all") {
        if (!c.platforms.includes(filters.platform)) return false;
      }

      // category
      if (filters.category && filters.category !== "all") {
        if (c.category !== filters.category) return false;
      }

      // followers
      if (filters.minFollowers != null && c.followers < filters.minFollowers) return false;
      if (filters.maxFollowers != null && c.followers > filters.maxFollowers) return false;

      return true;
    });
  }, [filters]);

  return (
    <div>
      <h1 style={{ marginBottom: 6 }}>Discover creators</h1>
      <p style={{ marginTop: 0, color: "#6b7280" }}>Browse, search and filter creators to find the right match for your campaigns.</p>

      <SearchFilter onSearchChange={setFilters} categories={categories} />

      {filtered.length === 0 ? (
        <div className="center">No creators found. Try clearing filters.</div>
      ) : (
        <div className="grid" aria-live="polite">
          {filtered.map(c => <CreatorCard key={c.id} creator={c} />)}
        </div>
      )}
    </div>
  );
}

export default Home;

