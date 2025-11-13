
import React, { useState } from 'react';

const NotesApp: React.FC = () => {
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to a backend or local storage.
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Reset after 2 seconds
    alert('Note saved!\n\n' + note);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-text-main mb-4">Scratchpad</h2>
      <p className="text-text-secondary mb-6">
        Use this space for your quick thoughts and reminders. Your notes are safe here.
      </p>
      <div className="bg-card p-4 rounded-lg border border-border shadow-lg">
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Start writing your note here..."
          className="w-full h-80 p-4 bg-background text-text-main rounded-md border border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent transition"
        />
        <div className="mt-4 flex justify-end items-center">
            {isSaved && <p className="text-green-400 mr-4 transition-opacity duration-300">Saved!</p>}
            <button
            onClick={handleSave}
            className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50"
            disabled={!note.trim()}
            >
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotesApp;
