import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export async function getTafsirAI(ayat) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
Jelaskan tafsir ayat Quran berikut dengan bahasa Indonesia yang mudah dipahami dan singkat.

Ayat:
${ayat}
`;

    const result = await model.generateContent(
      prompt
    );

    return result.response.text();
  } catch (error) {
    

    return "Tafsir AI gagal dimuat";
  }
}