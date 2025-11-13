import React, { useState } from 'react';

const CodeApp: React.FC = () => {
  const [code, setCode] = useState<string>('// Your code here\nfunction greet() {\n  console.log("Hello, World!");\n}\ngreet();');
  const [language, setLanguage] = useState<string>('javascript');

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
       <div>
        <h2 className="text-2xl font-bold text-text-main">Code Playground</h2>
        <p className="text-text-secondary mt-1">
          A simple space to jot down and experiment with code snippets.
        </p>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-lg mt-8 flex flex-col">
        <div className="flex justify-end p-2 border-b border-border">
            <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-background text-text-secondary border border-gray-600 rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
            >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
            </select>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Write your code..."
          className="w-full h-96 p-4 bg-background text-text-main rounded-b-md focus:outline-none font-mono text-sm resize-none"
          spellCheck="false"
        />
      </div>
    </div>
  );
};

export default CodeApp;
