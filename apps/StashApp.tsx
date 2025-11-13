
import React, { useState, useCallback } from 'react';

interface Link {
  id: number;
  title: string;
  url: string;
}

const StashApp: React.FC = () => {
  const [links, setLinks] = useState<Link[]>([
    { id: 1, title: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/' },
    { id: 2, title: 'React Docs (New)', url: 'https://react.dev/' },
    { id: 3, title: 'Google Gemini API', url: 'https://ai.google.dev/docs/gemini_api_overview'},
  ]);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  const handleAddLink = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    // Basic URL validation
    try {
      new URL(url);
    } catch (_) {
      alert('Please enter a valid URL.');
      return;
    }

    const newLink: Link = {
      id: Date.now(),
      title,
      url,
    };

    setLinks((prevLinks) => [newLink, ...prevLinks]);
    setTitle('');
    setUrl('');
  }, [title, url]);

  return (
    <div className="max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-text-main">Your Personal Stash</h2>
        <p className="text-text-secondary mt-1">Save and organize your favorite links in one place.</p>
      </div>

      <form onSubmit={handleAddLink} className="bg-card p-6 rounded-lg border border-border shadow-lg my-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Link Title"
            className="md:col-span-1 p-2 bg-background text-text-main rounded-md border border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent transition"
            required
          />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="md:col-span-2 p-2 bg-background text-text-main rounded-md border border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent transition"
            required
          />
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-hover transition-colors disabled:bg-gray-500"
            disabled={!title.trim() || !url.trim()}
          >
            Add Link
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-text-main border-b border-border pb-2">Saved Links</h3>
        {links.length > 0 ? (
          links.map((link) => (
            <div key={link.id} className="bg-card p-4 rounded-lg border border-border flex items-center justify-between animate-fade-in">
              <div>
                <h4 className="font-semibold text-text-main">{link.title}</h4>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline truncate"
                >
                  {link.url}
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-text-secondary py-8 bg-card rounded-lg border border-border">
            <p>Your stash is empty. Add a link to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StashApp;
