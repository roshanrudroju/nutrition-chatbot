function MealPreviewCard({
  type,
  name,
  calories,
  icon,
}) {
  return (
    <div className="meal-preview-card">

      <div className="meal-preview-icon">
        {icon}
      </div>

      <div className="meal-preview-content">

        <span className="meal-type">
          {type}
        </span>

        <strong>
          {name}
        </strong>

        <span className="meal-calories">
          {calories}
        </span>

      </div>

    </div>
  );
}

export default MealPreviewCard;