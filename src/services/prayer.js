export async function getPrayerTimes(city = "Jakarta") {
  const response = await fetch(
    `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Indonesia&method=11`
  );

  const data = await response.json();

  return data.data.timings;
}