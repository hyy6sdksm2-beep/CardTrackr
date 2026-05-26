import { useState, useMemo } from "react";

const DATA = [
  { name: "Charizard", set: "Base Set", price: 120 },
  { name: "Pikachu", set: "Jungle", price: 45 },
  { name: "Mewtwo", set: "Fossil", price: 88 },
  { name: "Gengar", set: "Fossil", price: 75 },
  { name: "Luffy", set: "OP01", price: 60 },
  { name: "Zoro", set: "OP01", price: 52 },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return DATA
      .filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => b.price - a.price);
  }, [search]);

  const avg = useMemo(() => {
    if (!filtered.length) return 0;
    return (filtered.reduce((a, b) => a + b.price, 0) / filtered.length).toFixed(2);
  }, [filtered]);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🎴 TCG Market Tracker</h1>

      <input
        placeholder="Search cards..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 10, width: "100%", marginBottom: 20 }}
      />

      <p>Average price: €{avg}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10 }}>
        {filtered.map((c, i) => (
          <div key={i} style={{ border: "1px solid #ddd", padding: 10 }}>
            <h3>{c.name}</h3>
            <p>{c.set}</p>
            <strong>€{c.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
