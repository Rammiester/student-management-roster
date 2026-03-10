import React from 'react';
import { Edit2, Trash2, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StudentTable = ({ students, onEdit, onDelete, loading }) => {
  if (loading) {
    return (
      <div className="glass-card glass animate-fade-in" style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="glass-card glass animate-fade-in" style={{ textAlign: 'center', padding: '4rem' }}>
        <User size={64} style={{ color: 'var(--text-secondary)', opacity: 0.3, marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--text-secondary)' }}>No data yet</h3>
        <p style={{ color: 'var(--text-secondary)', opacity: 0.6 }}>Try adding some students to the list.</p>
      </div>
    );
  }

  return (
    <div className="glass-card glass animate-fade-in" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {students.map((student) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                >
                  <td>
                    <div style={{ fontWeight: 600 }}>{student.name}</div>
                  </td>
                  <td>
                    <div style={{ color: 'var(--text-secondary)' }}>{student.email}</div>
                  </td>
                  <td>
                    <span className="glass" style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>
                      {student.age}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '0.5rem' }}
                        onClick={() => onEdit(student)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        className="btn btn-danger" 
                        style={{ padding: '0.5rem' }}
                        onClick={() => onDelete(student.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
