import React, { useState } from 'react';
import { Header } from './components/Header';
import { Board } from './components/Board';
import { TaskModal } from './components/TaskModal';
import { AddTaskModal } from './components/AddTaskModal';
import { useToast } from './components/ToastContainer';
import { useTasks } from './hooks/useTasks';
import { Task, TaskStatus } from './types';

function App() {
  const {
    tasks,
    columns,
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
  } = useTasks();

  const { addToast, ToastContainer } = useToast();
  
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addTaskStatus, setAddTaskStatus] = useState<TaskStatus>('todo');

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleTaskSave = (taskData: Partial<Task>) => {
    if (selectedTask) {
      updateTask(selectedTask.id, taskData);
      addToast({
        type: 'success',
        title: 'Task Updated',
        message: `"${taskData.title || selectedTask.title}" has been updated successfully.`
      });
    }
  };

  const handleTaskDelete = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    deleteTask(taskId);
    addToast({
      type: 'success',
      title: 'Task Deleted',
      message: task ? `"${task.title}" has been deleted.` : 'Task has been deleted.'
    });
  };

  const handleAddTask = (status: TaskStatus = 'todo') => {
    setAddTaskStatus(status);
    setShowAddModal(true);
  };

  const handleAddTaskSave = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask = addTask({ ...taskData, status: addTaskStatus });
    addToast({
      type: 'success',
      title: 'Task Created',
      message: `"${newTask.title}" has been created successfully.`
    });
  };

  const handleTaskMove = (taskId: string, newStatus: TaskStatus) => {
    const task = tasks.find(t => t.id === taskId);
    moveTask(taskId, newStatus);
    
    if (task) {
      const statusNames = {
        todo: 'To Do',
        doing: 'Doing',
        review: 'Review',
        done: 'Done',
        rework: 'Rework'
      };
      
      addToast({
        type: 'success',
        title: 'Task Moved',
        message: `"${task.title}" moved to ${statusNames[newStatus]}.`
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filterAssignee={filterAssignee}
        onFilterAssigneeChange={setFilterAssignee}
        filterLabel={filterLabel}
        onFilterLabelChange={setFilterLabel}
        filterDueDate={filterDueDate}
        onFilterDueDateChange={setFilterDueDate}
        onAddTask={() => handleAddTask()}
      />

      <main className="px-6 py-4">
        <Board
          columns={columns}
          onTaskClick={handleTaskClick}
          onTaskMove={handleTaskMove}
          onAddTask={handleAddTask}
        />
      </main>

      {/* Task Details Modal */}
      <TaskModal
        task={selectedTask}
        isOpen={showTaskModal}
        onClose={() => {
          setShowTaskModal(false);
          setSelectedTask(null);
        }}
        onSave={handleTaskSave}
        onDelete={handleTaskDelete}
      />

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddTaskSave}
        initialStatus={addTaskStatus}
      />

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

export default App;