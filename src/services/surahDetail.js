export async function getSurahDetail(id) {
  const response = await fetch(
    `https://api.quran.com/api/v4/verses/by_chapter/${id}?language=id&words=false&translations=33&audio=7&per_page=300`
  );

  const data = await response.json();

  return data;
}