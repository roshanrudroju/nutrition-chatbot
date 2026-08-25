import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Chat from "./pages/Chat";
import MealPlan from "./pages/MealPlan";
import Analytics from "./pages/Analytics";
import History from "./pages/History";

function App() {
  /*
   * =========================================================
   * ACTIVE PAGE
   * =========================================================
   */

  const [activePage, setActivePage] =
    useState("dashboard");


  /*
   * =========================================================
   * USER PROFILE
   * =========================================================
   *
   * Restore the profile from the browser when the app loads.
   */

  const [profile, setProfile] =
    useState(() => {
      try {
        const savedProfile =
          localStorage.getItem(
            "nutritionProfile"
          );

        return savedProfile
          ? JSON.parse(savedProfile)
          : null;
      } catch (error) {
        console.error(
          "Could not restore profile:",
          error
        );

        return null;
      }
    });


  /*
   * =========================================================
   * UPDATE PROFILE
   * =========================================================
   */

  function updateProfile(
    newProfile
  ) {
    setProfile(
      newProfile
    );

    localStorage.setItem(
      "nutritionProfile",
      JSON.stringify(
        newProfile
      )
    );
  }


  /*
   * =========================================================
   * PAGE RENDERING
   * =========================================================
   */

  function renderPage() {

    /*
     * DASHBOARD
     */

    if (
      activePage === "dashboard"
    ) {
      return (
        <Dashboard
          profile={profile}
          setActivePage={
            setActivePage
          }
        />
      );
    }


    /*
     * PROFILE
     */

    if (
      activePage === "profile"
    ) {
      return (
        <Profile
          profile={profile}
          setProfile={
            updateProfile
          }
        />
      );
    }


    /*
     * CHAT
     */

    if (
      activePage === "chat"
    ) {
      return (
        <Chat
          profile={profile}
        />
      );
    }


    /*
     * MEAL PLAN
     */

    if (
      activePage === "meals"
    ) {
      return (
        <MealPlan
          profile={profile}
        />
      );
    }


    /*
     * ANALYTICS
     */

    if (
      activePage === "analytics"
    ) {
      return (
        <Analytics
          profile={profile}
          setActivePage={
            setActivePage
          }
        />
      );
    }


    /*
     * HISTORY
     */

    if (
      activePage === "history"
    ) {
      return (
        <History
          profile={profile}
        />
      );
    }


    /*
     * FALLBACK
     */

    return (
      <Dashboard
        profile={profile}
        setActivePage={
          setActivePage
        }
      />
    );
  }


  /*
   * =========================================================
   * PAGE TITLE
   * =========================================================
   */

  function getPageTitle() {
    switch (activePage) {

      case "dashboard":
        return "Dashboard";

      case "profile":
        return "My Profile";

      case "chat":
        return "Nutrition Assistant";

      case "meals":
        return "Meal Planner";

      case "analytics":
        return "Nutrition Analytics";

      case "history":
        return "Conversation History";

      default:
        return "Dashboard";
    }
  }


  /*
   * =========================================================
   * APP
   * =========================================================
   */

  return (
    <div className="app-layout">

      {/* SIDEBAR */}

      <Sidebar
        activePage={
          activePage
        }
        setActivePage={
          setActivePage
        }
      />


      {/* MAIN */}

      <main className="main-content">

        {/* TOP BAR */}

        <header className="topbar">

          <div className="topbar-title">

            <span className="topbar-label">
              Nutrition Assistant
            </span>

            <strong>
              {getPageTitle()}
            </strong>

          </div>


          {/* USER */}

          <button
            type="button"
            className="topbar-profile"
            onClick={() =>
              setActivePage(
                "profile"
              )
            }
          >

            <div className="avatar">

              {profile?.name
                ? profile.name
                    .charAt(0)
                    .toUpperCase()
                : "U"}

            </div>


            <div>

              <strong>

                {profile?.name ||
                  "Guest User"}

              </strong>

              <span>
                Nutrition Profile
              </span>

            </div>

          </button>

        </header>


        {/* PAGE CONTENT */}

        <div className="content-area">

          {renderPage()}

        </div>

      </main>

    </div>
  );
}

export default App;