import { useEffect, useState } from "react";
import {
  Coffee,
  Sun,
  Moon,
  RefreshCw,
} from "lucide-react";

import { getMealPlan } from "../api";

function MealPlan({ dietaryPreference }) {
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadMeals() {
    setLoading(true);

    try {
      const data = await getMealPlan(
        dietaryPreference
      );

      setMealPlan(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMeals();
  }, [dietaryPreference]);

  function MealCard({
    title,
    icon: Icon,
    meals,
  }) {
    const meal = meals?.[0];

    return (
      <div className="meal-card">

        <div className="meal-heading">
          <div className="meal-icon">
            <Icon size={22} />
          </div>

          <div>
            <span>{title}</span>
            <h3>
              {meal?.name || "No meal available"}
            </h3>
          </div>
        </div>

        {meal && (
          <>
            <p>
              {meal.description ||
                "A balanced meal recommendation."}
            </p>

            {meal.calories && (
              <div className="meal-calories">
                {meal.calories} kcal
              </div>
            )}
          </>
        )}

      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header page-header-row">

        <div>
          <p className="eyebrow">
            PERSONALIZED NUTRITION
          </p>

          <h2>Today's Meal Plan</h2>

          <p className="subtitle">
            Simple meal recommendations based on
            your dietary preferences.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={loadMeals}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>

      </div>

      {loading ? (
        <div className="loading">
          Loading your meal plan...
        </div>
      ) : (
        <div className="meal-grid">

          <MealCard
            title="Breakfast"
            icon={Coffee}
            meals={mealPlan?.breakfast}
          />

          <MealCard
            title="Lunch"
            icon={Sun}
            meals={mealPlan?.lunch}
          />

          <MealCard
            title="Dinner"
            icon={Moon}
            meals={mealPlan?.dinner}
          />

        </div>
      )}

    </div>
  );
}

export default MealPlan;