import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getEvents, registerForEvent } from '../../firebase/firestore';
import { EVENT_TYPES, EVENT_STATUS } from '../../utils/constants';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaPlus, FaFilter, FaSearch, FaTimes } from 'react-icons/fa';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import EventCard from './EventCard';
import './EventList.css';

const EventList = () => {
  const { user, userData } = useAuth();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  
  const isAdmin = userData?.role === 'core_team' || userData?.role === 'admin';

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [events, searchTerm, filterType, filterStatus]);

  const loadEvents = async () => {
    setLoading(true);
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error loading events:', error);
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...events];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(event => event.type === filterType);
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(event => event.status === filterStatus);
    }

    setFilteredEvents(filtered);
  };

  const handleRegister = async (eventId) => {
    if (!user) {
      toast.error('Please login to register');
      return;
    }
    try {
      await registerForEvent(eventId, user.uid);
      await loadEvents(); // Refresh events
    } catch (error) {
      console.error('Error registering for event:', error);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterStatus('all');
  };

  const getStatusCount = (status) => {
    return events.filter(event => event.status === status).length;
  };

  if (loading) {
    return (
      <div className="events-loading">
        <div className="loading-spinner"></div>
        <p>Loading events...</p>
      </div>
    );
  }

  return (
    <div className="events-page">
      {/* Header */}
      <div className="events-header">
        <div className="header-content">
          <div className="header-left">
            <FaCalendar className="header-icon" />
            <div>
              <h1>Events</h1>
              <p>Discover and participate in GDGoC PSIT events</p>
            </div>
          </div>
          {isAdmin && (
            <Link to="/admin/create-event" className="create-event-btn">
              <FaPlus /> Create Event
            </Link>
          )}
        </div>

        {/* Stats */}
        <div className="event-stats">
          <div className="stat-item">
            <span className="stat-number">{events.length}</span>
            <span className="stat-label">Total Events</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{getStatusCount('upcoming')}</span>
            <span className="stat-label">Upcoming</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{getStatusCount('ongoing')}</span>
            <span className="stat-label">Ongoing</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{getStatusCount('completed')}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="search-filter-section">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search events by title, description, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm('')}>
                <FaTimes />
              </button>
            )}
          </div>
          
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="filters-section">
            <div className="filter-group">
              <label>Event Type</label>
              <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="all">All Types</option>
                {EVENT_TYPES.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Status</label>
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">All Status</option>
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {(filterType !== 'all' || filterStatus !== 'all') && (
              <button className="clear-filters-btn" onClick={clearFilters}>
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="no-events">
          <FaCalendar className="no-events-icon" />
          <h3>No Events Found</h3>
          <p>
            {searchTerm || filterType !== 'all' || filterStatus !== 'all'
              ? 'Try adjusting your search or filters'
              : 'No events have been created yet. Check back soon!'}
          </p>
          {isAdmin && (
            <Link to="/admin/create-event" className="create-first-btn">
              Create First Event
            </Link>
          )}
        </div>
      ) : (
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <EventCard 
              key={event.id} 
              event={event} 
              onRegister={handleRegister}
              isAdmin={isAdmin}
              userId={user?.uid}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default EventList;