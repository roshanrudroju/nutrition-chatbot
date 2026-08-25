import { useState } from "react";
import {
  User,
  Save,
} from "lucide-react";

import { createProfile } from "../api";

function Profile({ profile, setProfile }) {
  const [form, setForm] = useState({
    name: profile?.name || "",
    age: profile?.age || "",
    sex: profile?.sex || "male",
    height_cm: profile?.height_cm || "",
    weight_kg: profile?.weight_kg || "",
    activity_level:
      profile?.activity_level || "moderate",
    goal: profile?.goal || "maintain",
    dietary_preference:
      profile?.dietary_preference || "standard",
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function updateField(field, value) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setSaved(false);

    try {
      const payload = {
        age: Number(form.age),
        sex: form.sex,
        height_cm: Number(form.height_cm),
        weight_kg: Number(form.weight_kg),
        activity_level: form.activity_level,
        goal: form.goal,
        dietary_preference:
          form.dietary_preference,
      };

      const result =
        await createProfile(payload);

      setProfile({
        ...form,
        ...payload,
        user_id: result.user_id,
      });

      setSaved(true);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">

      <div className="page-header">
        <p className="eyebrow">
          YOUR PROFILE
        </p>

        <h2>Tell us about yourself</h2>

        <p className="subtitle">
          This information helps the application
          provide more relevant nutrition guidance.
        </p>
      </div>

      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >

        <div className="profile-section">

          <div className="profile-section-title">
            <User size={20} />

            <div>
              <h3>Basic information</h3>
              <p>Your basic profile information.</p>
            </div>
          </div>

          <div className="form-grid">

            <label>
              Name
              <input
                value={form.name}
                onChange={(event) =>
                  updateField(
                    "name",
                    event.target.value
                  )
                }
                placeholder="Your name"
              />
            </label>

            <label>
              Age
              <input
                type="number"
                value={form.age}
                onChange={(event) =>
                  updateField(
                    "age",
                    event.target.value
                  )
                }
                placeholder="Age"
              />
            </label>

            <label>
              Sex
              <select
                value={form.sex}
                onChange={(event) =>
                  updateField(
                    "sex",
                    event.target.value
                  )
                }
              >
                <option value="male">Male</option>
                <option value="female">
                  Female
                </option>
              </select>
            </label>

            <label>
              Height (cm)
              <input
                type="number"
                value={form.height_cm}
                onChange={(event) =>
                  updateField(
                    "height_cm",
                    event.target.value
                  )
                }
              />
            </label>

            <label>
              Weight (kg)
              <input
                type="number"
                value={form.weight_kg}
                onChange={(event) =>
                  updateField(
                    "weight_kg",
                    event.target.value
                  )
                }
              />
            </label>

          </div>

        </div>

        <div className="profile-section">

          <div className="profile-section-title">
            <User size={20} />

            <div>
              <h3>Lifestyle & goals</h3>
              <p>
                Help us understand your nutrition needs.
              </p>
            </div>
          </div>

          <div className="form-grid">

            <label>
              Activity level
              <select
                value={form.activity_level}
                onChange={(event) =>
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
                  Lightly active
                </option>

                <option value="moderate">
                  Moderately active
                </option>

                <option value="active">
                  Very active
                </option>
              </select>
            </label>

            <label>
              Goal
              <select
                value={form.goal}
                onChange={(event) =>
                  updateField(
                    "goal",
                    event.target.value
                  )
                }
              >
                <option value="maintain">
                  Maintain weight
                </option>

                <option value="lose">
                  Weight loss
                </option>

                <option value="gain">
                  Weight gain
                </option>
              </select>
            </label>

            <label>
              Dietary preference
              <select
                value={form.dietary_preference}
                onChange={(event) =>
                  updateField(
                    "dietary_preference",
                    event.target.value
                  )
                }
              >
                <option value="standard">
                  Standard
                </option>

                <option value="vegan">
                  Vegan
                </option>

                <option value="keto">
                  Ketogenic
                </option>

                <option value="liquid">
                  Liquid diet
                </option>
              </select>
            </label>

          </div>

        </div>

        <div className="form-actions">

          {saved && (
            <span className="success">
              Profile saved successfully.
            </span>
          )}

          <button
            className="primary-button"
            type="submit"
            disabled={saving}
          >
            <Save size={18} />

            {saving
              ? "Saving..."
              : "Save Profile"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default Profile;