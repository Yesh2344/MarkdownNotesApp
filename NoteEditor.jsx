# Minor edit
import React, { useState } from 'react';
import markdownParser from './markdownParser';

const NoteEditor = ({ note, onSave }) => {
  const [markdownText, setMarkdownText] = useState(note.text);

  const handleSave = () => {
    const parsedHtml = markdownParser(markdownText);
    onSave({ ...note, text: markdownText, html: parsedHtml });
  };

  return (
    <div>
      <textarea value={markdownText} onChange={(e) => setMarkdownText(e.target.value)} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default NoteEditor;