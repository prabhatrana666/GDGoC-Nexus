import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getUsers } from '../../firebase/firestore';
import { FaUsers, FaSearch, FaFilter, FaTimes, FaUserPlus, FaUserCheck, FaEnvelope, FaCode } from 'react-icons/fa';
import { AVAILABLE_SKILLS, USER_ROLES } from '../../utils/constants';
import toast from 'react-hot-toast';
import MemberCard from './MemberCard';
import './MemberDirectory.css';

const MemberDirectory = () => {
  const { userData } = useAuth();
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedRole, setSelectedRole] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [members, searchTerm, selectedSkills, selectedRole]);

  const loadMembers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setMembers(data);
    } catch (error) {
      console.error('Error loading members:', error);
      toast.error('Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...members];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(member =>
        member.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.branch?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Role filter
    if (selectedRole !== 'all') {
      filtered = filtered.filter(member => member.role === selectedRole);
    }

    // Skills filter
    if (selectedSkills.length > 0) {
      filtered = filtered.filter(member =>
        selectedSkills.every(skill => member.skills?.includes(skill))
      );
    }

    // Sort: Core team first, then by points
    filtered.sort((a, b) => {
      if (a.role === 'core_team' && b.role !== 'core_team') return -1;
      if (b.role === 'core_team' && a.role !== 'core_team') return 1;
      return (b.points || 0) - (a.points || 0);
    });

    setFilteredMembers(filtered);
  };

  const handleSkillToggle = (skill) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSkills([]);
    setSelectedRole('all');
  };

  const getRoleCount = (role) => {
    return members.filter(m => m.role === role).length;
  };

  if (loading) {
    return (
      <div className="members-loading">
        <div className="loading-spinner"></div>
        <p>Loading members...</p>
      </div>
    );
  }

  return (
    <div className="members-page">
      {/* Header */}
      <div className="members-header">
        <div className="header-left">
          <FaUsers className="header-icon" />
          <div>
            <h1>Member Directory</h1>
            <p>Connect with fellow GDGoC PSIT members</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">{members.length}</span>
            <span className="stat-label">Total Members</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{getRoleCount('core_team')}</span>
            <span className="stat-label">Core Team</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{getRoleCount('lead')}</span>
            <span className="stat-label">Leads</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {members.reduce((sum, m) => sum + (m.points || 0), 0)}
            </span>
            <span className="stat-label">Total Points</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="members-controls">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, email, or branch..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              <FaTimes />
            </button>
          )}
        </div>

        <div className="controls-right">
          <button 
            className={`filter-toggle ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              ⊞
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="filters-section">
          <div className="filter-group">
            <label>Role</label>
            <div className="role-filters">
              <button
                className={`role-filter-btn ${selectedRole === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedRole('all')}
              >
                All ({members.length})
              </button>
              <button
                className={`role-filter-btn ${selectedRole === 'core_team' ? 'active' : ''}`}
                onClick={() => setSelectedRole('core_team')}
              >
                Core Team ({getRoleCount('core_team')})
              </button>
              <button
                className={`role-filter-btn ${selectedRole === 'lead' ? 'active' : ''}`}
                onClick={() => setSelectedRole('lead')}
              >
                Leads ({getRoleCount('lead')})
              </button>
              <button
                className={`role-filter-btn ${selectedRole === 'member' ? 'active' : ''}`}
                onClick={() => setSelectedRole('member')}
              >
                Members ({getRoleCount('member')})
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label>Skills</label>
            <div className="skills-filters">
              {AVAILABLE_SKILLS.slice(0, 12).map(skill => (
                <button
                  key={skill}
                  className={`skill-filter-btn ${selectedSkills.includes(skill) ? 'active' : ''}`}
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          {(searchTerm || selectedSkills.length > 0 || selectedRole !== 'all') && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Members Grid/List */}
      {filteredMembers.length === 0 ? (
        <div className="no-members">
          <FaUsers className="no-members-icon" />
          <h3>No Members Found</h3>
          <p>
            {searchTerm || selectedSkills.length > 0 || selectedRole !== 'all'
              ? 'Try adjusting your search or filters'
              : 'No members have joined yet. Share the community!'}
          </p>
        </div>
      ) : (
        <div className={`members-container ${viewMode}`}>
          {filteredMembers.map((member) => (
            <MemberCard 
              key={member.id} 
              member={member} 
              viewMode={viewMode}
              isCurrentUser={member.uid === userData?.uid}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MemberDirectory;