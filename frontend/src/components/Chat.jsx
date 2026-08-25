import { useState } from "react";
import {
  Send,
  Bot,
  User,
} from "lucide-react";

import { sendMessage } from "../api";

function Chat({ userId }) {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text:
        "Hi! I'm your nutrition assistant. Ask me about meals, calories, BMI, diets, snacks, or workout nutrition.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!message.trim() || loading) {
      return;
    }

    const currentMessage = message.trim();

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: currentMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const result = await sendMessage(
        currentMessage,
        userId
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: result.response,
          intent: result.intent,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text:
            "I'm having trouble connecting to the nutrition service right now.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page chat-page">

      <div className="page-header">
        <div>
          <p className="eyebrow">
            NUTRITION ASSISTANT
          </p>

          <h2>How can I help you?</h2>

          <p className="subtitle">
            Ask questions naturally. The assistant
            identifies your request and provides
            structured nutrition guidance.
          </p>
        </div>
      </div>

      <div className="chat-container">

        <div className="chat-messages">

          {messages.map((item, index) => (
            <div
              key={index}
              className={
                item.role === "user"
                  ? "message user-message"
                  : "message assistant-message"
              }
            >

              <div className="message-avatar">
                {item.role === "user" ? (
                  <User size={18} />
                ) : (
                  <Bot size={18} />
                )}
              </div>

              <div className="message-content">
                <span>
                  {item.role === "user"
                    ? "You"
                    : "NutriCare Assistant"}
                </span>

                <p>{item.text}</p>

                {item.intent && (
                  <small>
                    Intent: {item.intent}
                  </small>
                )}
              </div>

            </div>
          ))}

          {loading && (
            <div className="message assistant-message">
              <div className="message-avatar">
                <Bot size={18} />
              </div>

              <div className="message-content">
                <span>NutriCare Assistant</span>
                <p>Thinking...</p>
              </div>
            </div>
          )}

        </div>

        <form
          className="chat-input"
          onSubmit={handleSubmit}
        >
          <input
            value={message}
            onChange={(event) =>
              setMessage(event.target.value)
            }
            placeholder="Ask about nutrition, meals, calories..."
          />

          <button
            type="submit"
            disabled={loading}
          >
            <Send size={19} />
          </button>
        </form>

      </div>
    </div>
  );
}

export default Chat;