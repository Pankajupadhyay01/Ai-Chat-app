const API_KEY = import.meta.env.VITE_API_KEY;
const API_URL = import.meta.env.VITE_API_URL;

export const sendMessageToAI = async (text) => {
  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json" 
      },
      body: JSON.stringify({
        contents: [{ 
          role: "user", 
          parts: [{ text }] 
        }],
      }),
    });

    const data = await response.json();
    
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";
  } catch (error) {
    console.error("API Error:", error);
    return "Error contacting AI.";
  }
};