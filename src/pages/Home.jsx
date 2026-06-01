import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from '../components/home/Header';
import SearchBar from '../components/home/SearchBar';
import Filters from '../components/home/Filters';
import Todos from '../components/home/Todos';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import './home.css';

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // Modal form state
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formStatus, setFormStatus] = useState('inprogress');

  // Fetch todos from backend
  const fetchTodos = useCallback(async () => {
    try {
      const res = await fetch('/api/todos/');
      if (res.ok) {
        const data = await res.json();
        setTodos(data);
      }
    } catch (err) {
      console.error('Failed to fetch todos:', err);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Counts for filter tabs
  const counts = useMemo(() => ({
    all: todos.length,
    completed: todos.filter((t) => t.status === 'completed').length,
    inprogress: todos.filter((t) => t.status === 'inprogress').length,
    archived: todos.filter((t) => t.status === 'archived').length,
  }), [todos]);

  // Filtered + searched list
  const filteredTodos = useMemo(() => {
    let list = todos;
    if (filter !== 'all') {
      list = list.filter((t) => t.status === filter);
    }
    const q = search.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [todos, filter, search]);

  // --- CRUD handlers ---
  const handleToggleStatus = async (todo) => {
    const newStatus = todo.status === 'completed' ? 'inprogress' : 'completed';
    try {
      await fetch(`/api/todos/${todo.id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...todo, status: newStatus }),
      });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleArchive = async (todo) => {
    try {
      await fetch(`/api/todos/${todo.id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...todo, status: 'archived' }),
      });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (todo) => {
    try {
      await fetch(`/api/todos/${todo.id}/`, { method: 'DELETE' });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setFormTitle(todo.title);
    setFormDesc(todo.description);
    setFormStatus(todo.status);
    setModalOpen(true);
  };

  const handleNewTask = () => {
    setEditingTodo(null);
    setFormTitle('');
    setFormDesc('');
    setFormStatus('inprogress');
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingTodo(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const payload = {
      title: formTitle.trim(),
      description: formDesc.trim(),
      status: formStatus,
    };

    try {
      if (editingTodo) {
        await fetch(`/api/todos/${editingTodo.id}/`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch('/api/todos/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      fetchTodos();
      handleCloseModal();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="home-page">
      <div className="home-content">
        <Header onNewTask={handleNewTask} completedCount={counts.completed} totalCount={counts.all} />
        <SearchBar search={search} setSearch={setSearch} />
        <Filters activeFilter={filter} setActiveFilter={setFilter} counts={counts} />
        <Todos
          todos={filteredTodos}
          onToggleStatus={handleToggleStatus}
          onArchive={handleArchive}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && handleCloseModal()}>
          <div className="modal-container">
            <div className="modal-header">
              <h2 className="modal-title">{editingTodo ? 'Edit Task' : 'New Task'}</h2>
              <button className="modal-close-btn" onClick={handleCloseModal}>
                <CloseRoundedIcon fontSize="small" />
              </button>
            </div>
            <form className="modal-form" onSubmit={handleSave}>
              <div className="modal-field">
                <label className="modal-label">Title</label>
                <input
                  className="modal-input"
                  type="text"
                  placeholder="What needs to be done?"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="modal-field">
                <label className="modal-label">Description</label>
                <textarea
                  className="modal-textarea"
                  placeholder="Add some details..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                />
              </div>
              <div className="modal-field">
                <label className="modal-label">Status</label>
                <select
                  className="modal-select"
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value)}
                >
                  <option value="inprogress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="modal-btn modal-btn-cancel" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="modal-btn modal-btn-save">
                  {editingTodo ? 'Save Changes' : 'Add Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
