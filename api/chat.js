export default async function handler(request, response) {
  // 1. Reject anything that isn't a POST request
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  // 2. Safely grab the key on the server side
  const API_KEY = process.env.GEMINI_API_KEY; 
  
  if (!API_KEY) {
    return response.status(500).json({ error: "Server misconfiguration: API key missing." });
  }

  // 3. Extract the history and rules passed from Chat.jsx
  const { contents, system_instruction } = request.body;

  try {
    // 4. Perform the actual heavy lifting handshake with Google securely
    const googleResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ system_instruction, contents }),
      }
    );

    const data = await googleResponse.json();
    
    // 5. Send Google's response back to your React app
    return response.status(googleResponse.status).json(data);

  } catch (error) {
    console.error("Backend Proxy Error:", error);
    return response.status(500).json({ error: "Internal Server Error" });
  }
}