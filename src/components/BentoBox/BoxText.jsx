import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as BiIcons from 'react-icons/bi';
import Insights from './Insights.jsx';

export default function BoxText({ type, data }) {
  const Icon = FaIcons[data.icon] || BiIcons[data.icon] || null;

  return (
    <div className="box-content">
      <div className={`box-text ${type}`}>
        {type !== 'shrinked' && data.header && (
          <div className="box-header">
            {Icon && <Icon className="box-icon" />} {data.header}
          </div>
        )}

        {data?.component && data?.component}
      </div>
    </div>
  );
}
