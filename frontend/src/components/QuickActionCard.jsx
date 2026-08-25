import { ArrowRight } from "lucide-react";

function QuickActionCard({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      className="quick-action-card"
      onClick={onClick}
    >

      <div className="quick-action-icon">
        {icon}
      </div>

      <div className="quick-action-content">

        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>

      </div>

      <ArrowRight
        size={18}
        className="quick-action-arrow"
      />

    </button>
  );
}

export default QuickActionCard;