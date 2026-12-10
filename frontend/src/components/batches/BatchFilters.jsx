import { Button, Select } from '../common';
import { batchFilters } from '../../data/constants';

export default function BatchFilters({ filters, onFilterChange, onClear }) {
  const { courses, months, modes } = batchFilters;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div className="flex flex-wrap gap-3">
        <Select
          label="Course"
          options={courses.map(c => ({ value: c, label: c }))}
          placeholder="All Courses"
          value={filters.course}
          onChange={(e) => onFilterChange({ ...filters, course: e.target.value })}
          className="w-56"
        />
        <Select
          label="Month"
          options={months.map(m => ({ value: m, label: m }))}
          placeholder="All Months"
          value={filters.month}
          onChange={(e) => onFilterChange({ ...filters, month: e.target.value })}
          className="w-56"
        />
        <Select
          label="Mode"
          options={modes.map(m => ({ value: m, label: m }))}
          placeholder="All Modes"
          value={filters.mode}
          onChange={(e) => onFilterChange({ ...filters, mode: e.target.value })}
          className="w-48"
        />
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={onClear}>
          Clear Filters
        </Button>
      </div>
    </div>
  );
}