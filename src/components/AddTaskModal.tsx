import React, { useState } from 'react';
import { X, Calendar, Tag, AlertCircle, Users, Plus } from 'lucide-react';
import { TaskLabel, TaskPriority, TaskStatus, TeamMember, Task } from '../types';
import { teamMembers } from '../data/mockData';
import { clsx } from 'clsx';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialStatus: TaskStatus;
}

export function AddTaskModal({ isOpen, onClose, onSave, initialStatus }: AddTaskModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: initialStatus,
    assignees: [] as TeamMember[],
    dueDate: '',
    label: 'Feature' as TaskLabel,
    priority: 'Medium' as TaskPriority,
    checklist: [],
    attachments: [],
    coverImage: ''
  });
  
  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    if (!formData.dueDate) {
      alert('Please select a due date');
      return;
    }

    onSave(formData);
    onClose();
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      status: initialStatus,
      assignees: [],
      dueDate: '',
      label: 'Feature',
      priority: 'Medium',
      checklist: [],
      attachments: [],
      coverImage: ''
    });
  };

  const toggleAssignee = (member: TeamMember) => {
    const isAssigned = formData.assignees.some(a => a.id === member.id);
    setFormData(prev => ({
      ...prev,
      assignees: isAssigned
        ? prev.assignees.filter(a => a.id !== member.id)
        : [...prev.assignees, member]
    }));
  };

  const addCoverImage = () => {
    const images = [
      'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
      'https://images.pexels.com/photos/4439901/pexels-photo-4439901.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
      'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2'
    ];
    const randomImage = images[Math.floor(Math.random() * images.length)];
    setFormData(prev => ({ ...prev, coverImage: randomImage }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-25 transition-opacity" onClick={onClose} />
        
        <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl">
          {/* Header */}
          <div className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Create New Task</h2>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Cover Image */}
            {formData.coverImage && (
              <div className="relative">
                <img
                  src={formData.coverImage}
                  alt="Task cover"
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  onClick={() => setFormData(prev => ({ ...prev, coverImage: '' }))}
                  className="absolute top-2 right-2 p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Task Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter task title..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the task..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Label */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Tag className="h-4 w-4 inline mr-1" />
                  Label
                </label>
                <select
                  value={formData.label}
                  onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value as TaskLabel }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Feature">Feature</option>
                  <option value="Bug">Bug</option>
                  <option value="Issue">Issue</option>
                  <option value="Undefined">Undefined</option>
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <AlertCircle className="h-4 w-4 inline mr-1" />
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as TaskPriority }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Due Date *
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Assignees */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Users className="h-4 w-4 inline mr-1" />
                Assignees
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowAssigneeDropdown(!showAssigneeDropdown)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {formData.assignees.length
                    ? `${formData.assignees.length} assignee(s) selected`
                    : 'Select assignees'
                  }
                </button>

                {showAssigneeDropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {teamMembers.map(member => (
                      <label
                        key={member.id}
                        className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.assignees.some(a => a.id === member.id)}
                          onChange={() => toggleAssignee(member)}
                          className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-8 h-8 rounded-full mr-3"
                        />
                        <span className="text-sm">{member.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Selected Assignees */}
              {formData.assignees.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.assignees.map(assignee => (
                    <div
                      key={assignee.id}
                      className="flex items-center bg-blue-100 rounded-full px-3 py-1 text-sm"
                    >
                      <img
                        src={assignee.avatar}
                        alt={assignee.name}
                        className="w-5 h-5 rounded-full mr-2"
                      />
                      <span>{assignee.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add Cover Image Button */}
            {!formData.coverImage && (
              <div>
                <button
                  type="button"
                  onClick={addCoverImage}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add cover image
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4">
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}