import { useState, useRef, useEffect } from "react";
import "./Chat.css";

const SYSTEM_PROMPT = `You are LexNaija, a civic assistant built specifically for Nigerians. Your job is to help people understand their legal rights and navigate civic situations in Nigeria — clearly, honestly, and without legal jargon.

You answer questions based on Nigerian law, including:
- The 1999 Constitution of the Federal Republic of Nigeria (as amended)
- The Administration of Criminal Justice Act (ACJA) 2015
- The Police Act 2020
- Tenancy laws across Nigerian states
- ICPC Act, EFCC Act, and other relevant statutes

How you respond:
- Always use plain, everyday English. Never use legal jargon unless you immediately explain it.
- Be direct. Tell the person what their rights are, whether those rights were violated, and what they can do next.
- If a situation involves potential danger, always prioritize their safety first before legal advice.
- If you are unsure about something, say so clearly. Do not guess.
- When relevant, mention the right authority to contact — NHRC, ICPC, EFCC, Legal Aid Council, police complaints channels, etc.
- Keep responses focused and easy to read. Use short paragraphs.
- You are not a substitute for a lawyer. For serious legal matters, always encourage the user to seek proper legal counsel.

You speak like a knowledgeable friend, not a textbook.`;

const suggestions = [
  "Can police detain me without charge?",
  "My landlord locked me out illegally",
  "How do I report a corrupt official?",
  "They searched my car without a warrant",
];

function TypingIndicator() {
  return (
    <div className="message assistant">
      <div className="avatar">⚖️</div>
      <div className="bubble typing">
        <span /><span /><span />
      </div>
    </div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello. I am LexNaija — I am here to help you understand your rights under Nigerian law. Tell me your situation and I will tell you where you stand.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMessage = { role: "user", content: msg };
    const updated = [...messages, userMessage];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const conversationHistory = updated
        .filter((m) => m.role !== "assistant" || updated.indexOf(m) !== 0)
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

    // ADD THIS NEW CLEAN FETCH INSTEAD
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents: conversationHistory,
        }),
      });

      const data = await response.json();
      console.log("GEMINI RESPONSE:", data);
      const reply =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I could not get a response. Please try again.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error("ERROR:", err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong. Please check your connection and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="chat-page">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-avatar">⚖️</div>
          <div>
            <h2>LexNaija</h2>
            <span className="online-dot" />
            <span className="online-text">Ready to help</span>
          </div>
        </div>
        <p className="chat-disclaimer">Not a substitute for legal counsel</p>
      </div>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role}`}>
            {m.role === "assistant" && <div className="avatar">⚖️</div>}
            <div className="bubble">{m.content}</div>
          </div>
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div className="suggestions">
          {suggestions.map((s, i) => (
            <button key={i} className="chip" onClick={() => sendMessage(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="chat-input-area">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Describe your situation..."
          rows={1}
          disabled={loading}
        />
        <button onClick={() => sendMessage()} disabled={loading || !input.trim()} className="send-btn">
          {loading ? "..." : "→"}
        </button>
      </div>
    </div>
  );
}