import {
  MessageCircle,
  Utensils,
  Activity,
  ArrowRight,
} from "lucide-react";

function Dashboard({
  profile,
  setActivePage,
}) {
  const firstName = profile?.name
    ? profile.name.split(" ")[0]
    : "there";

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">YOUR HEALTH OVERVIEW</p>

          <h2>
            Good to see you, {firstName}.
          </h2>

          <p className="subtitle">
            Let's make your nutrition journey simpler,
            healthier, and more consistent.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">

        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={22} />
          </div>

          <div>
            <span>BMI</span>
            <strong>
              {profile?.bmi || "--"}
            </strong>
            <small>
              {profile?.bmi
                ? "Current estimate"
                : "Complete your profile"}
            </small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Utensils size={22} />
          </div>

          <div>
            <span>Daily calories</span>
            <strong>
              {profile?.calories
                ? `${profile.calories}`
                : "--"}
            </strong>

            <small>
              Estimated requirement
            </small>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <MessageCircle size={22} />
          </div>

          <div>
            <span>Assistant</span>
            <strong>Ready</strong>
            <small>
              Ask a nutrition question
            </small>
          </div>
        </div>

      </div>

      <div className="section-heading">
        <div>
          <h3>What would you like to do?</h3>
          <p>
            Get personalized nutrition assistance.
          </p>
        </div>
      </div>

      <div className="action-grid">

        <button
          className="action-card"
          onClick={() => setActivePage("chat")}
        >
          <div className="action-icon">
            <MessageCircle />
          </div>

          <div>
            <h3>Ask the Nutrition Assistant</h3>
            <p>
              Ask about meals, diets, calories,
              snacks, workouts, and nutrition.
            </p>
          </div>

          <ArrowRight />
        </button>

        <button
          className="action-card"
          onClick={() => setActivePage("meals")}
        >
          <div className="action-icon">
            <Utensils />
          </div>

          <div>
            <h3>Build a Meal Plan</h3>
            <p>
              Explore breakfast, lunch, and dinner
              recommendations.
            </p>
          </div>

          <ArrowRight />
        </button>

        <button
          className="action-card"
          onClick={() => setActivePage("nutrition")}
        >
          <div className="action-icon">
            <Activity />
          </div>

          <div>
            <h3>Check Nutrition Analytics</h3>
            <p>
              Calculate BMI and estimate your daily
              calorie requirements.
            </p>
          </div>

          <ArrowRight />
        </button>

      </div>
    </div>
  );
}

export default Dashboard;