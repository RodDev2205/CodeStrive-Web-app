import { useState, useEffect } from 'react';
import Table from '../../components/table/Table';
import Modal from '../../components/modal/Modal';
import './Feedback.css';

function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Mock data - in real app, fetch from API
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Reviewed': return '#10B981';
      case 'Pending': return '#F59E0B';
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
          headers={['ID', 'Title', 'Rating', 'Category', 'Status', 'Date']}
          data={feedbacks.map(fb => [
            fb.id,
            fb.title,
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
              <strong>Title:</strong> {selectedFeedback.title}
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