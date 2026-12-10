import { useState } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Button, Select, Badge } from '../common';
import { courseCategories } from '../../data/constants';

export default function CourseFilters({ onFilterChange, initialFilters = {} }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialFilters.search || '');
  const [selectedCategories, setSelectedCategories] = useState(initialFilters.categories || []);
  const [selectedLevels, setSelectedLevels] = useState(initialFilters.levels || []);
  const [selectedMode, setSelectedMode] = useState(initialFilters.mode || '');
  const [selectedDuration, setSelectedDuration] = useState(initialFilters.duration || '');

  const levels = ['Beginner', 'Beginner to Intermediate', 'Intermediate', 'Advanced'];
  const modes = ['Offline Classroom', 'Online', 'Hybrid'];
  const durations = ['1-2 Months', '3-4 Months', '4-6 Months', '6+ Months'];

  const activeFiltersCount = 
    selectedCategories.length + 
    selectedLevels.length + 
    (selectedMode ? 1 : 0) + 
    (selectedDuration ? 1 : 0);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryToggle = (categoryId) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleLevelToggle = (level) => {
    setSelectedLevels(prev => 
      prev.includes(level) 
        ? prev.filter(l => l !== level)
        : [...prev, level]
    );
  };

  const handleClearAll = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSelectedMode('');
    setSelectedDuration('');
    onFilterChange({});
  };

  const applyFilters = () => {
    const filters = {
      search: searchQuery,
      categories: selectedCategories,
      levels: selectedLevels,
      mode: selectedMode,
      duration: selectedDuration,
    };
    onFilterChange(filters);
    setIsExpanded(false);
  };

  const renderFilterTags = () => {
    const tags = [];
    
    if (searchQuery) {
      tags.push(<Badge key="search" variant="primary" onRemove={() => setSearchQuery('')}>{searchQuery}</Badge>);
    }
    
    selectedCategories.forEach(catId => {
      const cat = courseCategories.find(c => c.id === catId);
      tags.push(<Badge key={catId} variant="blue" onRemove={() => handleCategoryToggle(catId)}>{cat?.name || catId}</Badge>);
    });
    
    selectedLevels.forEach(level => {
      tags.push(<Badge key={level} variant="green" onRemove={() => handleLevelToggle(level)}>{level}</Badge>);
    });
    
    if (selectedMode) {
      tags.push(<Badge key="mode" variant="pink" onRemove={() => setSelectedMode('')}>{selectedMode}</Badge>);
    }
    
    if (selectedDuration) {
      tags.push(<Badge key="duration" variant="yellow" onRemove={() => setSelectedDuration('')}>{selectedDuration}</Badge>);
    }
    
    return tags;
  };

  return (
    <div className="bg-white rounded-2xl border border-progix-navy/10 shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-progix-navy flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5" />
          Filters
          {activeFiltersCount > 0 && (
            <Badge variant="primary" size="sm">{activeFiltersCount}</Badge>
          )}
        </h3>
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="md:hidden btn-secondary text-sm"
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {renderFilterTags()}
          {activeFiltersCount > 1 && (
            <Button variant="ghost" size="sm" onClick={handleClearAll}>
              Clear All
            </Button>
          )}
        </div>
      )}

      <div className={`${isExpanded ? 'block' : 'hidden'} md:block space-y-6`}>
        <div>
          <label htmlFor="course-search" className="label-field">Search Courses</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-progix-muted" />
            <input
              id="course-search"
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search by course name, technology..."
              className="input-field pl-10"
            />
          </div>
        </div>

        <div>
          <label className="label-field">Categories</label>
          <div className="flex flex-wrap gap-2">
            {courseCategories.map(category => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryToggle(category.id)}
                className={`badge px-3 py-1.5 transition-all ${
                  selectedCategories.includes(category.id)
                    ? 'bg-progix-purple text-white'
                    : 'bg-progix-navy/5 text-progix-navy/70 hover:bg-progix-purple/10 hover:text-progix-purple'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label-field">Skill Level</label>
          <div className="flex flex-wrap gap-2">
            {levels.map(level => (
              <button
                key={level}
                type="button"
                onClick={() => handleLevelToggle(level)}
                className={`badge px-3 py-1.5 transition-all ${
                  selectedLevels.includes(level)
                    ? 'bg-progix-blue text-white'
                    : 'bg-progix-navy/5 text-progix-navy/70 hover:bg-progix-blue/10 hover:text-progix-blue'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Select
              label="Training Mode"
              options={modes.map(m => ({ value: m, label: m }))}
              placeholder="All Modes"
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
            />
          </div>
          <div>
            <Select
              label="Duration Range"
              options={durations.map(d => ({ value: d, label: d }))}
              placeholder="All Durations"
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-progix-navy/10">
          <Button variant="secondary" onClick={handleClearAll} className="flex-1">
            Clear Filters
          </Button>
          <Button variant="primary" onClick={applyFilters} className="flex-1">
            <Filter className="w-4 h-4 mr-2" />
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
}
