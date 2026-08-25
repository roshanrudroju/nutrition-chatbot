import {
  useEffect,
  useState,
} from "react";

import {
  UserRound,
  Save,
  Activity,
  Target,
  Utensils,
} from "lucide-react";

import {
  createProfile,
  updateProfile as updateProfileApi,
  calculateBMI,
  calculateCalories,
} from "../api";


function Profile({
  profile,
  setProfile,
}) {
  /*
   * =========================================================
   * FORM STATE
   * =========================================================
   */

  const [form, setForm] =
    useState({
      name:
        profile?.name || "",

      age:
        profile?.age || "",

      sex:
        profile?.sex || "male",

      height_cm:
        profile?.height_cm || "",

      weight_kg:
        profile?.weight_kg || "",

      activity_level:
        profile?.activity_level ||
        "moderate",

      goal:
        profile?.goal ||
        "maintain",

      dietary_preference:
        profile?.dietary_preference ||
        "standard",
    });


  const [saving, setSaving] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");


  /*
   * =========================================================
   * KEEP FORM SYNCHRONIZED WITH PROFILE
   * =========================================================
   *
   * If App.jsx restores a profile from localStorage,
   * populate the form with those saved values.
   */

  useEffect(() => {
    if (!profile) {
      return;
    }

    setForm({
      name:
        profile.name || "",

      age:
        profile.age || "",

      sex:
        profile.sex || "male",

      height_cm:
        profile.height_cm || "",

      weight_kg:
        profile.weight_kg || "",

      activity_level:
        profile.activity_level ||
        "moderate",

      goal:
        profile.goal ||
        "maintain",

      dietary_preference:
        profile.dietary_preference ||
        "standard",
    });
  }, [profile]);


  /*
   * =========================================================
   * UPDATE FIELD
   * =========================================================
   */

  function updateField(
    field,
    value
  ) {
    setForm(
      (previous) => ({
        ...previous,
        [field]: value,
      })
    );

    setMessage("");
    setError("");
  }


  /*
   * =========================================================
   * SAVE PROFILE
   * =========================================================
   */

  async function handleSubmit(
    event
  ) {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      /*
       * -----------------------------------------------------
       * 1. VALIDATE
       * -----------------------------------------------------
       */

      if (!form.name.trim()) {
        throw new Error(
          "Please enter your name."
        );
      }

      const age =
        Number(form.age);

      const heightCm =
        Number(form.height_cm);

      const weightKg =
        Number(form.weight_kg);


      if (
        !age ||
        age < 1 ||
        age > 120
      ) {
        throw new Error(
          "Please enter a valid age."
        );
      }


      if (
        !heightCm ||
        heightCm < 50 ||
        heightCm > 250
      ) {
        throw new Error(
          "Please enter a valid height."
        );
      }


      if (
        !weightKg ||
        weightKg < 10 ||
        weightKg > 500
      ) {
        throw new Error(
          "Please enter a valid weight."
        );
      }


      /*
       * -----------------------------------------------------
       * 2. BUILD FASTAPI PROFILE PAYLOAD
       * -----------------------------------------------------
       *
       * Name is not currently part of UserProfileRequest,
       * so it remains stored in the frontend.
       */

      const payload = {
        age,

        sex:
          form.sex,

        height_cm:
          heightCm,

        weight_kg:
          weightKg,

        activity_level:
          form.activity_level,

        goal:
          form.goal,

        dietary_preference:
          form.dietary_preference,
      };


      /*
       * -----------------------------------------------------
       * 3. CREATE OR UPDATE DATABASE PROFILE
       * -----------------------------------------------------
       */

      let profileResult;


      if (
        profile?.user_id
      ) {
        /*
         * Existing user:
         *
         * PUT /api/profile/{user_id}
         */

        profileResult =
          await updateProfileApi(
            profile.user_id,
            payload
          );

      } else {
        /*
         * New user:
         *
         * POST /api/profile
         */

        profileResult =
          await createProfile(
            payload
          );
      }


      /*
       * New backend response:
       *
       * {
       *   message: "...",
       *   profile: {
       *     user_id: 1,
       *     age: ...,
       *     ...
       *   }
       * }
       */

      const savedBackendProfile =
        profileResult?.profile;


      if (
        !savedBackendProfile
      ) {
        throw new Error(
          "The backend did not return the saved profile."
        );
      }


      if (
        !savedBackendProfile.user_id
      ) {
        throw new Error(
          "The backend did not return a valid user ID."
        );
      }


      /*
       * -----------------------------------------------------
       * 4. CALCULATE BMI
       * -----------------------------------------------------
       */

      const bmiResult =
        await calculateBMI(
          weightKg,
          heightCm
        );


      /*
       * -----------------------------------------------------
       * 5. CALCULATE CALORIE REQUIREMENT
       * -----------------------------------------------------
       */

      const calorieResult =
        await calculateCalories({
          age,

          sex:
            form.sex,

          weightKg,

          heightCm,

          activityLevel:
            form.activity_level,

          goal:
            form.goal,
        });


      /*
       * -----------------------------------------------------
       * 6. NORMALIZE RESULTS
       * -----------------------------------------------------
       */

      const bmiValue =
        bmiResult?.bmi ??
        bmiResult?.value ??
        null;


      const bmiCategory =
        bmiResult?.category ??
        bmiResult?.bmi_category ??
        "Not available";


      const calorieValue =
        calorieResult?.target_calories ??
        calorieResult?.calories ??
        calorieResult?.daily_calories ??
        null;


      /*
       * -----------------------------------------------------
       * 7. BUILD COMPLETE PROFILE
       * -----------------------------------------------------
       */

      const completeProfile = {
        ...savedBackendProfile,

        /*
         * Name currently lives only in frontend state /
         * localStorage.
         */

        name:
          form.name.trim(),

        /*
         * Nutrition calculations
         */

        bmi:
          bmiValue,

        bmi_category:
          bmiCategory,

        calories:
          calorieValue,

        target_calories:
          calorieValue,
      };


      /*
       * -----------------------------------------------------
       * 8. UPDATE APP.JSX
       * -----------------------------------------------------
       *
       * App.jsx's updateProfile() also writes this object
       * into localStorage.
       */

      setProfile(
        completeProfile
      );


      console.log(
        "Saved profile:",
        completeProfile
      );


      /*
       * -----------------------------------------------------
       * 9. SUCCESS
       * -----------------------------------------------------
       */

      if (
        profile?.user_id
      ) {
        setMessage(
          "Profile updated successfully. Your dashboard has been refreshed."
        );
      } else {
        setMessage(
          "Profile created successfully. Your dashboard has been updated."
        );
      }

    } catch (err) {

      console.error(
        "Profile save error:",
        err
      );

      setError(
        err?.message ||
        "Something went wrong while saving your profile."
      );

    } finally {

      setSaving(false);

    }
  }


  /*
   * =========================================================
   * PAGE
   * =========================================================
   */

  return (
    <div className="profile-page">

      {/* ===================================================
          PAGE HEADER
      ==================================================== */}

      <section className="dashboard-header">

        <div>

          <span className="eyebrow">
            YOUR PROFILE
          </span>

          <h2>
            Personalize your nutrition plan
          </h2>

          <p>
            Tell us about your body,
            lifestyle, goals and dietary
            preferences.
          </p>

        </div>

      </section>


      <form
        className="profile-page-form"
        onSubmit={handleSubmit}
      >

        {/* =================================================
            PERSONAL INFORMATION
        ================================================== */}

        <section className="profile-section-card">

          <div className="profile-section-heading">

            <div className="profile-section-icon">

              <UserRound
                size={21}
              />

            </div>


            <div>

              <h3>
                Personal Information
              </h3>

              <p>
                Your basic body information.
              </p>

            </div>

          </div>


          <div className="profile-form-grid">

            {/* NAME */}

            <div className="profile-field full-field">

              <label htmlFor="profile-name">
                Name
              </label>

              <input
                id="profile-name"
                type="text"
                value={form.name}
                onChange={
                  (event) =>
                    updateField(
                      "name",
                      event.target.value
                    )
                }
                placeholder="Your name"
                autoComplete="name"
                required
              />

              <small>
                Your name is stored
                locally in the frontend.
              </small>

            </div>


            {/* AGE */}

            <div className="profile-field">

              <label htmlFor="profile-age">
                Age
              </label>

              <input
                id="profile-age"
                type="number"
                min="1"
                max="120"
                value={form.age}
                onChange={
                  (event) =>
                    updateField(
                      "age",
                      event.target.value
                    )
                }
                placeholder="25"
                required
              />

            </div>


            {/* SEX */}

            <div className="profile-field">

              <label htmlFor="profile-sex">
                Sex
              </label>

              <select
                id="profile-sex"
                value={form.sex}
                onChange={
                  (event) =>
                    updateField(
                      "sex",
                      event.target.value
                    )
                }
              >

                <option value="male">
                  Male
                </option>

                <option value="female">
                  Female
                </option>

              </select>

            </div>


            {/* HEIGHT */}

            <div className="profile-field">

              <label htmlFor="profile-height">
                Height (cm)
              </label>

              <input
                id="profile-height"
                type="number"
                min="50"
                max="250"
                step="0.1"
                value={form.height_cm}
                onChange={
                  (event) =>
                    updateField(
                      "height_cm",
                      event.target.value
                    )
                }
                placeholder="175"
                required
              />

            </div>


            {/* WEIGHT */}

            <div className="profile-field">

              <label htmlFor="profile-weight">
                Weight (kg)
              </label>

              <input
                id="profile-weight"
                type="number"
                min="10"
                max="500"
                step="0.1"
                value={form.weight_kg}
                onChange={
                  (event) =>
                    updateField(
                      "weight_kg",
                      event.target.value
                    )
                }
                placeholder="70"
                required
              />

            </div>

          </div>

        </section>


        {/* =================================================
            LIFESTYLE
        ================================================== */}

        <section className="profile-section-card">

          <div className="profile-section-heading">

            <div className="profile-section-icon">

              <Activity
                size={21}
              />

            </div>


            <div>

              <h3>
                Lifestyle
              </h3>

              <p>
                Tell us how active
                you usually are.
              </p>

            </div>

          </div>


          <div className="profile-form-grid">

            <div className="profile-field full-field">

              <label htmlFor="profile-activity">
                Activity Level
              </label>

              <select
                id="profile-activity"
                value={
                  form.activity_level
                }
                onChange={
                  (event) =>
                    updateField(
                      "activity_level",
                      event.target.value
                    )
                }
              >

                <option value="sedentary">
                  Sedentary
                </option>

                <option value="light">
                  Lightly Active
                </option>

                <option value="moderate">
                  Moderately Active
                </option>

                <option value="active">
                  Active
                </option>

                <option value="very_active">
                  Very Active
                </option>

              </select>

            </div>

          </div>

        </section>


        {/* =================================================
            GOAL
        ================================================== */}

        <section className="profile-section-card">

          <div className="profile-section-heading">

            <div className="profile-section-icon">

              <Target
                size={21}
              />

            </div>


            <div>

              <h3>
                Goal
              </h3>

              <p>
                Choose your primary
                nutrition objective.
              </p>

            </div>

          </div>


          <div className="profile-choice-grid">

            {/* LOSE */}

            <button
              type="button"
              className={
                form.goal === "lose"
                  ? "choice-card active"
                  : "choice-card"
              }
              onClick={
                () =>
                  updateField(
                    "goal",
                    "lose"
                  )
              }
            >

              <strong>
                Lose Weight
              </strong>

              <span>
                Create an estimated
                calorie deficit.
              </span>

            </button>


            {/* MAINTAIN */}

            <button
              type="button"
              className={
                form.goal === "maintain"
                  ? "choice-card active"
                  : "choice-card"
              }
              onClick={
                () =>
                  updateField(
                    "goal",
                    "maintain"
                  )
              }
            >

              <strong>
                Maintain
              </strong>

              <span>
                Support your current
                weight.
              </span>

            </button>


            {/* GAIN */}

            <button
              type="button"
              className={
                form.goal === "gain"
                  ? "choice-card active"
                  : "choice-card"
              }
              onClick={
                () =>
                  updateField(
                    "goal",
                    "gain"
                  )
              }
            >

              <strong>
                Gain Weight
              </strong>

              <span>
                Support gradual
                weight gain.
              </span>

            </button>

          </div>

        </section>


        {/* =================================================
            DIET
        ================================================== */}

        <section className="profile-section-card">

          <div className="profile-section-heading">

            <div className="profile-section-icon">

              <Utensils
                size={21}
              />

            </div>


            <div>

              <h3>
                Dietary Preference
              </h3>

              <p>
                Choose the eating style
                used by the meal planner.
              </p>

            </div>

          </div>


          <div className="profile-form-grid">

            <div className="profile-field full-field">

              <label htmlFor="profile-diet">
                Diet
              </label>

              <select
                id="profile-diet"
                value={
                  form.dietary_preference
                }
                onChange={
                  (event) =>
                    updateField(
                      "dietary_preference",
                      event.target.value
                    )
                }
              >

                <option value="standard">
                  Standard
                </option>

                <option value="vegetarian">
                  Vegetarian
                </option>

                <option value="vegan">
                  Vegan
                </option>

                <option value="keto">
                  Ketogenic
                </option>

                <option value="liquid">
                  Liquid Diet
                </option>

              </select>

            </div>

          </div>

        </section>


        {/* =================================================
            SUCCESS / ERROR
        ================================================== */}

        {(message || error) && (

          <div
            className={
              error
                ? "profile-message error"
                : "profile-message success"
            }
          >
            {error || message}
          </div>

        )}


        {/* =================================================
            SAVE
        ================================================== */}

        <div className="profile-actions">

          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >

            <Save
              size={18}
            />

            {saving
              ? "Saving..."
              : profile?.user_id
                ? "Update Profile"
                : "Save Profile"}

          </button>

        </div>

      </form>

    </div>
  );
}


export default Profile;