import { useState, useEffect } from 'react';
import Table from '../../components/table/Table';
import Modal from '../../components/modal/Modal';
import './BugReport.css';

function BugReport() {
  const [bugs, setBugs] = useState([]);
  const [selectedBug, setSelectedBug] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setBugs([
      {
        id: 1,
        title: 'Login button not working',
        severity: 'High',
        status: 'Open',
        description: 'The login button does not respond when clicked on the main page.',
        steps: '1. Go to login page\n2. Enter credentials\n3. Click login button',
        expected: 'User should be logged in',
        actual: 'Nothing happens',
        date: '2024-01-15'
      },
      {
        id: 2,
        title: 'Page loads slowly',
        severity: 'Medium',
        status: 'In Progress',
        description: 'The dashboard page takes too long to load.',
        steps: '1. Navigate to dashboard\n2. Wait for page to load',
        expected: 'Page loads within 2 seconds',
        actual: 'Page takes 10+ seconds to load',
        date: '2024-01-14'
      },
      {
        id: 3,
        title: 'UI alignment issue',
        severity: 'Low',
        status: 'Resolved',
        description: 'Buttons are misaligned on mobile devices.',
        steps: '1. Open app on mobile\n2. Check button alignment',
        expected: 'Buttons are properly aligned',
        actual: 'Buttons overlap on small screens',
        date: '2024-01-13'
      },
    ]);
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
      case 'Resolved': return '#10B981';
      case 'In Progress': return '#F59E0B';
      case 'Open': return '#EF4444';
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
          headers={['ID', 'Title', 'Severity', 'Status', 'Date']}
          data={bugs.map(bug => [
            bug.id,
            bug.title,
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
              <strong>Title:</strong> {selectedBug.title}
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