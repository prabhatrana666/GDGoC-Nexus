import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { auth } from './config';
import { setDoc, doc } from 'firebase/firestore';
import { db } from './config';
import toast from 'react-hot-toast';

export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    toast.success('Welcome back! 🎉');
    return userCredential.user;
  } catch (error) {
    toast.error(error.message);
    throw error;
  }
};

export const registerUser = async (email, password, displayName, role = 'member') => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    await updateProfile(user, { displayName });
    
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: displayName,
      role: role,
      points: 0,
      createdAt: new Date().toISOString(),
      eventsAttended: [],
      skills: [],
      badges: []
    });
    
    toast.success('Account created successfully! 🎉');
    return user;
  } catch (error) {
    toast.error(error.message);
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
    toast.success('Logged out successfully');
  } catch (error) {
    toast.error(error.message);
    throw error;
  }
};

export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    toast.success('Password reset email sent!');
  } catch (error) {
    toast.error(error.message);
    throw error;
  }
};