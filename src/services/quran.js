const BASE_URL = "https://api.quran.com/api/v4";

export async function getAllSurah() {
  const response = await fetch(`${BASE_URL}/chapters`);

  const data = await response.json();

  return data.chapters;
}