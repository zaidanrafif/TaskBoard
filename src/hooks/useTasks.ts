import { useState, useCallback } from 'react';
import { Task, TaskStatus, Column } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { mockTasks } from '../data/mockData';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('kanban-tasks', mockTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAssignee, setFilterAssignee] = useState<string>('');
  const [filterLabel, setFilterLabel] = useState<string>('');
  const [filterDueDate, setFilterDueDate] = useState<string>('');

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAssignee = !filterAssignee || 
                           task.assignees.some(assignee => assignee.id === filterAssignee);
    
    const matchesLabel = !filterLabel || task.label === filterLabel;
    
    const matchesDueDate = !filterDueDate || task.dueDate === filterDueDate;

    return matchesSearch && matchesAssignee && matchesLabel && matchesDueDate;
  });

  const getColumns = useCallback((): Column[] => {
    const statuses: TaskStatus[] = ['todo', 'doing', 'review', 'done', 'rework'];
    const titles = ['To Do', 'Doing', 'Review', 'Done', 'Rework'];

    return statuses.map((status, index) => ({
      id: status,
      title: titles[index],
      tasks: filteredTasks.filter(task => task.status === status)
    }));
  }, [filteredTasks]);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, [setTasks]);

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    ));
  }, [setTasks]);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }, [setTasks]);

  const moveTask = useCallback((taskId: string, newStatus: TaskStatus) => {
    updateTask(taskId, { status: newStatus });
  }, [updateTask]);

  return {
    tasks: filteredTasks,
    columns: getColumns(),
    searchTerm,
    setSearchTerm,
    filterAssignee,
    setFilterAssignee,
    filterLabel,
    setFilterLabel,
    filterDueDate,
    setFilterDueDate,
    addTask,
    updateTask,
    deleteTask,
    moveTask
  };
}