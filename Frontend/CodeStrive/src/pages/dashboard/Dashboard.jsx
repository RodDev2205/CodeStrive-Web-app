import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bug, MessageSquare, CheckCircle, AlertTriangle } from 'lucide-react';
import Table from '../../components/table/Table';
import Modal from '../../components/modal/Modal';
import supabase from '../../api/supabaseClient';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [bugs, setBugs] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch bugs (type = 'bug')
        const { data: bugsData, error: bugsError } = await supabase
          .from('feedback')
          .select('*')
          .eq('type', 'bug')
          .order('id', { ascending: false });

        if (bugsError) {
          console.error('Supabase fetch bugs error:', bugsError);
        } else if (bugsData) {
          setBugs(
            bugsData.map((item) => ({
              id: item.id,
              name: item.name || item.subject || 'Untitled Bug',
              role: item.role || 'N/A',
              type: item.type || 'bug',
              severity: item.severity || item.priority || 'Low',
              status: item.status || 'Open',
              description: item.message || item.description || item.details || '',
              steps: item.steps || item.reproduction_steps || '',
              expected: item.expected || '',
              actual: item.actual || '',
              date: item.date || (item.created_at ? item.created_at.slice(0, 10) : ''),
            }))
          );
        }

        // Fetch feedbacks (all from feedback table, or filter by type if needed)
        const { data: feedbacksData, error: feedbacksError } = await supabase
          .from('feedback')
          .select('*')
          .neq('type', 'bug')
          .order('id', { ascending: false });

        if (feedbacksError) {
          console.error('Supabase fetch feedbacks error:', feedbacksError);
        } else if (feedbacksData) {
          setFeedbacks(
            feedbacksData.map((item) => ({
              id: item.id,
              name: item.name || item.subject || 'Untitled Feedback',
              role: item.role || 'N/A',
              type: item.type || 'feedback',
              rating: item.rating ?? 0,
              status: item.status || 'Pending',
              category: item.category || 'General',
              message: item.message || item.feedback || '',
              date: item.date || (item.created_at ? item.created_at.slice(0, 10) : ''),
            }))
          );
        }
      } catch (err) {
        console.error('Unexpected fetch data exception:', err);
      }
    };

    fetchData();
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
    setSelectedItem(bugs.slice(0, 3)[index]);
    setModalType('bug');
    setIsModalOpen(true);
  };

  const handleViewFeedback = (index) => {
    setSelectedItem(feedbacks.slice(0, 3)[index]);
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
            <strong>Name:</strong> {selectedItem.name}
          </div>
          <div className="detail-row">
            <strong>Role:</strong> {selectedItem.role || 'N/A'}
          </div>
          <div className="detail-row">
            <strong>Type:</strong> {selectedItem.type || 'bug'}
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
            <strong>Name:</strong> {selectedItem.name}
          </div>
          <div className="detail-row">
            <strong>Role:</strong> {selectedItem.role || 'N/A'}
          </div>
          <div className="detail-row">
            <strong>Type:</strong> {selectedItem.type || 'feedback'}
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
          headers={['ID', 'Name', 'Role', 'Severity', 'Status']}
          data={bugs.slice(0, 3).map(bug => [
            bug.id,
            bug.name,
            bug.role || 'N/A',
            <span style={{ color: getSeverityColor(bug.severity) }}>{bug.severity}</span>,
            <span style={{ color: getStatusColor(bug.status) }}>{bug.status}</span>
          ])}
          onViewAction={handleViewBug}
        />
        <button
          onClick={() => navigate('/bug-report')}
          style={{
            marginTop: '16px',
            padding: '10px 16px',
            backgroundColor: '#3B82F6',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          View All Bug Reports
        </button>
      </div>

      <div className="dashboard-section">
        <h2>Feedback</h2>
        <Table
          headers={['ID', 'Name', 'Role', 'Rating', 'Status']}
          data={feedbacks.slice(0, 3).map(fb => [
            fb.id,
            fb.name,
            fb.role || 'N/A',
            `${fb.rating}/5 ⭐`,
            <span style={{ color: getStatusColor(fb.status) }}>{fb.status}</span>
          ])}
          onViewAction={handleViewFeedback}
        />
        <button
          onClick={() => navigate('/feedback')}
          style={{
            marginTop: '16px',
            padding: '10px 16px',
            backgroundColor: '#3B82F6',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          View All Feedback
        </button>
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