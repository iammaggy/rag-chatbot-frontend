import React, {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent
} from "react";
import "./Chatbot.css";
import { askChatbot } from "../../services/chatbot-service"

/**
 * Chat message structure
 */
type Message = {
  sender: "user" | "bot";
  text: string;
};

const INITIAL_BOT_MESSAGE =
  "Hello! 👋 I’m your assistant. How can I help you today?";

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: INITIAL_BOT_MESSAGE }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  /**
   * Auto-scroll chat to bottom on new messages
   */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /**
   * Append message to chat
   */
  const appendMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  /**
   * Handle send message action
   */
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const question = input.trim();
    setInput("");
    setLoading(true);

    // Add user message
    appendMessage({ sender: "user", text: question });

    try {
      const answer = await askChatbot(question);

      appendMessage({
        sender: "bot",
        text: answer
      });
    } catch (error) {
      appendMessage({
        sender: "bot",
        text: "❌ Sorry, something went wrong. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Send message on Enter key
   */
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">🤖 My AI Buddy</div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Loader */}
      {loading && (
        <div className="chat-loader-overlay">
          <div className="chat-loader" />
          <p>🤖 Bot is thinking...</p>
        </div>
      )}

      {/* Input */}
      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder={loading ? "Thinking..." : "Type a message..."}
        />
        <button onClick={sendMessage} disabled={loading}>
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
