import { useState } from "react";
import "./chatBox.css";
import studySpots from "../data/studySpots";
import { getCrowdLevel, getRecentCheckIns } from "../utils/crowdUtils";

function getEnrichedSpotsData() {
  return studySpots.map(spot => ({
    name: spot.name,
    description: spot.description,
    tags: spot.tags,
    crowdLevel: getCrowdLevel(spot.name) || "No data",
    checkInCount: getRecentCheckIns(spot.name).length,
  }));
}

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

    const spotsData = getEnrichedSpotsData();

    try {
      const res = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, spots_data: spotsData }),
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
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=robot_2" />
      {visible && (
        <div className="floating-chat-container">
          <ChatBox backendUrl={backendUrl} />
          <button
            className="toggle-btn"
            onClick={() => setVisible(!visible)}
            style={{boxShadow:'0 0 10px rgba(0, 0, 0, 0.5)'}}
          >
            <span class="material-symbols-outlined">
            robot_2
            </span>
          </button>
        </div>
      )}

      {!visible && (
        <button
          className="toggle-btn show-btn"
          onClick={() => setVisible(true)}
          style={{boxShadow:'0 0 10px rgba(0, 0, 0, 0.5)'}}
        >
            <span class="material-symbols-outlined" >
            robot_2
            </span>
        </button>
      )}
    </>
  );
}