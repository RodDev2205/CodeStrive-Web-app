import { useState, useEffect } from 'react';
import Table from '../../components/table/Table';
import Modal from '../../components/modal/Modal';
import supabase from '../../api/supabaseClient';
import './Feedback.css';

function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const { data, error } = await supabase
          .from('feedback')
          .select('*')
          .order('id', { ascending: false });

        if (error) {
          console.error('Supabase fetch feedback error:', error);
          return;
        }

        if (!data) {
          setFeedbacks([]);
          return;
        }

        setFeedbacks(
          data.map((item) => ({
            id: item.id,
            name: item.name || 'Unknown User',
            role: item.role || 'N/A',
            type: item.type || '',
            rating: item.rating ?? 0,
            status: item.status || 'Pending',
            category: item.category || 'General',
            message: item.message || item.feedback || '',
            date: item.date || (item.created_at ? item.created_at.slice(0, 10) : ''),
          }))
        );
      } catch (err) {
        console.error('Unexpected fetch feedback exception:', err);
      }
    };

    fetchFeedbacks();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'reviewed': return '#10B981';
      case 'pending': return '#6B7280';
      default: return '#6B7280';
    }
  };

  const handleViewFeedback = (index) => {
    setSelectedFeedback(feedbacks[index]);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedFeedback(null);
  };

  return (
    <div className="feedback">
      <h1>Feedback</h1>

      <div className="feedback-table-section">
        <h2>All Feedback</h2>
        <Table
          headers={['ID', 'Name', 'Role', 'Type', 'Rating', 'Category', 'Status', 'Date']}
          data={feedbacks.map(fb => [
            fb.id,
            fb.name,
            fb.role || 'N/A',
            fb.type || 'feedback',
            `${fb.rating}/5 ⭐`,
            fb.category,
            <span style={{ color: getStatusColor(fb.status) }}>{fb.status}</span>,
            fb.date
          ])}
          onViewAction={handleViewFeedback}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Feedback Details"
      >
        {selectedFeedback && (
          <div className="modal-details">
            <div className="detail-row">
              <strong>ID:</strong> {selectedFeedback.id}
            </div>
            <div className="detail-row">
              <strong>Name:</strong> {selectedFeedback.name}
            </div>
            <div className="detail-row">
              <strong>Role:</strong> {selectedFeedback.role || 'N/A'}
            </div>
            <div className="detail-row">
              <strong>Type:</strong> {selectedFeedback.type || 'feedback'}
            </div>
            <div className="detail-row">
              <strong>Rating:</strong> {selectedFeedback.rating}/5 ⭐
            </div>
            <div className="detail-row">
              <strong>Category:</strong> {selectedFeedback.category}
            </div>
            <div className="detail-row">
              <strong>Status:</strong>
              <span style={{ color: getStatusColor(selectedFeedback.status) }}>
                {selectedFeedback.status}
              </span>
            </div>
            <div className="detail-row">
              <strong>Date:</strong> {selectedFeedback.date}
            </div>
            <div className="detail-row">
              <strong>Message:</strong>
              <p>{selectedFeedback.message}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Feedback;