import {
  Activity,
  Apple,
  BarChart3,
  Dumbbell,
  Ruler,
  Scale,
  Target,
} from "lucide-react";

import StatCard from "../components/StatCard";


function Analytics({
  profile,
  setActivePage,
}) {
  if (!profile) {
    return (
      <div className="analytics-page">

        <section className="dashboard-header">

          <div>

            <span className="eyebrow">
              NUTRITION ANALYTICS
            </span>

            <h2>
              Complete your profile
            </h2>

            <p>
              Add your body information
              before viewing your
              nutrition analytics.
            </p>

          </div>

          <button
            type="button"
            className="primary-button"
            onClick={() =>
              setActivePage(
                "profile"
              )
            }
          >
            Complete Profile
          </button>

        </section>

      </div>
    );
  }


  return (
    <div className="analytics-page">

      <section className="dashboard-header">

        <div>

          <span className="eyebrow">
            NUTRITION ANALYTICS
          </span>

          <h2>
            Your health overview
          </h2>

          <p>
            Review estimated BMI,
            calorie requirements and
            profile information.
          </p>

        </div>

      </section>


      <section className="stats-grid">

        <StatCard
          icon={
            <Activity
              size={22}
            />
          }
          label="BMI"
          value={
            profile.bmi ??
            "--"
          }
          description={
            profile.bmi_category ||
            "BMI estimate"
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
            profile.target_calories
              ? `${profile.target_calories} kcal`
              : "--"
          }
          description="Estimated calorie target"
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
              profile.goal
            )
          }
          description="Current nutrition goal"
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
              profile.activity_level
            )
          }
          description="Current activity level"
        />

      </section>


      <section className="dashboard-main-grid">

        <div className="dashboard-card">

          <div className="card-header">

            <div>

              <h3>
                Body Information
              </h3>

              <p>
                Measurements used for
                your estimates.
              </p>

            </div>

            <BarChart3
              size={22}
            />

          </div>


          <div className="analytics-list">

            <AnalyticsRow
              icon={
                <Ruler
                  size={19}
                />
              }
              label="Height"
              value={
                `${profile.height_cm} cm`
              }
            />


            <AnalyticsRow
              icon={
                <Scale
                  size={19}
                />
              }
              label="Weight"
              value={
                `${profile.weight_kg} kg`
              }
            />


            <AnalyticsRow
              icon={
                <Activity
                  size={19}
                />
              }
              label="Age"
              value={
                `${profile.age} years`
              }
            />

          </div>

        </div>


        <div className="dashboard-card">

          <h3>
            About these estimates
          </h3>

          <p>
            BMI and calorie values are
            estimates based on the
            information stored in your
            nutrition profile.
          </p>

          <p>
            They are intended for general
            nutrition planning and should
            not replace individualized
            medical or dietetic advice.
          </p>

        </div>

      </section>

    </div>
  );
}


function AnalyticsRow({
  icon,
  label,
  value,
}) {
  return (
    <div className="analytics-row">

      <div className="analytics-row-icon">
        {icon}
      </div>

      <div>

        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>

      </div>

    </div>
  );
}


function formatText(
  value
) {
  if (!value) {
    return "Not set";
  }

  return value
    .replaceAll("_", " ")
    .replace(
      /\b\w/g,
      (letter) =>
        letter.toUpperCase()
    );
}


export default Analytics;