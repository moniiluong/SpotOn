import { useState } from "react";
import "./chatBox.css";


function ChatBox({ backendUrl = "http://localhost:8000/chat" }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: "Error: could not reach server." }]);
    }

    setLoading(false);
  };

  return (
    <div className="chat-widget">
      <div className="chat-header">AI Assistant</div>

      <div className="chat-body">
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>
            {m.content}
          </div>
        ))}

        {loading && (
          <div className="bubble assistant loading">
            <span></span><span></span><span></span>
          </div>
        )}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}



export default function ChatWidget({ backendUrl }) {
  const [visible, setVisible] = useState(true);

  return (
    <>
      {visible && (
        <div className="floating-chat-container">
          <ChatBox backendUrl={backendUrl} />
          <button
            className="toggle-btn"
            onClick={() => setVisible(!visible)}
          >
            Hide Chat
          </button>
        </div>
      )}

      {!visible && (
        <button
          className="toggle-btn show-btn"
          onClick={() => setVisible(true)}
        >
          Show Chat
        </button>
      )}
    </>
  );
}