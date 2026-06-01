import React from 'react';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArchiveRoundedIcon from '@mui/icons-material/ArchiveRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';

const Todos = ({ todos, onToggleStatus, onArchive, onEdit, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        No tasks found
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div key={todo.id} className={`todo-card status-${todo.status}`}>
          <button
            className={`status-circle ${todo.status}`}
            onClick={() => onToggleStatus(todo)}
            title="Toggle status"
          >
            {todo.status === 'completed' && (
              <CheckRoundedIcon className="check-icon" />
            )}
          </button>

          <div className="todo-card-content">
            <div className="todo-card-title">{todo.title}</div>
            <div className="todo-card-desc">{todo.description}</div>
          </div>

          <div className="todo-card-actions">
            <button className="card-action-btn" onClick={() => onArchive(todo)} title="Archive">
              <ArchiveRoundedIcon />
            </button>
            <button className="card-action-btn" onClick={() => onEdit(todo)} title="Edit">
              <EditRoundedIcon />
            </button>
            <button className="card-action-btn" onClick={() => onDelete(todo)} title="Delete">
              <DeleteRoundedIcon />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Todos;
