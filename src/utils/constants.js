// Application Constants for GDGoC ConnectHub

// ============ APP CONFIGURATION ============
export const APP_NAME = 'GDGoC ConnectHub';
export const APP_TAGLINE = 'Building the next generation of tech leaders';
export const APP_VERSION = '1.0.0';

// ============ ROUTES ============
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  EVENTS: '/events',
  MEMBERS: '/members',
  ANNOUNCEMENTS: '/announcements',
  LEADERBOARD: '/leaderboard',
  ADMIN: {
    CREATE_EVENT: '/admin/create-event',
    EDIT_EVENT: '/admin/edit-event/:id',
    MANAGE_MEMBERS: '/admin/members',
    SETTINGS: '/admin/settings'
  }
};

// ============ USER ROLES ============
export const USER_ROLES = {
  MEMBER: 'member',
  CORE_TEAM: 'core_team',
  LEAD: 'lead',
  ADMIN: 'admin'
};

// ============ EVENT STATUS ============
export const EVENT_STATUS = {
  UPCOMING: 'upcoming',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// ============ EVENT TYPES ============
export const EVENT_TYPES = [
  { value: 'workshop', label: 'Workshop' },
  { value: 'hackathon', label: 'Hackathon' },
  { value: 'seminar', label: 'Seminar' },
  { value: 'tech_talk', label: 'Tech Talk' },
  { value: 'competition', label: 'Competition' },
  { value: 'social', label: 'Social Event' },
  { value: 'meetup', label: 'Meetup' },
  { value: 'other', label: 'Other' }
];

// ============ SKILLS ============
export const AVAILABLE_SKILLS = [
  'React.js',
  'Angular',
  'Vue.js',
  'Next.js',
  'Node.js',
  'Python',
  'Java',
  'C++',
  'JavaScript',
  'TypeScript',
  'Firebase',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'GraphQL',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'Machine Learning',
  'AI',
  'Data Science',
  'UI/UX Design',
  'Figma',
  'Adobe XD',
  'Photoshop',
  'Video Editing',
  'Content Writing',
  'Public Speaking',
  'Leadership'
];

// ============ BADGES ============
export const BADGES = [
  { id: 'first_event', name: 'First Event', icon: '🎯', description: 'Attended your first GDGoC event' },
  { id: 'event_5', name: 'Event Enthusiast', icon: '🏆', description: 'Attended 5 events' },
  { id: 'event_10', name: 'Event Master', icon: '👑', description: 'Attended 10 events' },
  { id: 'core_member', name: 'Core Team', icon: '⭐', description: 'Member of GDGoC Core Team' },
  { id: 'hackathon_winner', name: 'Hackathon Winner', icon: '🥇', description: 'Won a GDGoC hackathon' },
  { id: 'contributor', name: 'Community Contributor', icon: '🤝', description: 'Made significant contributions to the community' },
  { id: 'speaker', name: 'Speaker', icon: '🎤', description: 'Delivered a talk at GDGoC event' },
  { id: 'mentor', name: 'Mentor', icon: '🧠', description: 'Mentored fellow members' }
];

// ============ POINTS SYSTEM ============
export const POINTS = {
  EVENT_ATTENDANCE: 10,
  EVENT_REGISTRATION: 5,
  SPEAKER: 50,
  CONTRIBUTOR: 30,
  HACKATHON_WINNER: 100,
  MENTOR: 40,
  BLOG_POST: 25,
  PROJECT_SHOWCASE: 35
};

// ============ FIREBASE COLLECTIONS ============
export const COLLECTIONS = {
  USERS: 'users',
  EVENTS: 'events',
  ANNOUNCEMENTS: 'announcements',
  REGISTRATIONS: 'registrations',
  BADGES: 'badges',
  SKILLS: 'skills'
};

// ============ FORM VALIDATION ============
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  DISPLAY_NAME_MIN: 2,
  DISPLAY_NAME_MAX: 30,
  EVENT_TITLE_MIN: 3,
  EVENT_TITLE_MAX: 100,
  EVENT_DESC_MIN: 10,
  EVENT_DESC_MAX: 1000
};

// ============ ERROR MESSAGES ============
export const ERROR_MESSAGES = {
  REQUIRED: 'This field is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  PASSWORD_WEAK: 'Password must be at least 6 characters',
  PASSWORD_MISMATCH: 'Passwords do not match',
  USER_NOT_FOUND: 'User not found',
  UNAUTHORIZED: 'You are not authorized to perform this action',
  EVENT_NOT_FOUND: 'Event not found',
  REGISTRATION_FAILED: 'Failed to register for event',
  NETWORK_ERROR: 'Network error. Please try again'
};

// ============ SUCCESS MESSAGES ============
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back! 🎉',
  REGISTER_SUCCESS: 'Account created successfully! 🎉',
  LOGOUT_SUCCESS: 'Logged out successfully',
  EVENT_CREATED: 'Event created successfully! 🎉',
  EVENT_UPDATED: 'Event updated successfully!',
  EVENT_DELETED: 'Event deleted successfully',
  REGISTRATION_SUCCESS: 'Registered for event! 🎉',
  ANNOUNCEMENT_POSTED: 'Announcement posted successfully!'
};

// ============ UI CONSTANTS ============
export const UI = {
  LOADING_TEXT: 'Loading...',
  DEFAULT_AVATAR: '👤',
  DEFAULT_EVENT_IMAGE: 'https://via.placeholder.com/400x200?text=GDGoC+Event',
  DATE_FORMAT: 'MMM dd, yyyy',
  TIME_FORMAT: 'hh:mm A',
  DATE_TIME_FORMAT: 'MMM dd, yyyy • hh:mm A'
};

// ============ PAGINATION ============
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  EVENTS_PER_PAGE: 6,
  MEMBERS_PER_PAGE: 12,
  ANNOUNCEMENTS_PER_PAGE: 5
};

// ============ SOCIAL LINKS ============
export const SOCIAL_LINKS = {
  INSTAGRAM: 'https://instagram.com/gdgoc_psit',
  TWITTER: 'https://twitter.com/gdgoc_psit',
  LINKEDIN: 'https://linkedin.com/company/gdgoc-psit',
  YOUTUBE: 'https://youtube.com/gdgoc_psit',
  GITHUB: 'https://github.com/gdgoc-psit'
};

// ============ FEATURES ============
export const FEATURES = {
  ENABLE_LEADERBOARD: true,
  ENABLE_BADGES: true,
  ENABLE_SKILLS: true,
  ENABLE_PARTNERSHIPS: true,
  ENABLE_NEWSLETTER: true
};

// ============ THEME ============
export const THEME = {
  COLORS: {
    primary: '#4285f4',
    primaryDark: '#3367d6',
    secondary: '#34a853',
    accent: '#ea4335',
    warning: '#fbbc04',
    dark: '#202124',
    gray: '#5f6368',
    lightGray: '#dadce0',
    white: '#ffffff'
  },
  BREAKPOINTS: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1200px'
  }
};

// ============ GDGoC INFO ============
export const GDGOC_INFO = {
  NAME: 'Google Developer Group on Campus PSIT',
  SHORT_NAME: 'GDGoC PSIT',
  DESCRIPTION: 'A student-led tech community at PSIT, Kanpur fostering innovation and learning',
  LOCATION: 'PSIT, Kanpur, Uttar Pradesh',
  EMAIL: 'gdgoc@psit.ac.in',
  FOUNDED: '2023',
  CHAPTER: 'PSIT'
};

// ============ REGISTRATION ============
export const REGISTRATION = {
  MAX_EVENTS_PER_USER: 20,
  MIN_POINTS_TO_ATTEND: 0,
  WAITING_LIST_ENABLED: true,
  WAITING_LIST_LIMIT: 10
};

// ============ ANNOUNCEMENT TYPES ============
export const ANNOUNCEMENT_TYPES = [
  { value: 'general', label: 'General' },
  { value: 'event', label: 'Event Update' },
  { value: 'important', label: 'Important' },
  { value: 'achievement', label: 'Achievement' },
  { value: 'opportunity', label: 'Opportunity' }
];