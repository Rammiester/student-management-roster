import React, { useState, useEffect } from 'react';
import { Plus, Users, Search, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import ExportButton from './components/ExportButton';

const INITIAL_DATA = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', age: 20 },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', age: 22 },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', age: 19 },
];

function App() {
  const [students, setStudents] = useState(INITIAL_DATA);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = (formData) => {
    setLoading(true);
    setTimeout(() => {
      if (editingStudent) {
        setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...formData, id: s.id } : s));
      } else {
        setStudents(prev => [...prev, { ...formData, id: Date.now() }]);
      }
      setLoading(false);
      setIsFormOpen(false);
      setEditingStudent(null);
    }, 600);
  };

  const handleDelete = () => {
    setLoading(true);
    setTimeout(() => {
      setStudents(prev => prev.filter(s => s.id !== confirmDeleteId));
      setConfirmDeleteId(null);
      setLoading(false);
    }, 500);
  };

  const toggleModal = (student = null) => {
    setEditingStudent(student);
    setIsFormOpen(!isFormOpen);
  };

  return (
    <div className="app-container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <Users size={32} color="var(--primary)" />
            Class Roster
          </motion.h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Quickly manage and export your student list.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <ExportButton data={filtered} filename={searchTerm ? 'filtered_students' : 'students'} />
          <button className="btn btn-primary" onClick={() => toggleModal()}>
            <Plus size={18} />
            Add Student
          </button>
        </div>
      </header>

      <div className="glass glass-card" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Search size={20} color="var(--text-secondary)" />
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          className="input-field" 
          style={{ border: 'none', background: 'transparent', flex: 1, padding: '0.5rem' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Found {filteredStudents.length} results
          </span>
        )}
      </div>

      <StudentTable 
        students={filtered} 
        onEdit={toggleModal} 
        onDelete={setConfirmDeleteId} 
        loading={loading}
      />

      <StudentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleSave}
        initialData={editingStudent}
      />

      <AnimatePresence>
        {confirmDeleteId && (
          <div 
            className="modal-overlay" 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1100
            }}
          >
            <motion.div 
              className="glass glass-card"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}
            >
              <AlertCircle size={48} color="var(--error)" style={{ marginBottom: '1rem' }} />
              <h2 style={{ marginBottom: '0.5rem' }}>Confirm Delete</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Are you sure you want to remove this record?
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setConfirmDeleteId(null)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button onClick={handleDelete} className="btn btn-danger" style={{ flex: 1 }}>
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
