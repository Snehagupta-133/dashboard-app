const Insights = ({
  text,
  unit,
  subunit,
  extra,
  unit1,
  unit2,
  unit3,
  icon,
  header,
  view,
  value1,
  label,
  boxId,
}) => {
  const [value, ...rest] = text?.split(/(?=[A-Za-z])/);
  const unitText = rest?.join('') || '';

  // Conditional formatting only if boxId matches
  const formatWithLightPercent = (content) => {
    if (
      (boxId === 'utilization' || boxId === 'compliance') &&
      content?.includes('%')
    ) {
      const [main, percent] = content.split('%');
      return (
        <>
          {main}
          <span className="light-percent">%</span>
        </>
      );
    }
    return content;
  };

  if (view === 'shrinked') {
    return (
      <div className="shrinked-row">
        <div className="shrinked-left">
          {icon}
          <span className="shrinked-header">{header}</span>
        </div>
        <div className="shrinked-right">
        <div className="inline-stat">
          {value1 && <span className="stat-value">{value1}</span>}
          {label && <span className="stat-label">{label}</span>}
        </div>
          <span className="primary-value">{formatWithLightPercent(value)}</span>
          <span className="unit-label">{unitText}</span>

          <div class="unique">
            <div className="unit-extra">{unit}</div>
            <div className="unit-extra2">{subunit}</div>
          </div>

          {unit2 && (
            <span className="unit2-extra">{formatWithLightPercent(unit2)}</span>
          )}
          {unit3 && <div className="unit3-extra">{unit3}</div>}
        </div>
      </div>
    );
  }

  if (view === 'normal') {
    return (
      <div className="normal-view">
        <div className="value-unit-row">
          <span className="primary-value">{formatWithLightPercent(value)}</span>
          <span className="unit-label">{unitText}</span>
          <div class="unique">
            <div className="unit-extra">{unit}</div>
            <div className="unit-extra2">{subunit}</div>
          </div>

          {unit2 && (
            <div className="unit2-extra">{formatWithLightPercent(unit2)}</div>
          )}
        </div>

        {extra && <div className="extra-info">{extra}</div>}
        {unit1 && <div className="sub-unit">{unit1}</div>}
        <div className="inline-stat">
          {value1 && <span className="stat-value">{value1}</span>}
          {label && <span className="stat-label">{label}</span>}
        </div>
      </div>
    );
  }

  return (
    <div className="expanded-view">
      <div className="value-unit-row">
        {unit3 && <div className="unit3-extra">{unit3}</div>}
        <span className="primary-value">{formatWithLightPercent(value)}</span>
        <span className="unit-label">{unitText}</span>
        {unit && <div className="unit-extra">{unit}</div>}

        {unit2 && (
          <div className="unit2-extra">{formatWithLightPercent(unit2)}</div>
        )}
      </div>

      {extra && <div className="extra-info">{extra}</div>}
      {unit1 && <div className="sub-unit">{unit1}</div>}

      <div className="inline-stat">
        {value1 && <span className="stat-value">{value1}</span>}
        {label && <span className="stat-label">{label}</span>}
      </div>
    </div>
  );
};

export default Insights;
