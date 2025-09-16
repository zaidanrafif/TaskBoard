import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import {
  X, Calendar, Tag, AlertCircle, Users, Paperclip, CheckSquare,
  Plus, Trash2, Upload, Image as ImageIcon
} from 'lucide-react';
import { Task, TaskLabel, TaskPriority, TeamMember, Checklist, Attachment } from '../types';
import { teamMembers } from '../data/mockData';
import { clsx } from 'clsx';

interface TaskModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
}

export function TaskModal({ task, isOpen, onClose, onSave, onDelete }: TaskModalProps) {
  const [formData, setFormData] = useState<Partial<Task>>({});
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [showAssigneeDropdown, setShowAssigneeDropdown] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData(task);
    }
  }, [task]);

  if (!isOpen || !task) return null;

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
      onClose();
    }
  };

  const addChecklistItem = () => {
    if (!newChecklistItem.trim()) return;

    const newItem: Checklist = {
      id: Date.now().toString(),
      text: newChecklistItem,
      completed: false
    };

    setFormData(prev => ({
      ...prev,
      checklist: [...(prev.checklist || []), newItem]
    }));
    setNewChecklistItem('');
  };

  const updateChecklistItem = (itemId: string, completed: boolean) => {
    setFormData(prev => ({
      ...prev,
      checklist: prev.checklist?.map(item =>
        item.id === itemId ? { ...item, completed } : item
      )
    }));
  };

  const removeChecklistItem = (itemId: string) => {
    setFormData(prev => ({
      ...prev,
      checklist: prev.checklist?.filter(item => item.id !== itemId)
    }));
  };

  const toggleAssignee = (member: TeamMember) => {
    const currentAssignees = formData.assignees || [];
    const isAssigned = currentAssignees.some(a => a.id === member.id);

    setFormData(prev => ({
      ...prev,
      assignees: isAssigned
        ? currentAssignees.filter(a => a.id !== member.id)
        : [...currentAssignees, member]
    }));
  };

  const addAttachment = () => {
    // Simulate file upload
    const newAttachment: Attachment = {
      id: Date.now().toString(),
      name: `document-${Date.now()}.pdf`,
      type: 'pdf',
      size: '2.1MB'
    };

    setFormData(prev => ({
      ...prev,
      attachments: [...(prev.attachments || []), newAttachment]
    }));
  };

  const removeAttachment = (attachmentId: string) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments?.filter(a => a.id !== attachmentId)
    }));
  };

  const completedTasks = formData.checklist?.filter(item => item.completed).length || 0;
  const totalTasks = formData.checklist?.length || 0;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-25 transition-opacity" onClick={onClose} />
        
        <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Task Details</h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDelete}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete task"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Cover Image */}
            {formData.coverImage && (
              <div className="relative">
                <img
                  src={formData.coverImage}
                  alt="Task cover"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  onClick={() => setFormData(prev => ({ ...prev, coverImage: undefined }))}
                  className="absolute top-2 right-2 p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Labels and Priority */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Tag className="h-4 w-4 inline mr-1" />
                    Label
                  </label>
                  <select
                    value={formData.label || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value as TaskLabel }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Feature">Feature</option>
                    <option value="Bug">Bug</option>
                    <option value="Issue">Issue</option>
                    <option value="Undefined">Undefined</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <AlertCircle className="h-4 w-4 inline mr-1" />
                    Priority
                  </label>
                  <select
                    value={formData.priority || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as TaskPriority }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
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
                    {formData.assignees?.length
                      ? `${formData.assignees.length} assignee(s) selected`
                      : 'Select assignees'
                    }
                  </button>

                  {showAssigneeDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                      {teamMembers.map(member => (
                        <label
                          key={member.id}
                          className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={formData.assignees?.some(a => a.id === member.id) || false}
                            onChange={() => toggleAssignee(member)}
                            className="mr-3"
                          />
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-8 h-8 rounded-full mr-3"
                          />
                          <span>{member.name}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Selected Assignees */}
                {formData.assignees && formData.assignees.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.assignees.map(assignee => (
                      <div
                        key={assignee.id}
                        className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm"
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
            </div>

            {/* Checklist */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  <CheckSquare className="h-4 w-4 inline mr-1" />
                  Checklist ({completedTasks}/{totalTasks})
                </label>
                {totalTasks > 0 && (
                  <span className="text-sm text-gray-500">{Math.round(progressPercentage)}%</span>
                )}
              </div>

              {totalTasks > 0 && (
                <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              )}

              <div className="space-y-2 mb-3">
                {formData.checklist?.map(item => (
                  <div key={item.id} className="flex items-center group">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={(e) => updateChecklistItem(item.id, e.target.checked)}
                      className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className={clsx(
                      'flex-1',
                      item.completed && 'line-through text-gray-500'
                    )}>
                      {item.text}
                    </span>
                    <button
                      onClick={() => removeChecklistItem(item.id)}
                      className="ml-2 opacity-0 group-hover:opacity-100 text-red-600 hover:bg-red-50 p-1 rounded transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newChecklistItem}
                  onChange={(e) => setNewChecklistItem(e.target.value)}
                  placeholder="Add checklist item..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyDown={(e) => e.key === 'Enter' && addChecklistItem()}
                />
                <button
                  onClick={addChecklistItem}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Attachments */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  <Paperclip className="h-4 w-4 inline mr-1" />
                  Attachments ({formData.attachments?.length || 0})
                </label>
                <button
                  onClick={addAttachment}
                  className="text-sm text-blue-600 hover:text-blue-700 flex items-center"
                >
                  <Upload className="h-4 w-4 mr-1" />
                  Add file
                </button>
              </div>

              {formData.attachments && formData.attachments.length > 0 && (
                <div className="space-y-2">
                  {formData.attachments.map(attachment => (
                    <div key={attachment.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg group">
                      <div className="flex items-center">
                        <Paperclip className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm">{attachment.name}</span>
                        <span className="text-xs text-gray-500 ml-2">({attachment.size})</span>
                      </div>
                      <button
                        onClick={() => removeAttachment(attachment.id)}
                        className="opacity-0 group-hover:opacity-100 text-red-600 hover:bg-red-50 p-1 rounded transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cover Image Upload */}
            {!formData.coverImage && (
              <div>
                <button
                  onClick={() => {
                    // Simulate image upload
                    const images = [
                      'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
                      'https://images.pexels.com/photos/4439901/pexels-photo-4439901.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
                      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&dpr=2',
                      'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=00&h=200&dpr=1',
                      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&dpr=1'
                    ];
                    const randomImage = images[Math.floor(Math.random() * images.length)];
                    setFormData(prev => ({ ...prev, coverImage: randomImage }));
                  }}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                >
                  <ImageIcon className="h-4 w-4 mr-1" />
                  Add cover image
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4">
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
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}