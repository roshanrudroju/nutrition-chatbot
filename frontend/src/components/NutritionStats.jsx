import { useState } from "react";
import { Activity, Calculator } from "lucide-react";

import {
  calculateBMI,
  calculateCalories,
} from "../api";

function NutritionStats({ profile }) {
  const [bmi, setBmi] = useState(null);
  const [calories, setCalories] = useState(null);
  const [loading, setLoading] = useState(false);

  async function calculate() {
    if (!profile) {
      return;
    }

    setLoading(true);

    try {
      const bmiResult = await calculateBMI(
        profile.weight_kg,
        profile.height_cm
      );

      const calorieResult =
        await calculateCalories({
          age: profile.age,
          sex: profile.sex,
          weightKg: profile.weight_kg,
          heightCm: profile.height_cm,
          activityLevel: profile.activity_level,
          goal: profile.goal,
        });

      setBmi(bmiResult);
      setCalories(calorieResult);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">

      <div className="page-header">
        <p className="eyebrow">
          NUTRITION ANALYTICS
        </p>

        <h2>Your nutrition numbers</h2>

        <p className="subtitle">
          Use your profile information to estimate
          BMI and daily calorie requirements.
        </p>
      </div>

      {!profile ? (
        <div className="empty-state">
          <Activity size={40} />

          <h3>Complete your profile first</h3>

          <p>
            Add your basic information before
            calculating nutrition metrics.
          </p>
        </div>
      ) : (
        <>
          <button
            className="primary-button"
            onClick={calculate}
            disabled={loading}
          >
            <Calculator size={18} />

            {loading
              ? "Calculating..."
              : "Calculate Metrics"}
          </button>

          <div className="analytics-grid">

            <div className="analytics-card">
              <div className="analytics-icon">
                <Activity />
              </div>

              <span>Body Mass Index</span>

              <strong>
                {bmi?.bmi ?? "--"}
              </strong>

              <small>
                {bmi?.category ||
                  "Calculate to see category"}
              </small>
            </div>

            <div className="analytics-card">
              <div className="analytics-icon">
                <Activity />
              </div>

              <span>Estimated Daily Calories</span>

              <strong>
                {calories?.calories ??
                  calories?.daily_calories ??
                  "--"}
              </strong>

              <small>
                Based on your profile
              </small>
            </div>

          </div>
        </>
      )}

    </div>
  );
}

export default NutritionStats;