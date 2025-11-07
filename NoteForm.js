import React, { useState } from 'react';
import './NoteForm.css';

const NoteForm = ({ onSubmit }) => {
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content.trim());
      setContent('');
      setIsExpanded(false);
    }
  };

  return (
    <form className={`note-form ${isExpanded ? 'expanded' : ''}`} onSubmit={handleSubmit}>
      <textarea
        className="note-input"
        placeholder="记录你的碎片想法..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onFocus={() => setIsExpanded(true)}
        rows={isExpanded ? 4 : 2}
      />
      {isExpanded && (
        <div className="form-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setIsExpanded(false);
              setContent('');
            }}
          >
            取消
          </button>
          <button 
            type="submit" 
            className="submit-btn"
            disabled={!content.trim()}
          >
            保存想法
          </button>
        </div>
      )}
    </form>
  );
};

export default NoteForm;