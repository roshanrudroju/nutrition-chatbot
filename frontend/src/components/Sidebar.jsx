import {
  LayoutDashboard,
  MessageCircle,
  Utensils,
  BarChart3,
  UserRound,
  Settings,
  Apple,
} from "lucide-react";

function Sidebar({
  activePage,
  setActivePage,
}) {
  const menu = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "chat",
      label: "Nutrition Assistant",
      icon: MessageCircle,
    },
    {
      id: "meals",
      label: "Meal Planner",
      icon: Utensils,
    },
    {
      id: "analytics",
      label: "Nutrition Analytics",
      icon: BarChart3,
    },
    {
      id: "profile",
      label: "My Profile",
      icon: UserRound,
    },
  ];

  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">
          <Apple size={22} />
        </div>

        <div>
          <h1>NutriCare</h1>
          <span>Nutrition Assistant</span>
        </div>
      </div>

      <div className="sidebar-label">
        MENU
      </div>

      <nav className="sidebar-nav">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={
                activePage === item.id
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() =>
                setActivePage(item.id)
              }
            >
              <Icon size={19} />

              <span>
                {item.label}
              </span>
            </button>
          );
        })}

      </nav>

      <div className="sidebar-bottom">

        <button className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="sidebar-help">
          <strong>
            Need nutrition help?
          </strong>

          <p>
            Ask your conversational nutrition
            assistant anytime.
          </p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;