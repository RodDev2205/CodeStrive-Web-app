import { useState, useEffect } from 'react';
import Table from '../../components/table/Table';
import Modal from '../../components/modal/Modal';
import supabase from '../../api/supabaseClient';
import './BugReport.css';

function BugReport() {
  const [bugs, setBugs] = useState([]);
  const [selectedBug, setSelectedBug] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const { data, error } = await supabase
          .from('feedback')
          .select('*')
          .eq('type', 'bug')
          .order('id', { ascending: false });

        if (error) {
          console.error('Supabase fetch bug report error:', error);
          return;
        }

        if (!data || data.length === 0) {
          setBugs([]);
          return;
        }

        setBugs(
          data.map((item) => ({
            id: item.id,
            name: item.name || item.name || 'Unknown User',
            role: item.role || 'N/A',
            severity: item.severity || item.priority || 'Low',
            status: item.status || 'Open',
            description: item.message || item.description || item.details || '',
            steps: item.steps || item.reproduction_steps || '',
            expected: item.expected || '',
            actual: item.actual || '',
            date: item.date || (item.created_at ? item.created_at.slice(0, 10) : ''),
          }))
        );
      } catch (err) {
        console.error('Unexpected fetch bug report exception:', err);
      }
    };

    fetchBugs();
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return '#EF4444';
      case 'Medium': return '#F59E0B';
      case 'Low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return '#10B981';
      case 'in progress': return '#F59E0B';
      case 'pending': return '#6B7280';
      default: return '#6B7280';
    }
  };

  const handleViewBug = (index) => {
    setSelectedBug(bugs[index]);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBug(null);
  };

  return (
    <div className="bug-report">
      <h1>Bug Reports</h1>

      <div className="bug-table-section">
        <Table
          headers={['ID', 'Name', 'Role', 'Type', 'Severity', 'Status', 'Date']}
          data={bugs.map(bug => [
            bug.id,
            bug.name,
            bug.role || 'N/A',
            bug.type || 'bug',
            <span style={{ color: getSeverityColor(bug.severity) }}>{bug.severity}</span>,
            <span style={{ color: getStatusColor(bug.status) }}>{bug.status}</span>,
            bug.date
          ])}
          onViewAction={handleViewBug}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Bug Report Details"
      >
        {selectedBug && (
          <div className="modal-details">
            <div className="detail-row">
              <strong>ID:</strong> {selectedBug.id}
            </div>
            <div className="detail-row">
              <strong>Name:</strong> {selectedBug.name}
            </div>
            <div className="detail-row">
              <strong>Role:</strong> {selectedBug.role || 'N/A'}
            </div>
            <div className="detail-row">
              <strong>Type:</strong> {selectedBug.type || 'bug'}
            </div>
            <div className="detail-row">
              <strong>Severity:</strong>
              <span style={{ color: getSeverityColor(selectedBug.severity) }}>
                {selectedBug.severity}
              </span>
            </div>
            <div className="detail-row">
              <strong>Status:</strong>
              <span style={{ color: getStatusColor(selectedBug.status) }}>
                {selectedBug.status}
              </span>
            </div>
            <div className="detail-row">
              <strong>Date:</strong> {selectedBug.date}
            </div>
            <div className="detail-row">
              <strong>Description:</strong>
              <p>{selectedBug.description}</p>
            </div>
            <div className="detail-row">
              <strong>Steps to Reproduce:</strong>
              <p style={{ whiteSpace: 'pre-line' }}>{selectedBug.steps}</p>
            </div>
            <div className="detail-row">
              <strong>Expected Behavior:</strong>
              <p>{selectedBug.expected}</p>
            </div>
            <div className="detail-row">
              <strong>Actual Behavior:</strong>
              <p>{selectedBug.actual}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default BugReport;