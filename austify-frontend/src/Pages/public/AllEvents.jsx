import { useMemo, useState } from "react";
import data from "../../data/events.json";
import EventCard from "../../components/EventCard";

const CATEGORIES = ["Sport", "Tech", "Cultural", "Academic", "Music", "Career"];

export default function AllEvents() {
  // UI state
  const [view, setView] = useState("grid"); // 'grid' | 'list'
  const [category, setCategory] = useState(""); // single-select chip
  const [location, setLocation] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortBy, setSortBy] = useState(""); // 'upcoming' | 'recent'

  // Local apply/reset (for feel like real form)
  const [applied, setApplied] = useState({
    category: "",
    location: "",
    keyword: "",
    sortBy: "",
  });

  // Apply filters handler
  const applyFilters = () => {
    setApplied({ category, location, keyword, sortBy });
  };

  // Reset filters handler
  const resetFilters = () => {
    setCategory("");
    setLocation("");
    setKeyword("");
    setSortBy("");
    setApplied({ category: "", location: "", keyword: "", sortBy: "" });
  };

  // Helper: try to extract a sortable date from strings like "October 26, 2024" or "Oct 26, 2024"
  const normalizeDate = (event) => {
    // Try event.isoDate if you add it later, else parse event.date
    const d = Date.parse(event.isoDate ?? event.date ?? "");
    return isNaN(d) ? 0 : d;
  };

  // Derived filtered list (memoized)
  const filtered = useMemo(() => {
    let list = [...data];

    // Category filter
    if (applied.category) {
      list = list.filter(
        (e) =>
          (e.category || "").toLowerCase() === applied.category.toLowerCase()
      );
    }

    // Location filter (substring match)
    if (applied.location) {
      const q = applied.location.toLowerCase();
      list = list.filter((e) => (e.location || "").toLowerCase().includes(q));
    }

    // Keyword filter (title + organizer)
    if (applied.keyword) {
      const q = applied.keyword.toLowerCase();
      list = list.filter(
        (e) =>
          (e.title || "").toLowerCase().includes(q) ||
          (e.organizer || "").toLowerCase().includes(q)
      );
    }

    // Sort
    if (applied.sortBy === "upcoming") {
      list.sort((a, b) => normalizeDate(a) - normalizeDate(b));
    } else if (applied.sortBy === "recent") {
      list.sort((a, b) => normalizeDate(b) - normalizeDate(a));
    }

    return list;
  }, [applied]);

  return (
    <section className="section">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div className="page-title">All Events</div>
          <div className="page-actions" style={{ gap: 8 }}>
            <button
              className={`btn${view === "grid" ? " btn-primary" : ""}`}
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
            >
              Grid View
            </button>
            <button
              className={`btn${view === "list" ? " btn-primary" : ""}`}
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
            >
              List View
            </button>
          </div>
        </div>

        {/* Category chips */}
        <div className="chips" style={{ marginBottom: 12 }}>
          {CATEGORIES.map((c) => {
            const active = category === c;
            // colourful chip classes from your theme
            const colorClass =
              c === "Tech"
                ? "teal"
                : c === "Sport"
                ? "emerald"
                : c === "Cultural"
                ? "lime"
                : c === "Academic"
                ? "amber"
                : c === "Music"
                ? "pink"
                : "purple";
            return (
              <button
                key={c}
                type="button"
                className={`chip ${colorClass}`}
                style={{
                  border: active ? "2px solid #0b7a5b" : "1px solid transparent",
                  opacity: active ? 1 : 0.9,
                  cursor: "pointer",
                }}
                onClick={() => setCategory(active ? "" : c)}
                aria-pressed={active}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Filters row (location, keyword, sort, apply/reset) */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "1fr 1fr 1fr auto",
            gap: "12px",
            margin: "12px 0 18px",
          }}
        >
          <input
            className="input"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <input
            className="input"
            placeholder="Search by keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <select
            className="input"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort by</option>
            <option value="upcoming">Upcoming First</option>
            <option value="recent">Recently Added</option>
          </select>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary" onClick={applyFilters}>
              Apply Filters
            </button>
            <button className="btn" onClick={resetFilters}>
              Reset
            </button>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="card" style={{ marginTop: 8 }}>
            <p className="meta">No events match your filters.</p>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-4">
            {filtered.map((e) => (
              <EventCard
                key={e.id}
                id={e.id}
                title={e.title}
                date={e.date}
                time={e.time}
                organizer={e.organizer}
                poster={e.poster}
              />
            ))}
          </div>
        ) : (
          <ul className="list" style={{ display: "grid", gap: 12 }}>
            {filtered.map((e) => (
              <li key={e.id} className="card list-item">
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "100px 1fr auto",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  {e.poster ? (
                    <img
                      src={e.poster}
                      alt={e.title}
                      style={{
                        width: 100,
                        height: 70,
                        objectFit: "cover",
                        borderRadius: 8,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 100,
                        height: 70,
                        borderRadius: 8,
                        background: "#0f1823",
                        border: "1px solid #1a2a3e",
                      }}
                    />
                  )}

                  <div>
                    <h3 style={{ marginBottom: 4 }}>{e.title}</h3>
                    <div className="meta">
                      {e.date} · {e.time}
                      {e.location ? ` · ${e.location}` : ""}
                      {e.organizer ? ` · ${e.organizer}` : ""}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <a href={`/events/${e.id}`} className="btn btn-primary">
                      View
                    </a>
                    <button className="btn">Register</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Pagination (UI only) */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 24 }}>
          <button className="btn">Load More</button>
        </div>
      </div>
    </section>
  );
}
