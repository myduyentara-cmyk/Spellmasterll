/**
 * Frontend service to interact with the Gemini API.
 * This now calls our Vercel Serverless Function instead of the Google Gemini API directly.
 */

export async function generateGeminiContent(prompt: string): Promise<string> {
  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to fetch from API");
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error calling Gemini service:", error);
    throw error;
  }
}
