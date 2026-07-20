import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc,
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp,
  arrayUnion,
  arrayRemove,
  setDoc
} from 'firebase/firestore';
import { db } from './config';
import toast from 'react-hot-toast';

// ============ USERS ============
export const createUserProfile = async (userId, userData) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error('Error creating user profile:', error);
    toast.error('Failed to create profile');
    throw error;
  }
};

export const getUsers = async () => {
  try {
    const usersRef = collection(db, 'users');
    const snapshot = await getDocs(usersRef);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching users:', error);
    toast.error('Failed to load users');
    return [];
  }
};

export const getUserById = async (userId) => {
  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error fetching user:', error);
    toast.error('Failed to load user');
    return null;
  }
};

export const updateUserProfile = async (userId, userData) => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, {
      ...userData,
      updatedAt: serverTimestamp()
    });
    toast.success('Profile updated successfully!');
    return true;
  } catch (error) {
    console.error('Error updating user:', error);
    toast.error('Failed to update profile');
    throw error;
  }
};

export const updateUserPoints = async (userId, pointsToAdd) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const currentPoints = userSnap.data().points || 0;
      await updateDoc(userRef, {
        points: currentPoints + pointsToAdd
      });
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating points:', error);
    toast.error('Failed to update points');
    throw error;
  }
};

export const addUserBadge = async (userId, badgeId) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      badges: arrayUnion(badgeId)
    });
    toast.success(`Badge earned! 🎉`);
    return true;
  } catch (error) {
    console.error('Error adding badge:', error);
    throw error;
  }
};

// ============ EVENTS ============
export const createEvent = async (eventData) => {
  try {
    const docRef = await addDoc(collection(db, 'events'), {
      ...eventData,
      createdAt: serverTimestamp(),
      createdBy: eventData.createdBy || null,
      attendees: [],
      status: eventData.status || 'upcoming'
    });
    toast.success('Event created successfully! 🎉');
    return docRef.id;
  } catch (error) {
    console.error('Error creating event:', error);
    toast.error('Failed to create event');
    throw error;
  }
};

export const getEvents = async () => {
  try {
    const eventsQuery = query(collection(db, 'events'), orderBy('date', 'asc'));
    const snapshot = await getDocs(eventsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching events:', error);
    toast.error('Failed to load events');
    return [];
  }
};

export const getUpcomingEvents = async () => {
  try {
    const eventsQuery = query(
      collection(db, 'events'), 
      where('status', '==', 'upcoming'),
      orderBy('date', 'asc')
    );
    const snapshot = await getDocs(eventsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching upcoming events:', error);
    return [];
  }
};

export const getEventById = async (eventId) => {
  try {
    const docRef = doc(db, 'events', eventId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error fetching event:', error);
    toast.error('Failed to load event');
    return null;
  }
};

export const updateEvent = async (eventId, eventData) => {
  try {
    const docRef = doc(db, 'events', eventId);
    await updateDoc(docRef, {
      ...eventData,
      updatedAt: serverTimestamp()
    });
    toast.success('Event updated successfully!');
    return true;
  } catch (error) {
    console.error('Error updating event:', error);
    toast.error('Failed to update event');
    throw error;
  }
};

export const deleteEvent = async (eventId) => {
  try {
    await deleteDoc(doc(db, 'events', eventId));
    toast.success('Event deleted successfully!');
    return true;
  } catch (error) {
    console.error('Error deleting event:', error);
    toast.error('Failed to delete event');
    throw error;
  }
};

export const registerForEvent = async (eventId, userId) => {
  try {
    const docRef = doc(db, 'events', eventId);
    await updateDoc(docRef, {
      attendees: arrayUnion(userId)
    });
    
    // Add points for registration
    await updateUserPoints(userId, 5);
    
    toast.success('Registered for event! 🎉');
    return true;
  } catch (error) {
    console.error('Error registering for event:', error);
    toast.error('Failed to register');
    throw error;
  }
};

export const unregisterFromEvent = async (eventId, userId) => {
  try {
    const docRef = doc(db, 'events', eventId);
    await updateDoc(docRef, {
      attendees: arrayRemove(userId)
    });
    toast.success('Unregistered from event');
    return true;
  } catch (error) {
    console.error('Error unregistering from event:', error);
    toast.error('Failed to unregister');
    throw error;
  }
};

// ============ ANNOUNCEMENTS ============
export const createAnnouncement = async (announcementData) => {
  try {
    const docRef = await addDoc(collection(db, 'announcements'), {
      ...announcementData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    toast.success('Announcement posted! 📢');
    return docRef.id;
  } catch (error) {
    console.error('Error creating announcement:', error);
    toast.error('Failed to post announcement');
    throw error;
  }
};

export const getAnnouncements = async () => {
  try {
    const announcementsQuery = query(
      collection(db, 'announcements'), 
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(announcementsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error fetching announcements:', error);
    toast.error('Failed to load announcements');
    return [];
  }
};

export const deleteAnnouncement = async (announcementId) => {
  try {
    await deleteDoc(doc(db, 'announcements', announcementId));
    toast.success('Announcement deleted');
    return true;
  } catch (error) {
    console.error('Error deleting announcement:', error);
    toast.error('Failed to delete announcement');
    throw error;
  }
};