function Home() {
  const lastRead = JSON.parse(
  localStorage.getItem("lastRead")
);{lastRead && (
  <div
    style={{
      background: "#1e293b",
      padding: 30,
      borderRadius: 24,
      marginTop: 30,
    }}
  >
    <h2
      style={{
        color: "white",
        marginBottom: 10,
      }}
    >
      Continue Reading
    </h2>

    <p
      style={{
        color: "#cbd5e1",
        marginBottom: 20,
      }}
    >
      Surah {lastRead.surah} • Ayat{" "}
      {lastRead.ayat}
    </p>

    <a
      href={`/surah/${lastRead.surah}`}
      style={{
        background: "#2563eb",
        color: "white",
        padding: "12px 20px",
        borderRadius: 12,
        textDecoration: "none",
      }}
    >
      Continue
    </a>
  </div>
)}
  return (
    <div style={{ padding: 20 }}>
      <h1>Muslim SaaS App 🚀</h1>
    </div>
  );
}

export default Home;