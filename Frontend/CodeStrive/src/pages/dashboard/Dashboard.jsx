import { useState, useEffect } from 'react';
import { Bug, MessageSquare, CheckCircle, AlertTriangle } from 'lucide-react';
import Table from '../../components/table/Table';
import Modal from '../../components/modal/Modal';
import './Dashboard.css';

function Dashboard() {
  const [bugs, setBugs] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState(null);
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
    setFeedbacks([
      {
        id: 1,
        title: 'Great user experience',
        rating: 5,
        status: 'Reviewed',
        category: 'General',
        message: 'The app is very intuitive and easy to use. Love the clean design!',
        date: '2024-01-15'
      },
      {
        id: 2,
        title: 'Need more features',
        rating: 3,
        status: 'Pending',
        category: 'Features',
        message: 'Would love to see more customization options and additional themes.',
        date: '2024-01-14'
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
      case 'Reviewed': return '#10B981';
      case 'Pending': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const handleViewBug = (index) => {
    setSelectedItem(bugs[index]);
    setModalType('bug');
    setIsModalOpen(true);
  };

  const handleViewFeedback = (index) => {
    setSelectedItem(feedbacks[index]);
    setModalType('feedback');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    setModalType(null);
  };

  const renderModalContent = () => {
    if (!selectedItem) return null;

    if (modalType === 'bug') {
      return (
        <div className="modal-details">
          <div className="detail-row">
            <strong>ID:</strong> {selectedItem.id}
          </div>
          <div className="detail-row">
            <strong>Title:</strong> {selectedItem.title}
          </div>
          <div className="detail-row">
            <strong>Severity:</strong>
            <span style={{ color: getSeverityColor(selectedItem.severity) }}>
              {selectedItem.severity}
            </span>
          </div>
          <div className="detail-row">
            <strong>Status:</strong>
            <span style={{ color: getStatusColor(selectedItem.status) }}>
              {selectedItem.status}
            </span>
          </div>
          <div className="detail-row">
            <strong>Date:</strong> {selectedItem.date}
          </div>
          <div className="detail-row">
            <strong>Description:</strong>
            <p>{selectedItem.description}</p>
          </div>
          <div className="detail-row">
            <strong>Steps to Reproduce:</strong>
            <p style={{ whiteSpace: 'pre-line' }}>{selectedItem.steps}</p>
          </div>
          <div className="detail-row">
            <strong>Expected Behavior:</strong>
            <p>{selectedItem.expected}</p>
          </div>
          <div className="detail-row">
            <strong>Actual Behavior:</strong>
            <p>{selectedItem.actual}</p>
          </div>
        </div>
      );
    } else if (modalType === 'feedback') {
      return (
        <div className="modal-details">
          <div className="detail-row">
            <strong>ID:</strong> {selectedItem.id}
          </div>
          <div className="detail-row">
            <strong>Title:</strong> {selectedItem.title}
          </div>
          <div className="detail-row">
            <strong>Rating:</strong> {selectedItem.rating}/5 ⭐
          </div>
          <div className="detail-row">
            <strong>Category:</strong> {selectedItem.category}
          </div>
          <div className="detail-row">
            <strong>Status:</strong>
            <span style={{ color: getStatusColor(selectedItem.status) }}>
              {selectedItem.status}
            </span>
          </div>
          <div className="detail-row">
            <strong>Date:</strong> {selectedItem.date}
          </div>
          <div className="detail-row">
            <strong>Message:</strong>
            <p>{selectedItem.message}</p>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="stats-cards">
        <div className="stat-card">
          <Bug size={24} />
          <div>
            <h3>{bugs.length}</h3>
            <p>Total Bugs</p>
          </div>
        </div>
        <div className="stat-card">
          <MessageSquare size={24} />
          <div>
            <h3>{feedbacks.length}</h3>
            <p>Total Feedback</p>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} />
          <div>
            <h3>{bugs.filter(b => b.status === 'Resolved').length}</h3>
            <p>Resolved Bugs</p>
          </div>
        </div>
        <div className="stat-card">
          <AlertTriangle size={24} />
          <div>
            <h3>{bugs.filter(b => b.status === 'Open').length}</h3>
            <p>Open Bugs</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Bug Reports</h2>
        <Table
          headers={['ID', 'Title', 'Severity', 'Status']}
          data={bugs.map(bug => [
            bug.id,
            bug.title,
            <span style={{ color: getSeverityColor(bug.severity) }}>{bug.severity}</span>,
            <span style={{ color: getStatusColor(bug.status) }}>{bug.status}</span>
          ])}
          onViewAction={handleViewBug}
        />
      </div>

      <div className="dashboard-section">
        <h2>Feedback</h2>
        <Table
          headers={['ID', 'Title', 'Rating', 'Status']}
          data={feedbacks.map(fb => [
            fb.id,
            fb.title,
            `${fb.rating}/5 ⭐`,
            <span style={{ color: getStatusColor(fb.status) }}>{fb.status}</span>
          ])}
          onViewAction={handleViewFeedback}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalType === 'bug' ? 'Bug Report Details' : 'Feedback Details'}
      >
        {renderModalContent()}
      </Modal>
    </div>
  );
}

export default Dashboard;