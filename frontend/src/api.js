const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8000";

/*
 * =========================================================
 * HELPER
 * =========================================================
 */

async function handleResponse(
  response,
  fallbackMessage
) {
  if (!response.ok) {
    let message =
      fallbackMessage;

    try {
      const error =
        await response.json();

      message =
        error.detail ||
        fallbackMessage;
    } catch {
      // Keep fallback message.
    }

    throw new Error(
      message
    );
  }

  return response.json();
}


/*
 * =========================================================
 * HEALTH
 * =========================================================
 */

export async function getHealth() {
  const response =
    await fetch(
      `${API_BASE_URL}/health`
    );

  return handleResponse(
    response,
    "Backend unavailable"
  );
}


/*
 * =========================================================
 * PROFILE - CREATE
 * =========================================================
 */

export async function createProfile(
  profile
) {
  const response =
    await fetch(
      `${API_BASE_URL}/api/profile`,
      {
        method:
          "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify(
            profile
          ),
      }
    );

  return handleResponse(
    response,
    "Unable to create profile"
  );
}


/*
 * =========================================================
 * PROFILE - GET
 * =========================================================
 */

export async function getProfile(
  userId
) {
  if (!userId) {
    throw new Error(
      "User ID is required."
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/profile/${userId}`
    );

  return handleResponse(
    response,
    "Unable to load profile"
  );
}


/*
 * =========================================================
 * PROFILE - UPDATE
 * =========================================================
 */

export async function updateProfile(
  userId,
  profile
) {
  if (!userId) {
    throw new Error(
      "User ID is required."
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/profile/${userId}`,
      {
        method:
          "PUT",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify(
            profile
          ),
      }
    );

  return handleResponse(
    response,
    "Unable to update profile"
  );
}


/*
 * =========================================================
 * CHAT
 * =========================================================
 */

export async function sendMessage(
  message,
  userId
) {
  if (
    !message ||
    !message.trim()
  ) {
    throw new Error(
      "Message cannot be empty."
    );
  }

  if (!userId) {
    throw new Error(
      "Please save your profile before using the assistant."
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/chat`,
      {
        method:
          "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body:
          JSON.stringify({
            message:
              message.trim(),

            user_id:
              userId,
          }),
      }
    );

  return handleResponse(
    response,
    "Unable to send message"
  );
}


/*
 * =========================================================
 * CONVERSATION HISTORY - GET
 * =========================================================
 */

export async function getConversations(
  userId
) {
  if (!userId) {
    throw new Error(
      "User ID is required."
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/conversations/${userId}`
    );

  return handleResponse(
    response,
    "Unable to load conversation history"
  );
}


/*
 * =========================================================
 * CONVERSATION HISTORY - CLEAR
 * =========================================================
 */

export async function clearConversations(
  userId
) {
  if (!userId) {
    throw new Error(
      "User ID is required."
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/conversations/${userId}`,
      {
        method:
          "DELETE",
      }
    );

  return handleResponse(
    response,
    "Unable to clear conversation history"
  );
}


/*
 * =========================================================
 * ORIGINAL DAILY MEAL PLAN
 * =========================================================
 */

export async function getMealPlan(
  dietaryPreference = null
) {
  let url =
    `${API_BASE_URL}/api/meal-plan`;

  if (dietaryPreference) {
    url +=
      `?dietary_preference=${encodeURIComponent(
        dietaryPreference
      )}`;
  }

  const response =
    await fetch(
      url
    );

  return handleResponse(
    response,
    "Unable to load meal plan"
  );
}


/*
 * =========================================================
 * PERSONALIZED WEEKLY MEAL PLAN
 * =========================================================
 */

export async function getWeeklyMealPlan(
  userId
) {
  if (!userId) {
    throw new Error(
      "Please save your profile before generating a weekly meal plan."
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/weekly-meal-plan/${userId}`
    );

  return handleResponse(
    response,
    "Unable to generate weekly meal plan"
  );
}

/*
 * =========================================================
 * BMI
 * =========================================================
 */

export async function calculateBMI(
  weightKg,
  heightCm
) {
  if (
    !weightKg ||
    !heightCm
  ) {
    throw new Error(
      "Weight and height are required."
    );
  }

  const params =
    new URLSearchParams({
      weight_kg:
        weightKg,

      height_cm:
        heightCm,
    });

  const response =
    await fetch(
      `${API_BASE_URL}/api/bmi?${params}`,
      {
        method:
          "POST",
      }
    );

  return handleResponse(
    response,
    "Unable to calculate BMI"
  );
}


/*
 * =========================================================
 * CALORIE REQUIREMENT
 * =========================================================
 */

export async function calculateCalories({
  age,
  sex,
  weightKg,
  heightCm,
  activityLevel,
  goal,
}) {
  const params =
    new URLSearchParams({
      age,

      sex,

      weight_kg:
        weightKg,

      height_cm:
        heightCm,

      activity_level:
        activityLevel,

      goal,
    });

  const response =
    await fetch(
      `${API_BASE_URL}/api/calories?${params}`,
      {
        method:
          "POST",
      }
    );

  return handleResponse(
    response,
    "Unable to calculate calories"
  );
}