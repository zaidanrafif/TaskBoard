import React, { useState } from 'react';
import { Search, Filter, Users, Plus } from 'lucide-react';
import { teamMembers } from '../data/mockData';
import { TaskLabel, TeamMember } from '../types';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filterAssignee: string;
  onFilterAssigneeChange: (assigneeId: string) => void;
  filterLabel: string;
  onFilterLabelChange: (label: string) => void;
  filterDueDate: string;
  onFilterDueDateChange: (date: string) => void;
  onAddTask: () => void;
}

export function Header({
  searchTerm,
  onSearchChange,
  filterAssignee,
  onFilterAssigneeChange,
  filterLabel,
  onFilterLabelChange,
  filterDueDate,
  onFilterDueDateChange,
  onAddTask
}: HeaderProps) {
  const [showFilters, setShowFilters] = useState(false);

  const labels: TaskLabel[] = ['Feature', 'Bug', 'Issue', 'Undefined'];

  const hasActiveFilters = filterAssignee || filterLabel || filterDueDate;

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-900 mr-4">TaskBoard</h1>
          <div className="flex items-center -space-x-2">
            {teamMembers.slice(0, 5).map((member, index) => (
              <div key={member.id} className="relative">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full border-2 border-white"
                  title={member.name}
                />
              </div>
            ))}
            <div className="w-8 h-8 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-medium ml-2">
              +{teamMembers.length > 5 ? teamMembers.length - 5 : 0}
            </div>
          </div>
        </div>

        <button
          onClick={onAddTask}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </button>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center px-3 py-2 border rounded-lg transition-colors ${
            hasActiveFilters
              ? 'bg-blue-50 border-blue-200 text-blue-700'
              : 'border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filter
          {hasActiveFilters && (
            <span className="ml-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {[filterAssignee, filterLabel, filterDueDate].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Assignee Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="h-4 w-4 inline mr-1" />
                Assignee
              </label>
              <select
                value={filterAssignee}
                onChange={(e) => onFilterAssigneeChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All assignees</option>
                {teamMembers.map(member => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Label Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Label
              </label>
              <select
                value={filterLabel}
                onChange={(e) => onFilterLabelChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All labels</option>
                {labels.map(label => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Due Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Due Date
              </label>
              <input
                type="date"
                value={filterDueDate}
                onChange={(e) => onFilterDueDateChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => {
                  onFilterAssigneeChange('');
                  onFilterLabelChange('');
                  onFilterDueDateChange('');
                }}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}