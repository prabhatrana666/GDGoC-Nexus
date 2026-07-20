import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAnnouncements, createAnnouncement } from '../../firebase/firestore';
import { FaBullhorn, FaPlus, FaUser, FaCalendar, FaTag, FaTrash, FaEdit } from 'react-icons/fa';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import AnnouncementForm from './AnnouncementForm';
import './Announcements.css';

const Announcements = () => {
  const { userData } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);

  const isAdmin = userData?.role === 'core_team' || userData?.role === 'admin';

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const data = await getAnnouncements();
      setAnnouncements(data);
    } catch (error) {
      console.error('Error loading announcements:', error);
      toast.error('Failed to load announcements');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAnnouncement = async (announcementData) => {
    try {
      await createAnnouncement({
        ...announcementData,
        authorId: userData?.uid,
        authorName: userData?.displayName || 'Anonymous',
        authorRole: userData?.role || 'member'
      });
      await loadAnnouncements();
      setShowForm(false);
      toast.success('Announcement posted successfully! 🎉');
    } catch (error) {
      console.error('Error creating announcement:', error);
      toast.error('Failed to create announcement');
    }
  };

  const getTypeBadgeClass = (type) => {
    switch (type) {
      case 'important':
        return 'badge-important';
      case 'event':
        return 'badge-event';
      case 'achievement':
        return 'badge-achievement';
      case 'opportunity':
        return 'badge-opportunity';
      default:
        return 'badge-general';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'important':
        return '⚠️';
      case 'event':
        return '📅';
      case 'achievement':
        return '🏆';
      case 'opportunity':
        return '💼';
      default:
        return '📢';
    }
  };

  if (loading) {
    return (
      <div className="announcements-loading">
        <div className="loading-spinner"></div>
        <p>Loading announcements...</p>
      </div>
    );
  }

  return (
    <div className="announcements-page">
      {/* Header */}
      <div className="announcements-header">
        <div className="header-left">
          <FaBullhorn className="header-icon" />
          <div>
            <h1>Announcements</h1>
            <p>Stay updated with the latest news from GDGoC PSIT</p>
          </div>
        </div>
        {isAdmin && (
          <button 
            className="create-announcement-btn"
            onClick={() => {
              setEditingAnnouncement(null);
              setShowForm(true);
            }}
          >
            <FaPlus /> New Announcement
          </button>
        )}
      </div>

      {/* Announcement Form Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            <AnnouncementForm 
              onSubmit={handleCreateAnnouncement}
              onCancel={() => setShowForm(false)}
              editData={editingAnnouncement}
            />
          </div>
        </div>
      )}

      {/* Announcements List */}
      <div className="announcements-list">
        {announcements.length === 0 ? (
          <div className="no-announcements">
            <FaBullhorn className="no-announcements-icon" />
            <h3>No Announcements Yet</h3>
            <p>Check back later for updates from the GDGoC team!</p>
            {isAdmin && (
              <button 
                className="create-first-btn"
                onClick={() => setShowForm(true)}
              >
                Create First Announcement
              </button>
            )}
          </div>
        ) : (
          announcements.map((announcement) => (
            <div key={announcement.id} className="announcement-card">
              <div className="announcement-header">
                <div className="announcement-type">
                  <span className={`type-badge ${getTypeBadgeClass(announcement.type)}`}>
                    {getTypeIcon(announcement.type)} {announcement.type || 'general'}
                  </span>
                  <span className="announcement-date">
                    <FaCalendar /> {format(new Date(announcement.createdAt?.toDate?.() || announcement.createdAt), 'MMM dd, yyyy • hh:mm a')}
                  </span>
                </div>
                {isAdmin && (
                  <div className="announcement-actions">
                    <button className="action-btn edit-btn" title="Edit">
                      <FaEdit />
                    </button>
                    <button className="action-btn delete-btn" title="Delete">
                      <FaTrash />
                    </button>
                  </div>
                )}
              </div>

              <div className="announcement-body">
                <h2>{announcement.title}</h2>
                <p>{announcement.content}</p>
                {announcement.link && (
                  <a 
                    href={announcement.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="announcement-link"
                  >
                    Learn More →
                  </a>
                )}
              </div>

              <div className="announcement-footer">
                <div className="author-info">
                  <FaUser className="author-icon" />
                  <span className="author-name">{announcement.authorName}</span>
                  {announcement.authorRole && (
                    <span className="author-role">• {announcement.authorRole}</span>
                  )}
                </div>
                {announcement.tags && announcement.tags.length > 0 && (
                  <div className="announcement-tags">
                    <FaTag className="tag-icon" />
                    {announcement.tags.map((tag, index) => (
                      <span key={index} className="tag">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Announcements;