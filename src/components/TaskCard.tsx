import React from 'react';
import { format } from 'date-fns';
import { Calendar, Paperclip, CheckSquare } from 'lucide-react';
import { Task } from '../types';
import { clsx } from 'clsx';

interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
  isDragging?: boolean;
}

export function TaskCard({ task, onClick, isDragging }: TaskCardProps) {
  const completedTasks = task.checklist.filter(item => item.completed).length;
  const totalTasks = task.checklist.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const labelColors = {
    Feature: 'bg-blue-100 text-blue-800 border-blue-200',
    Bug: 'bg-red-100 text-red-800 border-red-200',
    Issue: 'bg-orange-100 text-orange-800 border-orange-200',
    Undefined: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  const priorityColors = {
    Low: 'bg-green-500',
    Medium: 'bg-yellow-500',
    High: 'bg-orange-500',
    Urgent: 'bg-red-500'
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div
      className={clsx(
        'bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer transition-all duration-200',
        'hover:shadow-md hover:border-gray-300',
        isDragging && 'rotate-3 shadow-lg scale-105'
      )}
      onClick={() => onClick(task)}
    >
      {task.coverImage && (
        <div className="mb-3 -mx-4 -mt-4">
          <img
            src={task.coverImage}
            alt={task.title}
            className="w-full h-32 object-cover rounded-t-lg"
          />
        </div>
      )}

      <div className="flex items-center justify-between mb-2">
        <span
          className={clsx(
            'px-2 py-1 rounded text-xs font-medium border',
            labelColors[task.label]
          )}
        >
          {task.label}
        </span>
        <div
          className={clsx(
            'w-3 h-3 rounded-full',
            priorityColors[task.priority]
          )}
          title={`Priority: ${task.priority}`}
        />
      </div>

      <h3 className="font-medium text-gray-900 text-sm mb-2 line-clamp-2">
        {task.title}
      </h3>

      <p className="text-gray-600 text-xs mb-3 line-clamp-2">
        {task.description}
      </p>

      {task.checklist.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span className="flex items-center">
              <CheckSquare className="h-3 w-3 mr-1" />
              {completedTasks}/{totalTasks}
            </span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center text-xs text-gray-500">
          <Calendar className="h-3 w-3 mr-1" />
          <span className={clsx(isOverdue && 'text-red-600 font-medium')}>
            {format(new Date(task.dueDate), 'MMM d')}
          </span>
          {task.attachments.length > 0 && (
            <>
              <Paperclip className="h-3 w-3 ml-3 mr-1" />
              <span>{task.attachments.length}</span>
            </>
          )}
        </div>

        <div className="flex -space-x-2">
          {task.assignees.slice(0, 3).map((assignee) => (
            <div
              key={assignee.id}
              className="w-6 h-6 rounded-full border-2 border-white overflow-hidden bg-gray-200"
              title={assignee.name}
            >
              <img
                src={assignee.avatar}
                alt={assignee.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {task.assignees.length > 3 && (
            <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center">
              <span className="text-xs text-gray-600 font-medium">
                +{task.assignees.length - 3}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}