import React from 'react';

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'completed', label: 'Completed' },
  { key: 'inprogress', label: 'In Progress' },
  { key: 'archived', label: 'Archived' },
];

const Filters = ({ activeFilter, setActiveFilter, counts }) => {
  return (
    <div className="filter-tabs">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          className={`filter-tab ${activeFilter === tab.key ? 'filter-tab-active' : ''}`}
          onClick={() => setActiveFilter(tab.key)}
        >
          {tab.label}
          <span className="filter-tab-count">{counts[tab.key] || 0}</span>
        </button>
      ))}
    </div>
  );
};

export default Filters;
