import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import Quran from "./pages/Quran";
import SurahDetail from "./pages/SurahDetail";
import Sholat from "./pages/Sholat";
import Bookmark from "./pages/Bookmark";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: "#020617",
          minHeight: "100vh",
        }}
      >
        {/* NAVBAR */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 40px",
            backgroundColor: "#0f172a",
            borderBottom: "1px solid #1e293b",
          }}
        >
          {/* LOGO */}
          <h2
            style={{
              color: "white",
              margin: 0,
            }}
          >
            Muslim SaaS
          </h2>

          {/* MENU */}
          <div
            style={{
              display: "flex",
              gap: 20,
            }}
          >
            <Link
              to="/"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Home
            </Link>

            <Link
              to="/quran"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Quran
            </Link>

            <Link
              to="/sholat"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Sholat
            </Link>

            <Link
              to="/bookmark"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Bookmark
            </Link>
          </div>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quran" element={<Quran />} />
          <Route
            path="/surah/:id"
            element={<SurahDetail />}
          />
          <Route
            path="/sholat"
            element={<Sholat />}
          />
          <Route
            path="/bookmark"
            element={<Bookmark />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;