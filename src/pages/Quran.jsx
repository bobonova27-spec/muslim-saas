import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllSurah } from "../services/quran";

function Quran() {
  const [surahs, setSurahs] = useState([]);
  const [search, setSearch] = useState("");

  const [lastRead, setLastRead] = useState(null);

  useEffect(() => {
    async function loadData() {
      const data = await getAllSurah();
      setSurahs(data);
    }

    loadData();

    // GET LAST READ
    const saved = localStorage.getItem("lastRead");

    if (saved) {
      setLastRead(JSON.parse(saved));
    }
  }, []);

  const filteredSurahs = surahs.filter((item) =>
    item.name_simple.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        padding: 40,
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      {/* LAST READ */}

      {lastRead && (
        <div
          style={{
            background: "#1e293b",
            padding: 25,
            borderRadius: 24,
            marginBottom: 40,
            color: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          <h2
            style={{
              marginTop: 0,
            }}
          >
            📖 Last Read
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              marginBottom: 20,
            }}
          >
            Surah {lastRead.surah} — Ayat {lastRead.ayat}
          </p>

          <Link
            to={`/surah/${lastRead.surah}`}
            style={{
              background: "#0f172a",
              color: "white",
              padding: "12px 20px",
              borderRadius: 12,
              textDecoration: "none",
            }}
          >
            Continue Reading
          </Link>
        </div>
      )}

      {/* TITLE */}

      <h1
        style={{
          color: "white",
          marginBottom: 20,
          fontSize: 56,
          fontWeight: "bold",
        }}
      >
        Daftar Surah
      </h1>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Cari surah..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: 18,
          borderRadius: 16,
          border: "none",
          marginBottom: 40,
          fontSize: 18,
          outline: "none",
          background: "#1e293b",
          color: "white",
        }}
      />

      {/* GRID */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {filteredSurahs.length === 0 ? (
          <div
            style={{
              color: "white",
              fontSize: 24,
              textAlign: "center",
              marginTop: 100,
              opacity: 0.7,
              width: "100%",
            }}
          >
            Surah tidak ditemukan 😢
          </div>
        ) : (
          filteredSurahs.map((item) => (
            <Link
              key={item.id}
              to={`/surah/${item.id}`}
              style={{
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  backgroundColor: "#1e293b",
                  padding: 24,
                  borderRadius: 24,
                  color: "white",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  minHeight: 140,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h2
                    style={{
                      margin: 0,
                      marginBottom: 10,
                      fontSize: 32,
                    }}
                  >
                    {item.id}. {item.name_simple}
                  </h2>

                  <p
                    style={{
                      margin: 0,
                      color: "#94a3b8",
                      fontSize: 18,
                    }}
                  >
                    {item.translated_name.name}
                  </p>
                </div>

                <div
                  style={{
                    textAlign: "right",
                    fontSize: 36,
                    color: "#cbd5e1",
                    fontFamily: "'Amiri', serif",
                  }}
                >
                  {item.name_arabic}
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default Quran;