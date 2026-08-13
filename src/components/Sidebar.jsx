import { useState } from 'react';
import FilterPanel from './FilterPanel';
import StatsChart from './StatsChart';
import EarthquakeList from './EarthquakeList';
import EarthquakeDetail from './EarthquakeDetail';

export default function Sidebar({ earthquakes, filters, setFilters, selectedEq, onSelect, className = '' }) {
  const [sort, setSort] = useState('time');

  return (
    <aside className={`w-full md:w-80 lg:w-96 shrink-0 flex flex-col border-l border-[#1a2444] bg-[#07090f] overflow-hidden ${className}`}>
      <FilterPanel filters={filters} setFilters={setFilters} />
      <StatsChart earthquakes={earthquakes} />
      <EarthquakeList
        earthquakes={earthquakes}
        selectedEq={selectedEq}
        onSelect={onSelect}
        sort={sort}
        setSort={setSort}
      />
      {selectedEq && (
        <EarthquakeDetail
          earthquake={selectedEq}
          onClose={() => onSelect(selectedEq)}
        />
      )}
    </aside>
  );
}
