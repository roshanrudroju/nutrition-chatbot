import {
  useEffect,
  useState,
} from "react";

import {
  Bot,
  Clock3,
  MessageCircle,
  Trash2,
  UserRound,
} from "lucide-react";

import {
  clearConversations,
  getConversations,
} from "../api";


function History({
  profile,
}) {
  const [history, setHistory] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [clearing, setClearing] =
    useState(false);

  const [error, setError] =
    useState("");


  async function loadHistory() {
    if (!profile?.user_id) {
      setHistory([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result =
        await getConversations(
          profile.user_id
        );

      setHistory(
        result
      );

    } catch (err) {

      console.error(
        "History error:",
        err
      );

      setError(
        err.message ||
        "Unable to load conversation history."
      );

    } finally {

      setLoading(false);

    }
  }


  useEffect(() => {
    loadHistory();
  }, [profile?.user_id]);


  async function handleClear() {
    if (!profile?.user_id) {
      return;
    }

    const confirmed =
      window.confirm(
        "Clear all conversation history?"
      );

    if (!confirmed) {
      return;
    }

    setClearing(true);
    setError("");

    try {
      await clearConversations(
        profile.user_id
      );

      setHistory([]);

    } catch (err) {

      console.error(
        "Clear history error:",
        err
      );

      setError(
        err.message ||
        "Unable to clear history."
      );

    } finally {

      setClearing(false);

    }
  }


  return (
    <div className="history-page">

      <section className="dashboard-header">

        <div>

          <span className="eyebrow">
            SAVED CONVERSATIONS
          </span>

          <h2>
            Conversation History
          </h2>

          <p>
            Review your previous
            questions and assistant
            responses.
          </p>

        </div>


        {history.length > 0 && (

          <button
            type="button"
            className="secondary-button danger-button"
            onClick={handleClear}
            disabled={clearing}
          >
            <Trash2
              size={17}
            />

            {clearing
              ? "Clearing..."
              : "Clear History"}

          </button>

        )}

      </section>


      {!profile?.user_id && (

        <div className="profile-message error">
          Save your profile before
          viewing conversation history.
        </div>

      )}


      {error && (

        <div className="profile-message error">
          {error}
        </div>

      )}


      {loading && (

        <section className="dashboard-card">
          <p>
            Loading conversation history...
          </p>
        </section>

      )}


      {!loading &&
        profile?.user_id &&
        history.length === 0 && (

          <section className="dashboard-card history-empty">

            <MessageCircle
              size={28}
            />

            <h3>
              No conversations yet
            </h3>

            <p>
              Messages you send to the
              nutrition assistant will
              appear here.
            </p>

          </section>

        )}


      <section className="history-list">

        {history.map(
          (conversation) => (

            <article
              key={
                conversation.id
              }
              className="dashboard-card history-card"
            >

              <div className="history-card-header">

                <span className="history-intent">
                  {formatText(
                    conversation.intent
                  )}
                </span>

                <span className="history-id">
                  <Clock3
                    size={14}
                  />

                  Conversation #
                  {conversation.id}
                </span>

              </div>


              <div className="history-message">

                <div className="chat-avatar">
                  <UserRound
                    size={17}
                  />
                </div>

                <div>

                  <strong>
                    You
                  </strong>

                  <p>
                    {conversation.message}
                  </p>

                </div>

              </div>


              <div className="history-message">

                <div className="chat-avatar">
                  <Bot
                    size={17}
                  />
                </div>

                <div>

                  <strong>
                    Nutrition Assistant
                  </strong>

                  <p>
                    {conversation.response}
                  </p>

                </div>

              </div>

            </article>

          )
        )}

      </section>

    </div>
  );
}


function formatText(
  value
) {
  if (!value) {
    return "General";
  }

  return value
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase()
    );
}


export default History;