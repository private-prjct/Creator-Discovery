import React, { useState } from "react";

/*
  Props:
    onSearchChange({ q, platform, category, minFollowers, maxFollowers })
    categories: array
*/
function SearchFilter({ onSearchChange, categories = [] }) {
  const [q, setQ] = useState("");
  const [platform, setPlatform] = useState("all");
  const [category, setCategory] = useState("all");
  const [minFollowers, setMinFollowers] = useState("");
  const [maxFollowers, setMaxFollowers] = useState("");

  const emit = () => {
    onSearchChange({
      q,
      platform,
      category,
      minFollowers: minFollowers ? Number(minFollowers) : null,
      maxFollowers: maxFollowers ? Number(maxFollowers) : null
    });
  };

  // emit whenever inputs change
  React.useEffect(() => {
    emit();
    // eslint-disable-next-line
  }, [q, platform, category, minFollowers, maxFollowers]);

  return (
    <div className="filter-bar">
      <div className="search-input" title="Search by name, handle, or channel">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M21 21l-4.35-4.35" stroke="#6b7280" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="11" cy="11" r="6" stroke="#6b7280" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search creators, handles or channels..."
        />
      </div>

      <select className="select" value={platform} onChange={e => setPlatform(e.target.value)}>
        <option value="all">All platforms</option>
        <option value="instagram">Instagram</option>
        <option value="youtube">YouTube</option>
        <option value="x">X / Twitter</option>
      </select>

      <select className="select" value={category} onChange={e => setCategory(e.target.value)}>
        <option value="all">All categories</option>
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>

      <div className="range-wrapper">
        <input
          className="range-input"
          type="number"
          min="0"
          placeholder="Min followers"
          value={minFollowers}
          onChange={e => setMinFollowers(e.target.value)}
          style={{ width: "120px" }}
        />
        <input
          className="range-input"
          type="number"
          min="0"
          placeholder="Max followers"
          value={maxFollowers}
          onChange={e => setMaxFollowers(e.target.value)}
          style={{ width: "120px" }}
        />
      </div>
    </div>
  );
}

export default SearchFilter;
