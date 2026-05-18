import { useEffect, useState } from "react";

function Bookmark() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const savedBookmarks =
      JSON.parse(
        localStorage.getItem("bookmarks")
      ) || [];

    setBookmarks(savedBookmarks);
  }, []);

  return (
    <div
      style={{
        padding: 40,
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: 60,
          marginBottom: 40,
        }}
      >
        ⭐ Bookmark
      </h1>

      {bookmarks.length === 0 && (
        <p>Belum ada bookmark</p>
      )}

      <div
        style={{
          display: "grid",
          gap: 20,
        }}
      >
        {bookmarks.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: 30,
              borderRadius: 20,
            }}
          >
            <h2>{item.surah}</h2>

            <p
              style={{
                fontSize: 32,
                textAlign: "right",
                lineHeight: 2,
              }}
            >
              {item.arab}
            </p>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: 20,
              }}
            >
              {item.translation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookmark;