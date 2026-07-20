import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getEvents, getUsers, getAnnouncements } from '../../firebase/firestore';
import { 
  FaCalendar, 
  FaUsers, 
  FaBullhorn, 
  FaTrophy,
  FaArrowRight,
  FaUserGraduate,
  FaCode,
  FaRocket
} from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const { userData } = useAuth();
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalMembers: 0,
    totalAnnouncements: 0,
    upcomingEvents: 0
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [recentAnnouncements, setRecentAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const events = await getEvents();
        const users = await getUsers();
        const announcements = await getAnnouncements();

        const upcoming = events.filter(e => e.status === 'upcoming');
        const recent = events.slice(0, 3);
        const recentAnn = announcements.slice(0, 3);

        setStats({
          totalEvents: events.length,
          totalMembers: users.length,
          totalAnnouncements: announcements.length,
          upcomingEvents: upcoming.length
        });
        setRecentEvents(recent);
        setRecentAnnouncements(recentAnn);
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const statCards = [
    { 
      icon: <FaCalendar />, 
      label: 'Total Events', 
      value: stats.totalEvents,
      color: '#4285f4',
      link: '/events'
    },
    { 
      icon: <FaUsers />, 
      label: 'Members', 
      value: stats.totalMembers,
      color: '#34a853',
      link: '/members'
    },
    { 
      icon: <FaBullhorn />, 
      label: 'Announcements', 
      value: stats.totalAnnouncements,
      color: '#fbbc04',
      link: '/announcements'
    },
    { 
      icon: <FaTrophy />, 
      label: 'Upcoming Events', 
      value: stats.upcomingEvents,
      color: '#ea4335',
      link: '/events'
    }
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Welcome back, {userData?.displayName || 'Member'}! 👋</h1>
          <p>Here's what's happening in the GDGoC PSIT community</p>
        </div>
        <div className="welcome-actions">
          <Link to="/events" className="action-btn primary">
            View Events <FaArrowRight />
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <Link to={stat.link} key={index} className="stat-card">
            <div className="stat-icon" style={{ background: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <Link to="/events" className="action-card">
            <FaCalendar />
            <span>Browse Events</span>
          </Link>
          <Link to="/members" className="action-card">
            <FaUsers />
            <span>Member Directory</span>
          </Link>
          <Link to="/leaderboard" className="action-card">
            <FaTrophy />
            <span>Leaderboard</span>
          </Link>
          {userData?.role === 'core_team' && (
            <Link to="/admin/create-event" className="action-card admin">
              <FaRocket />
              <span>Create Event</span>
            </Link>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <div className="recent-events">
          <h2>Upcoming Events</h2>
          {recentEvents.length > 0 ? (
            recentEvents.map((event) => (
              <div key={event.id} className="activity-item">
                <div className="activity-icon">
                  <FaCalendar />
                </div>
                <div className="activity-info">
                  <h4>{event.title}</h4>
                  <p>{event.date} • {event.location}</p>
                </div>
                <Link to={`/events`} className="activity-link">
                  View
                </Link>
              </div>
            ))
          ) : (
            <p className="no-activity">No upcoming events</p>
          )}
        </div>

        <div className="recent-announcements">
          <h2>Recent Announcements</h2>
          {recentAnnouncements.length > 0 ? (
            recentAnnouncements.map((announcement) => (
              <div key={announcement.id} className="activity-item">
                <div className="activity-icon">
                  <FaBullhorn />
                </div>
                <div className="activity-info">
                  <h4>{announcement.title}</h4>
                  <p>{announcement.content?.substring(0, 60)}...</p>
                </div>
                <Link to={`/announcements`} className="activity-link">
                  Read
                </Link>
              </div>
            ))
          ) : (
            <p className="no-activity">No recent announcements</p>
          )}
        </div>
      </div>

      {/* GDGoC Values */}
      <div className="values-section">
        <h2>GDGoC PSIT Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <FaCode className="value-icon" />
            <h3>Innovation</h3>
            <p>Pushing boundaries with cutting-edge technology</p>
          </div>
          <div className="value-card">
            <FaUsers className="value-icon" />
            <h3>Community</h3>
            <p>Building a supportive and inclusive tech family</p>
          </div>
          <div className="value-card">
            <FaRocket className="value-icon" />
            <h3>Growth</h3>
            <p>Learning together and growing as developers</p>
          </div>
          <div className="value-card">
            <FaUserGraduate className="value-icon" />
            <h3>Excellence</h3>
            <p>Striving for the highest quality in everything</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;