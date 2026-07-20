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
  arrayRemove
} from 'firebase/firestore';
import { db } from './config';
import toast from 'react-hot-toast';

// ============ EVENTS ============
export const createEvent = async (eventData) => {
  try {
    const docRef = await addDoc(collection(db, 'events'), {
      ...eventData,
      createdAt: serverTimestamp(),
      attendees: [],
      status: 'upcoming'
    });
    toast.success('Event created successfully!');
    return docRef.id;
  } catch (error) {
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
    toast.error('Failed to load events');
    throw error;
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
    toast.error('Failed to load event');
    throw error;
  }
};

export const updateEvent = async (eventId, eventData) => {
  try {
    const docRef = doc(db, 'events', eventId);
    await updateDoc(docRef, eventData);
    toast.success('Event updated successfully!');
  } catch (error) {
    toast.error('Failed to update event');
    throw error;
  }
};

export const deleteEvent = async (eventId) => {
  try {
    await deleteDoc(doc(db, 'events', eventId));
    toast.success('Event deleted successfully!');
  } catch (error) {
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
    toast.success('Registered for event! 🎉');
  } catch (error) {
    toast.error('Failed to register');
    throw error;
  }
};

// ============ USERS ============
export const getUsers = async () => {
  try {
    const snapshot = await getDocs(collection(db, 'users'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    toast.error('Failed to load users');
    throw error;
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
    toast.error('Failed to load user');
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
    }
  } catch (error) {
    toast.error('Failed to update points');
    throw error;
  }
};

// ============ ANNOUNCEMENTS ============
export const createAnnouncement = async (announcementData) => {
  try {
    const docRef = await addDoc(collection(db, 'announcements'), {
      ...announcementData,
      createdAt: serverTimestamp()
    });
    toast.success('Announcement posted!');
    return docRef.id;
  } catch (error) {
    toast.error('Failed to post announcement');
    throw error;
  }
};

export const getAnnouncements = async () => {
  try {
    const announcementsQuery = query(
      collection(db, 'announcements'), 
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const snapshot = await getDocs(announcementsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    toast.error('Failed to load announcements');
    throw error;
  }
};