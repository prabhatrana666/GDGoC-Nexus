import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaClock, FaTag, FaEdit, FaTrash, FaCheck, FaUserPlus } from 'react-icons/fa';
import { format, isPast, isToday, isFuture } from 'date-fns';
import { EVENT_TYPES, EVENT_STATUS } from '../../utils/constants';
import toast from 'react-hot-toast';
import './EventCard.css';

const EventCard = ({ event, onRegister, isAdmin, userId }) => {
  const [isRegistered, setIsRegistered] = useState(
    event.attendees?.includes(userId) || false
  );
  const [isRegistering, setIsRegistering] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'status-upcoming';
      case 'ongoing':
        return 'status-ongoing';
      case 'completed':
        return 'status-completed';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-upcoming';
    }
  };

  const getTypeLabel = (type) => {
    const found = EVENT_TYPES.find(t => t.value === type);
    return found ? found.label : type;
  };

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const handleRegister = async () => {
    if (isRegistered) {
      toast.info('You are already registered for this event');
      return;
    }
    setIsRegistering(true);
    try {
      await onRegister(event.id);
      setIsRegistered(true);
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsRegistering(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'TBD';
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      return format(d, 'MMM dd, yyyy');
    } catch {
      return 'TBD';
    }
  };

  const formatTime = (date) => {
    if (!date) return '';
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      return format(d, 'hh:mm a');
    } catch {
      return '';
    }
  };

  const isEventPast = (date) => {
    if (!date) return false;
    try {
      const d = date.toDate ? date.toDate() : new Date(date);
      return isPast(d) && !isToday(d);
    } catch {
      return false;
    }
  };

  return (
    <div className={`event-card ${event.status}`}>
      {/* Status Badge */}
      <div className="event-status-badge">
        <span className={`status-badge ${getStatusColor(event.status)}`}>
          {getStatusLabel(event.status)}
        </span>
      </div>

      {/* Event Image/Icon */}
      <div className="event-image">
        {event.image ? (
          <img src={event.image} alt={event.title} />
        ) : (
          <div className="event-image-placeholder">
            <FaCalendar />
          </div>
        )}
      </div>

      {/* Event Content */}
      <div className="event-content">
        <div className="event-header">
          <h3 className="event-title">{event.title}</h3>
          <span className="event-type">{getTypeLabel(event.type)}</span>
        </div>

        <p className="event-description">
          {event.description?.substring(0, 120)}
          {event.description?.length > 120 && '...'}
        </p>

        <div className="event-details">
          <div className="detail-item">
            <FaCalendar className="detail-icon" />
            <span>{formatDate(event.date)}</span>
            {event.time && (
              <span className="detail-time">at {formatTime(event.time)}</span>
            )}
          </div>

          <div className="detail-item">
            <FaMapMarkerAlt className="detail-icon" />
            <span>{event.location || 'TBD'}</span>
          </div>

          <div className="detail-item">
            <FaUsers className="detail-icon" />
            <span>{event.attendees?.length || 0} registered</span>
          </div>

          {event.duration && (
            <div className="detail-item">
              <FaClock className="detail-icon" />
              <span>{event.duration}</span>
            </div>
          )}
        </div>

        {event.tags && event.tags.length > 0 && (
          <div className="event-tags">
            {event.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="tag">#{tag}</span>
            ))}
            {event.tags.length > 3 && (
              <span className="tag-more">+{event.tags.length - 3}</span>
            )}
          </div>
        )}

        <div className="event-actions">
          <button 
            className={`register-btn ${isRegistered ? 'registered' : ''}`}
            onClick={handleRegister}
            disabled={isRegistering || event.status === 'completed' || event.status === 'cancelled' || isEventPast(event.date)}
          >
            {isRegistering ? (
              'Registering...'
            ) : isRegistered ? (
              <>
                <FaCheck /> Registered
              </>
            ) : (
              <>
                <FaUserPlus /> Register
              </>
            )}
          </button>

          {isAdmin && (
            <div className="admin-actions">
              <Link to={`/admin/edit-event/${event.id}`} className="admin-btn edit-btn">
                <FaEdit />
              </Link>
              <button className="admin-btn delete-btn" onClick={() => toast.info('Delete functionality coming soon')}>
                <FaTrash />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Attendance Count Badge */}
      {event.attendees && event.attendees.length > 0 && (
        <div className="attendance-badge">
          <FaUsers />
          <span>{event.attendees.length}</span>
        </div>
      )}
    </div>
  );
};

export default EventCard;