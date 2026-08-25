import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Bot,
  MessageCircle,
  Send,
  UserRound,
} from "lucide-react";

import {
  getConversations,
  sendMessage,
} from "../api";


function Chat({
  profile,
}) {
  const [messages, setMessages] =
    useState([]);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const bottomRef =
    useRef(null);


  useEffect(() => {
    async function loadHistory() {
      if (!profile?.user_id) {
        return;
      }

      try {
        const history =
          await getConversations(
            profile.user_id
          );

        const converted = [];

        history.forEach(
          (item) => {
            converted.push({
              id:
                `user-${item.id}`,

              role:
                "user",

              text:
                item.message,
            });

            converted.push({
              id:
                `assistant-${item.id}`,

              role:
                "assistant",

              text:
                item.response,

              intent:
                item.intent,
            });
          }
        );

        setMessages(
          converted
        );

      } catch (err) {

        console.error(
          "History load error:",
          err
        );

        setError(
          err.message ||
          "Unable to load previous conversations."
        );
      }
    }

    loadHistory();
  }, [profile?.user_id]);


  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior:
        "smooth",
    });
  }, [messages]);


  async function handleSubmit(
    event
  ) {
    event.preventDefault();

    const trimmed =
      input.trim();

    if (!trimmed) {
      return;
    }

    if (!profile?.user_id) {
      setError(
        "Please save your profile before using the assistant."
      );

      return;
    }

    const temporaryUserMessage = {
      id:
        `temp-${Date.now()}`,

      role:
        "user",

      text:
        trimmed,
    };

    setMessages(
      (previous) => [
        ...previous,
        temporaryUserMessage,
      ]
    );

    setInput("");
    setLoading(true);
    setError("");

    try {
      const result =
        await sendMessage(
          trimmed,
          profile.user_id
        );

      const assistantMessage = {
        id:
          `assistant-${Date.now()}`,

        role:
          "assistant",

        text:
          result.response,

        intent:
          result.intent,

        confidence:
          result.confidence,
      };

      setMessages(
        (previous) => [
          ...previous,
          assistantMessage,
        ]
      );

    } catch (err) {

      console.error(
        "Chat error:",
        err
      );

      setError(
        err.message ||
        "Unable to send message."
      );

    } finally {

      setLoading(false);

    }
  }


  return (
    <div className="chat-page">

      <section className="dashboard-header">

        <div>

          <span className="eyebrow">
            CONVERSATIONAL NUTRITION
          </span>

          <h2>
            Nutrition Assistant
          </h2>

          <p>
            Ask about calories, BMI,
            healthy eating, meal plans,
            snacks, diets and workout
            nutrition.
          </p>

        </div>

      </section>


      {!profile?.user_id && (

        <div className="profile-message error">
          Save your profile before
          starting a conversation.
        </div>

      )}


      {error && (

        <div className="profile-message error">
          {error}
        </div>

      )}


      <section className="chat-card">

        <div className="chat-messages">

          {messages.length === 0 && (

            <div className="chat-empty">

              <div className="assistant-icon">
                <MessageCircle
                  size={28}
                />
              </div>

              <h3>
                Start a conversation
              </h3>

              <p>
                Try asking:
                "How many calories do I need?"
                or "Give me a healthy meal plan."
              </p>

            </div>

          )}


          {messages.map(
            (message) => (

              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "chat-row user"
                    : "chat-row assistant"
                }
              >

                <div className="chat-avatar">

                  {message.role === "user"
                    ? (
                      <UserRound
                        size={18}
                      />
                    )
                    : (
                      <Bot
                        size={18}
                      />
                    )}

                </div>


                <div className="chat-bubble">

                  <p>
                    {message.text}
                  </p>


                  {message.intent && (

                    <small>
                      Intent:{" "}
                      {formatText(
                        message.intent
                      )}
                    </small>

                  )}

                </div>

              </div>

            )
          )}


          {loading && (

            <div className="chat-row assistant">

              <div className="chat-avatar">
                <Bot size={18} />
              </div>

              <div className="chat-bubble">
                <p>
                  Thinking...
                </p>
              </div>

            </div>

          )}


          <div
            ref={bottomRef}
          />

        </div>


        <form
          className="chat-input-area"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            value={input}
            onChange={
              (event) =>
                setInput(
                  event.target.value
                )
            }
            placeholder="Ask a nutrition question..."
            disabled={
              loading ||
              !profile?.user_id
            }
          />

          <button
            type="submit"
            className="primary-button"
            disabled={
              loading ||
              !profile?.user_id ||
              !input.trim()
            }
          >
            <Send size={18} />
            Send
          </button>

        </form>

      </section>

    </div>
  );
}


function formatText(
  value
) {
  if (!value) {
    return "";
  }

  return value
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase()
    );
}


export default Chat;