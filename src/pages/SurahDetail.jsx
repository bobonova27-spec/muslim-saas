import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import VerseCard from "../components/VerseCard";
let currentAudio = null;

function SurahDetail() {
  const { id } = useParams();

  const [surah, setSurah] = useState(null);
  const [verses, setVerses] = useState([]);

  useEffect(() => {
    async function fetchSurah() {
      try {
        const response = await axios.get(
  `https://api.quran.com/api/v4/verses/by_chapter/${id}?words=true&word_fields=text_uthmani&translations=33&per_page=300`
);

        setVerses(response.data.verses);

        setSurah({
          name: `Surah ${id}`,
        });
      } catch (error) {
        console.log(error);
      }
    }

    fetchSurah();
  }, [id]);

  return (
    <div
      style={{
        backgroundColor: "#020617",
        minHeight: "100vh",
        padding: 30,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "#1e293b",
          borderRadius: 30,
          padding: 50,
          marginBottom: 40,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: 80,
            margin: 0,
          }}
        >
          {surah?.name}
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: 28,
          }}
        >
          Beautiful Quran Reader
        </p>

        <button
  onClick={() => {
    if (window.currentAudio) {
      window.currentAudio.pause();
      window.currentAudio = null;
      return;
    }

    const surahId = id.padStart(3, "0");

    window.currentAudio = new Audio(
      `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${surahId}.mp3`
    );

    window.currentAudio.play();

    window.currentAudio.onended = () => {
      window.currentAudio = null;
    };
  }}
  style={{
    background: "#0f172a",
    color: "white",
    border: "none",
    padding: "18px 30px",
    borderRadius: 18,
    cursor: "pointer",
    fontSize: 18,
    fontWeight: "bold",
  }}
>
  {window.currentAudio ? "⏸ Stop Murottal" : "▶ Play Murottal"}
</button>
      </div>

      {/* VERSES */}
      {verses.map((verse, index) => (
        <VerseCard
          key={index}
          verse={verse}
        />
      ))}
    </div>
  );
}

export default SurahDetail;