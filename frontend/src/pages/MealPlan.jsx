import {
  useEffect,
  useState,
} from "react";

import {
  Activity,
  Apple,
  Dumbbell,
  RefreshCw,
  Target,
  Utensils,
} from "lucide-react";

import StatCard from "../components/StatCard";

import {
  getWeeklyMealPlan,
} from "../api";


function MealPlan({
  profile,
}) {
  const [plan, setPlan] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");


  /*
   * =========================================================
   * LOAD WEEKLY PLAN
   * =========================================================
   */

  async function loadMealPlan() {
    if (!profile?.user_id) {
      setPlan(null);

      setError(
        "Please save your profile before generating a personalized meal plan."
      );

      return;
    }

    setLoading(true);
    setError("");

    try {
      const result =
        await getWeeklyMealPlan(
          profile.user_id
        );

      setPlan(
        result
      );

    } catch (err) {

      console.error(
        "Weekly meal plan error:",
        err
      );

      setError(
        err.message ||
        "Unable to generate your weekly meal plan."
      );

    } finally {

      setLoading(false);

    }
  }


  /*
   * =========================================================
   * LOAD AUTOMATICALLY
   * =========================================================
   */

  useEffect(() => {
    loadMealPlan();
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
   * NO PROFILE
   * =========================================================
   */

  if (!profile?.user_id) {
    return (
      <div className="meal-plan-page">

        <section className="dashboard-header">

          <div>

            <span className="eyebrow">
              PERSONALIZED MEAL PLANNING
            </span>

            <h2>
              Complete your profile first
            </h2>

            <p>
              Your weekly meal plan uses
              your age, height, weight,
              activity level, goal and
              dietary preference.
            </p>

          </div>

        </section>


        <div className="profile-message error">
          Please save your profile before
          generating a weekly meal plan.
        </div>

      </div>
    );
  }


  return (
    <div className="meal-plan-page">

      {/* ===================================================
          HEADER
      ==================================================== */}

      <section className="dashboard-header">

        <div>

          <span className="eyebrow">
            PERSONALIZED WEEKLY PLAN
          </span>

          <h2>
            Your 7-Day Meal Plan
          </h2>

          <p>
            Built from your body information,
            activity level, nutrition goal and{" "}
            <strong>
              {formatText(
                profile.dietary_preference ||
                "standard"
              )}
            </strong>{" "}
            dietary preference.
          </p>

        </div>


        <button
          type="button"
          className="primary-button"
          onClick={loadMealPlan}
          disabled={loading}
        >
          <RefreshCw
            size={18}
          />

          {loading
            ? "Generating..."
            : "Refresh Plan"}

        </button>

      </section>


      {/* ===================================================
          ERROR
      ==================================================== */}

      {error && (

        <div className="profile-message error">
          {error}
        </div>

      )}


      {/* ===================================================
          LOADING
      ==================================================== */}

      {loading && !plan && (

        <section className="dashboard-card">

          <p>
            Generating your personalized
            weekly meal plan...
          </p>

        </section>

      )}


      {/* ===================================================
          COMPLETE PLAN
      ==================================================== */}

      {plan && (

        <>

          {/* ===============================================
              NUTRITION TARGETS
          ================================================ */}

          <section className="stats-grid">

            <StatCard
              icon={
                <Apple
                  size={22}
                />
              }
              label="Daily Calories"
              value={
                `${plan.nutrition_targets.target_calories} kcal`
              }
              description="Estimated daily target"
            />


            <StatCard
              icon={
                <Dumbbell
                  size={22}
                />
              }
              label="Protein"
              value={
                `${plan.nutrition_targets.target_protein_g} g`
              }
              description="Daily protein estimate"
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
                  plan.profile_summary.goal
                )
              }
              description="Nutrition objective"
            />


            <StatCard
              icon={
                <Activity
                  size={22}
                />
              }
              label="Activity"
              value={
                formatText(
                  plan.profile_summary.activity_level
                )
              }
              description="Activity level"
            />

          </section>


          {/* ===============================================
              MEAL CALORIE TARGETS
          ================================================ */}

          <section className="dashboard-card">

            <div className="card-header">

              <div>

                <h3>
                  Daily Meal Targets
                </h3>

                <p>
                  Approximate calorie allocation
                  used to select your meal options.
                </p>

              </div>

              <Utensils
                size={22}
              />

            </div>


            <div className="meal-target-grid">

              <MealTarget
                label="Breakfast"
                value={
                  plan.meal_targets.breakfast
                }
              />

              <MealTarget
                label="Lunch"
                value={
                  plan.meal_targets.lunch
                }
              />

              <MealTarget
                label="Dinner"
                value={
                  plan.meal_targets.dinner
                }
              />

              <MealTarget
                label="Snacks"
                value={
                  plan.meal_targets.snack
                }
              />

            </div>

          </section>


          {/* ===============================================
              WEEK
          ================================================ */}

          <section className="weekly-plan">

            {plan.week.map(
              (day) => (

                <DayPlan
                  key={day.day}
                  day={day}
                />

              )
            )}

          </section>


          {/* ===============================================
              NOTE
          ================================================ */}

          {plan.note && (

            <section className="dashboard-card meal-plan-note">

              <strong>
                Planning note
              </strong>

              <p>
                {plan.note}
              </p>

            </section>

          )}

        </>

      )}

    </div>
  );
}


/*
 * =========================================================
 * DAY PLAN
 * =========================================================
 */

function DayPlan({
  day,
}) {
  return (
    <article className="dashboard-card weekly-day-card">

      <div className="weekly-day-header">

        <div>

          <span className="eyebrow">
            DAILY OPTIONS
          </span>

          <h3>
            {day.day}
          </h3>

        </div>

      </div>


      <div className="weekly-meals-grid">

        <MealSection
          title="Breakfast"
          icon="🌅"
          data={day.breakfast}
        />


        <MealSection
          title="Lunch"
          icon="☀️"
          data={day.lunch}
        />


        <MealSection
          title="Dinner"
          icon="🌙"
          data={day.dinner}
        />


        <MealSection
          title="Snacks"
          icon="🍎"
          data={day.snack}
        />

      </div>

    </article>
  );
}


/*
 * =========================================================
 * MEAL SECTION
 * =========================================================
 */

function MealSection({
  title,
  icon,
  data,
}) {
  return (
    <section className="weekly-meal-section">

      <div className="weekly-meal-heading">

        <div className="meal-plan-icon">
          {icon}
        </div>


        <div>

          <h4>
            {title}
          </h4>

          <span>
            Target ~
            {data?.target_calories || 0}
            {" "}
            kcal
          </span>

        </div>

      </div>


      <div className="meal-option-list">

        {data?.options?.length > 0 ? (

          data.options.map(
            (option, index) => (

              <MealOption
                key={
                  `${option.name}-${index}`
                }
                option={option}
                number={
                  index + 1
                }
              />

            )
          )

        ) : (

          <p className="meal-option-empty">
            No options available.
          </p>

        )}

      </div>

    </section>
  );
}


/*
 * =========================================================
 * MEAL OPTION
 * =========================================================
 */

function MealOption({
  option,
  number,
}) {
  return (
    <div className="meal-option-card">

      <div className="meal-option-number">
        {number}
      </div>


      <div className="meal-option-content">

        <strong>
          {option.name}
        </strong>


        {option.description && (

          <p>
            {option.description}
          </p>

        )}


        <div className="meal-option-macros">

          <span>
            {option.calories}
            {" "}
            kcal
          </span>

          <span>
            {option.protein}
            {" "}
            g protein
          </span>

          <span>
            {option.carbs}
            {" "}
            g carbs
          </span>

          <span>
            {option.fat}
            {" "}
            g fat
          </span>

        </div>


        <small>
          {option.portion}
        </small>

      </div>

    </div>
  );
}


/*
 * =========================================================
 * TARGET
 * =========================================================
 */

function MealTarget({
  label,
  value,
}) {
  return (
    <div className="meal-target-item">

      <span>
        {label}
      </span>

      <strong>
        {value} kcal
      </strong>

    </div>
  );
}


/*
 * =========================================================
 * FORMAT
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


export default MealPlan;