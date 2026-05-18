function VerseCard({ verse }) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: 30,
        padding: 40,
        marginBottom: 30,
      }}
    >
      {/* NOMOR AYAT */}
      <div
        style={{
          width: 55,
          height: 55,
          borderRadius: "50%",
          background: "#0f172a",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 30,
          fontWeight: "bold",
        }}
      >
        {verse.verse_key}
      </div>

      {/* ARAB */}
      <h1
        style={{
          color: "white",
          fontSize: 42,
          lineHeight: 2.2,
          textAlign: "right",
          direction: "rtl",
          marginBottom: 30,
        }}
      >
        {verse.words?.map((word) => word.text_uthmani).join(" ")}
      </h1>

      {/* TERJEMAHAN */}
      <p
        style={{
          color: "#cbd5e1",
          fontSize: 20,
          lineHeight: 1.8,
          marginBottom: 30,
        }}
      >
        {verse.translations?.[0]?.text}
      </p>

      {/* BUTTON */}
      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        {/* AUDIO */}
        <button
          onClick={() => {
            const surah = verse.verse_key
              .split(":")[0]
              .padStart(3, "0");

            const ayat = verse.verse_key
              .split(":")[1]
              .padStart(3, "0");
              if (window.currentAudio) {
  window.currentAudio.pause();
}

            window.currentAudio = new Audio(
              `https://everyayah.com/data/Alafasy_128kbps/${surah}${ayat}.mp3`
            );

            window.currentAudio.play();
          }}
          style={{
            background: "#0f172a",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: 14,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔊 Audio
        </button>

        {/* LAST READ */}
        <button
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: 14,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          📖 Last Read
        </button>

        {/* BOOKMARK */}
        <button
          style={{
            background: "#f59e0b",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: 14,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ⭐ Bookmark
        </button>

        {/* TAFSIR */}
        <button
          style={{
            background: "#7c3aed",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: 14,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          ✨ Tafsir AI
        </button>
      </div>
    </div>
  );
}

export default VerseCard;