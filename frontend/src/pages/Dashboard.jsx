import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Activity,
  Apple,
  BarChart3,
  Dumbbell,
  MessageCircle,
  Target,
  Utensils,
} from "lucide-react";

import StatCard from "../components/StatCard";
import MealPreviewCard from "../components/MealPreviewCard";
import QuickActionCard from "../components/QuickActionCard";

import {
  getWeeklyMealPlan,
} from "../api";


function Dashboard({
  profile,
  setActivePage,
}) {
  /*
   * =========================================================
   * STATE
   * =========================================================
   */

  const [weeklyPlan, setWeeklyPlan] =
    useState(null);

  const [mealLoading, setMealLoading] =
    useState(false);

  const [mealError, setMealError] =
    useState("");


  /*
   * =========================================================
   * PROFILE VALUES
   * =========================================================
   */

  const firstName =
    profile?.name || "there";

  const bmi =
    profile?.bmi ?? "--";

  const calories =
    profile?.target_calories ??
    profile?.calories ??
    "--";

  const goal =
    profile?.goal || "Not set";

  const activity =
    profile?.activity_level ||
    "Not set";


  /*
   * =========================================================
   * LOAD PERSONALIZED WEEKLY PLAN
   * =========================================================
   */

  useEffect(() => {
    let cancelled = false;

    async function loadPlan() {
      /*
       * Do not call backend before a profile exists.
       */

      if (!profile?.user_id) {
        setWeeklyPlan(null);
        setMealError("");
        return;
      }

      setMealLoading(true);
      setMealError("");

      try {
        const result =
          await getWeeklyMealPlan(
            profile.user_id
          );

        if (!cancelled) {
          setWeeklyPlan(
            result
          );
        }

      } catch (error) {

        console.error(
          "Dashboard meal plan error:",
          error
        );

        if (!cancelled) {
          setMealError(
            error.message ||
            "Unable to load today's personalized meals."
          );
        }

      } finally {

        if (!cancelled) {
          setMealLoading(false);
        }

      }
    }

    loadPlan();

    return () => {
      cancelled = true;
    };

  }, [
    profile?.user_id,
    profile?.age,
    profile?.sex,
    profile?.height_cm,
    profile?.weight_kg,
    profile?.activity_level,
    profile?.goal,
    profile?.dietary_preference,
  ]);


  /*
   * =========================================================
   * FIND TODAY'S PLAN
   * =========================================================
   */

  const todayPlan =
    useMemo(() => {
      if (
        !weeklyPlan?.week ||
        weeklyPlan.week.length === 0
      ) {
        return null;
      }

      const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];

      const todayName =
        dayNames[
          new Date().getDay()
        ];

      /*
       * Find today's day in the backend plan.
       */

      const exactDay =
        weeklyPlan.week.find(
          (day) =>
            day.day === todayName
        );

      /*
       * If for some reason today's day is missing,
       * fall back to the first day.
       */

      return (
        exactDay ||
        weeklyPlan.week[0]
      );

    }, [
      weeklyPlan,
    ]);


  /*
   * =========================================================
   * SELECT ONE PREVIEW OPTION
   * =========================================================
   *
   * The full Meal Planner shows 3 choices.
   * Dashboard only previews one choice from each category.
   */

  const breakfast =
    todayPlan?.breakfast
      ?.options?.[0] ||
    null;

  const lunch =
    todayPlan?.lunch
      ?.options?.[0] ||
    null;

  const dinner =
    todayPlan?.dinner
      ?.options?.[0] ||
    null;


  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <div className="dashboard-page">

      {/* ===================================================
          DASHBOARD HEADER
      ==================================================== */}

      <section className="dashboard-header">

        <div>

          <span className="eyebrow">
            YOUR NUTRITION OVERVIEW
          </span>

          <h2>
            Good to see you, {firstName} 👋
          </h2>

          <p>
            Here is a quick overview of your
            nutrition goals, daily energy,
            and personalized meal planning.
          </p>

        </div>


        <button
          type="button"
          className="primary-button"
          onClick={() =>
            setActivePage(
              "meals"
            )
          }
        >
          <Utensils
            size={18}
          />

          View Weekly Plan
        </button>

      </section>


      {/* ===================================================
          STATS
      ==================================================== */}

      <section className="stats-grid">

        <StatCard
          icon={
            <Activity
              size={22}
            />
          }
          label="BMI"
          value={bmi}
          description={
            bmi === "--"
              ? "Complete your profile"
              : profile?.bmi_category ||
                "Current estimate"
          }
        />


        <StatCard
          icon={
            <Apple
              size={22}
            />
          }
          label="Daily Calories"
          value={
            calories === "--"
              ? "--"
              : `${calories} kcal`
          }
          description="Estimated target"
        />


        <StatCard
          icon={
            <Target
              size={22}
            />
          }
          label="Goal"
          value={
            formatText(
              goal
            )
          }
          description="Current objective"
        />


        <StatCard
          icon={
            <Dumbbell
              size={22}
            />
          }
          label="Activity"
          value={
            formatText(
              activity
            )
          }
          description="Activity level"
        />

      </section>


      {/* ===================================================
          MAIN CONTENT
      ==================================================== */}

      <section className="dashboard-main-grid">

        {/* =================================================
            TODAY'S PERSONALIZED MEALS
        ================================================== */}

        <div className="dashboard-card">

          <div className="card-header">

            <div>

              <h3>
                Today's Meal Plan
              </h3>

              <p>
                {todayPlan
                  ? `${todayPlan.day} • Personalized for your profile`
                  : "Personalized meal preview"}
              </p>

            </div>


            <button
              type="button"
              className="text-button"
              onClick={() =>
                setActivePage(
                  "meals"
                )
              }
            >
              View full week
            </button>

          </div>


          {/* LOADING */}

          {mealLoading && (

            <div className="meal-preview-list">

              <p
                style={{
                  color:
                    "#89948d",
                  fontSize:
                    "10px",
                }}
              >
                Loading your personalized meals...
              </p>

            </div>

          )}


          {/* ERROR */}

          {!mealLoading &&
            mealError && (

              <div className="profile-message error">
                {mealError}
              </div>

            )}


          {/* NO PROFILE */}

          {!mealLoading &&
            !profile?.user_id && (

              <div className="meal-preview-list">

                <p
                  style={{
                    color:
                      "#89948d",
                    fontSize:
                      "10px",
                  }}
                >
                  Complete your profile to receive
                  personalized meal recommendations.
                </p>

              </div>

            )}


          {/* REAL PERSONALIZED MEALS */}

          {!mealLoading &&
            !mealError &&
            profile?.user_id &&
            todayPlan && (

              <div className="meal-preview-list">

                <MealPreviewCard
                  type="Breakfast"
                  name={
                    breakfast?.name ||
                    "No breakfast available"
                  }
                  calories={
                    breakfast?.calories
                      ? `${breakfast.calories} kcal`
                      : "--"
                  }
                  icon="🌅"
                />


                <MealPreviewCard
                  type="Lunch"
                  name={
                    lunch?.name ||
                    "No lunch available"
                  }
                  calories={
                    lunch?.calories
                      ? `${lunch.calories} kcal`
                      : "--"
                  }
                  icon="☀️"
                />


                <MealPreviewCard
                  type="Dinner"
                  name={
                    dinner?.name ||
                    "No dinner available"
                  }
                  calories={
                    dinner?.calories
                      ? `${dinner.calories} kcal`
                      : "--"
                  }
                  icon="🌙"
                />

              </div>

            )}

        </div>


        {/* =================================================
            ASSISTANT
        ================================================== */}

        <div className="dashboard-card assistant-card">

          <div className="assistant-icon">

            <MessageCircle
              size={24}
            />

          </div>


          <h3>
            Nutrition Assistant
          </h3>


          <p>
            Ask questions about meals,
            calories, BMI, diets, snacks,
            and workout nutrition.
          </p>


          <div className="assistant-suggestions">

            <button
              type="button"
              onClick={() =>
                setActivePage(
                  "chat"
                )
              }
            >
              What should I eat for breakfast?
            </button>


            <button
              type="button"
              onClick={() =>
                setActivePage(
                  "chat"
                )
              }
            >
              How many calories do I need?
            </button>


            <button
              type="button"
              onClick={() =>
                setActivePage(
                  "chat"
                )
              }
            >
              Give me a healthy meal plan
            </button>

          </div>


          <button
            type="button"
            className="primary-button full-width"
            onClick={() =>
              setActivePage(
                "chat"
              )
            }
          >
            <MessageCircle
              size={17}
            />

            Ask Nutrition Assistant
          </button>

        </div>

      </section>


      {/* ===================================================
          QUICK ACTIONS
      ==================================================== */}

      <section className="dashboard-section">

        <div className="section-title">

          <h3>
            Quick Actions
          </h3>

          <p>
            Jump directly to the tools you need.
          </p>

        </div>


        <div className="quick-actions-grid">

          <QuickActionCard
            icon={
              <MessageCircle
                size={21}
              />
            }
            title="Ask the Assistant"
            description={
              "Get conversational nutrition guidance."
            }
            onClick={() =>
              setActivePage(
                "chat"
              )
            }
          />


          <QuickActionCard
            icon={
              <Utensils
                size={21}
              />
            }
            title="Weekly Meal Planner"
            description={
              "View personalized breakfast, lunch, dinner and snack options."
            }
            onClick={() =>
              setActivePage(
                "meals"
              )
            }
          />


          <QuickActionCard
            icon={
              <BarChart3
                size={21}
              />
            }
            title="Nutrition Analytics"
            description={
              "Review BMI and calorie estimates."
            }
            onClick={() =>
              setActivePage(
                "analytics"
              )
            }
          />

        </div>

      </section>

    </div>
  );
}


/*
 * =========================================================
 * FORMAT HELPER
 * =========================================================
 */

function formatText(
  value
) {
  if (!value) {
    return "Not set";
  }

  return value
    .replaceAll(
      "_",
      " "
    )
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase()
    );
}


export default Dashboard;