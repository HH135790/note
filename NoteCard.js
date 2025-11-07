import React from 'react';
import './NoteCard.css';

const NoteCard = ({ note, isSelected, onSelect, onIntegrate, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  return (
    <div className={`note-card ${isSelected ? 'selected' : ''}`}>
      <div className="note-header">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="select-checkbox"
        />
        <span className="note-date">
          {formatDate(note.timestamp)}
        </span>
      </div>

      <div className="note-content">
        {note.content}
      </div>

      <div className="note-actions">
        {!note.isIntegrated && (
          <button
            className="action-btn integrate"
            onClick={() => onIntegrate(note.id)}
            title="使用AI整合这个想法"
          >
            🪄 AI整合
          </button>
        )}
        
        {note.isIntegrated && (
          <span className="integrated-badge">已整合</span>
        )}
        
        <button
          className="action-btn delete"
          onClick={() => onDelete(note.id)}
          title="删除想法"
        >
          删除
        </button>
      </div>
    </div>
  );
};

export default NoteCard;