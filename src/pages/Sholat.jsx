import { useEffect, useState } from "react";
import cities from "../services/lib/cities";

function Sholat() {
  const [city, setCity] =
    useState("Jakarta");

  const [jadwal, setJadwal] =
    useState(null);

  const [nextPrayer, setNextPrayer] =
    useState("");

  const [countdown, setCountdown] =
    useState("");

  // GET JADWAL
  async function getJadwal(kota) {
    try {
      const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${kota}&country=Indonesia&method=11`
      );

      const data = await response.json();

      setJadwal(data.data.timings);
    } catch (error) {
      console.log(error);
    }
  }

  // LOAD DATA
  useEffect(() => {
    Notification.requestPermission();

    getJadwal(city);
  }, [city]);

  // COUNTDOWN SHOLAT
  useEffect(() => {
    if (!jadwal) return;

    function updateCountdown() {
      const now = new Date();

      const prayers = [
        {
          name: "Subuh",
          time: jadwal.Fajr,
        },
        {
          name: "Dzuhur",
          time: jadwal.Dhuhr,
        },
        {
          name: "Ashar",
          time: jadwal.Asr,
        },
        {
          name: "Maghrib",
          time: jadwal.Maghrib,
        },
        {
          name: "Isya",
          time: jadwal.Isha,
        },
      ];

      for (let prayer of prayers) {
        const [hour, minute] =
          prayer.time.split(":");

        const prayerDate = new Date();

        prayerDate.setHours(hour);
        prayerDate.setMinutes(minute);
        prayerDate.setSeconds(0);

        if (prayerDate > now) {
          const diff =
            prayerDate - now;

          const hours = Math.floor(
            diff / (1000 * 60 * 60)
          );

          const minutes = Math.floor(
            (diff %
              (1000 * 60 * 60)) /
              (1000 * 60)
          );

          const seconds = Math.floor(
            (diff % (1000 * 60)) /
              1000
          );

          setNextPrayer(prayer.name);

          setCountdown(
            `${hours}j ${minutes}m ${seconds}d`
          );

          return;
        }
      }
    }

    updateCountdown();

    const interval = setInterval(
      updateCountdown,
      1000
    );

    return () =>
      clearInterval(interval);
  }, [jadwal]);

  // NOTIFIKASI ADZAN
  useEffect(() => {
    if (!jadwal) return;

    const interval = setInterval(() => {
      const now = new Date();

      const currentTime =
        now
          .getHours()
          .toString()
          .padStart(2, "0") +
        ":" +
        now
          .getMinutes()
          .toString()
          .padStart(2, "0");

      const prayers = [
        {
          name: "Subuh",
          time: jadwal.Fajr,
        },
        {
          name: "Dzuhur",
          time: jadwal.Dhuhr,
        },
        {
          name: "Ashar",
          time: jadwal.Asr,
        },
        {
          name: "Maghrib",
          time: jadwal.Maghrib,
        },
        {
          name: "Isya",
          time: jadwal.Isha,
        },
      ];

      prayers.forEach((prayer) => {
        if (
          currentTime === prayer.time
        ) {
          new Notification(
            `🔔 Waktu ${prayer.name}`,
            {
              body: `Sudah masuk waktu ${prayer.name}`,
            }
          );
        }
      });
    }, 1000);

    return () =>
      clearInterval(interval);
  }, [jadwal]);

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: 40,
      }}
    >
      {/* TITLE */}
      <h1
        style={{
          color: "white",
          fontSize: 72,
          marginBottom: 30,
        }}
      >
        Jadwal Sholat
      </h1>

      {/* NEXT PRAYER */}
      <div
        style={{
          background: "#1e293b",
          padding: 24,
          borderRadius: 20,
          marginBottom: 30,
          color: "white",
        }}
      >
        <h2>
          🔔 Sholat Berikutnya
        </h2>

        <p
          style={{
            fontSize: 28,
          }}
        >
          {nextPrayer}
        </p>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: 20,
          }}
        >
          {countdown}
        </p>
      </div>

      {/* SELECT */}
      <select
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
        style={{
          width: "100%",
          padding: 18,
          borderRadius: 16,
          border: "none",
          backgroundColor: "#1e293b",
          color: "white",
          fontSize: 18,
          marginBottom: 40,
        }}
      >
        {cities.map(
          (item, index) => (
            <option key={index}>
              {item}
            </option>
          )
        )}
      </select>

      {/* CARD */}
      {jadwal && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(250px, 1fr))",
            gap: 24,
          }}
        >
          {[
            {
              name: "Subuh",
              time: jadwal.Fajr,
            },
            {
              name: "Dzuhur",
              time: jadwal.Dhuhr,
            },
            {
              name: "Ashar",
              time: jadwal.Asr,
            },
            {
              name: "Maghrib",
              time: jadwal.Maghrib,
            },
            {
              name: "Isya",
              time: jadwal.Isha,
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor:
                  "#1e293b",
                borderRadius: 24,
                padding: 30,
                color: "white",
              }}
            >
              <h2>{item.name}</h2>

              <h1>{item.time}</h1>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sholat;