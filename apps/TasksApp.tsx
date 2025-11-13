
import React, { useState, useCallback } from 'react';

interface Task {
  id: number;
  content: string;
}

interface Columns {
  todo: Task[];
  inprogress: Task[];
  done: Task[];
}

const TasksApp: React.FC = () => {
  const [tasks, setTasks] = useState<Columns>({
    todo: [
      { id: 1, content: 'Design the new dashboard UI' },
      { id: 2, content: 'Integrate the Gemini API for briefings' },
    ],
    inprogress: [{ id: 3, content: 'Develop the sidebar navigation' }],
    done: [
      { id: 4, content: 'Setup the initial project structure' },
      { id: 5, content: 'Configure Tailwind CSS' },
    ],
  });
  const [newTaskContent, setNewTaskContent] = useState('');

  const handleAddTask = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskContent.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      content: newTaskContent,
    };

    setTasks((prevTasks) => ({
      ...prevTasks,
      todo: [...prevTasks.todo, newTask],
    }));
    setNewTaskContent('');
  }, [newTaskContent]);

  const columnTitles: Record<keyof Columns, string> = {
    todo: 'To-Do',
    inprogress: 'In Progress',
    done: 'Done',
  };

  const columnColors: Record<keyof Columns, string> = {
    todo: 'border-blue-500',
    inprogress: 'border-yellow-500',
    done: 'border-green-500',
  };

  return (
    <div className="space-y-6">
       <div>
        <h2 className="text-2xl font-bold text-text-main">Your Task Board</h2>
        <p className="text-text-secondary mt-1">Organize your projects and track progress.</p>
      </div>

       <form onSubmit={handleAddTask} className="flex gap-2 mb-8">
        <input
          type="text"
          value={newTaskContent}
          onChange={(e) => setNewTaskContent(e.target.value)}
          placeholder="Add a new task to 'To-Do'..."
          className="flex-1 p-2 bg-background text-text-main rounded-md border border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent transition"
        />
        <button
          type="submit"
          className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
          disabled={!newTaskContent.trim()}
        >
          Add Task
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(Object.keys(tasks) as Array<keyof Columns>).map((columnId) => (
          <div key={columnId} className="bg-card rounded-lg border border-border flex flex-col">
            <div className={`p-4 border-b-4 ${columnColors[columnId]}`}>
              <h3 className="font-semibold text-text-main">{columnTitles[columnId]}</h3>
            </div>
            <div className="p-4 space-y-3 flex-grow">
              {tasks[columnId].length > 0 ? (
                tasks[columnId].map((task) => (
                  <div key={task.id} className="bg-background p-3 rounded-md border border-border shadow-sm">
                    <p className="text-text-secondary">{task.content}</p>
                  </div>
                ))
              ) : (
                <div className="text-center text-text-secondary py-4">
                  <p>No tasks here.</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksApp;
