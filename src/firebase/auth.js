import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { auth } from './config';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';
import toast from 'react-hot-toast';

export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    toast.success('Welcome back! 🎉');
    return userCredential.user;
  } catch (error) {
    console.error('Login error:', error);
    let message = 'Login failed. Please try again.';
    if (error.code === 'auth/user-not-found') {
      message = 'No account found with this email.';
    } else if (error.code === 'auth/wrong-password') {
      message = 'Incorrect password. Please try again.';
    } else if (error.code === 'auth/too-many-requests') {
      message = 'Too many failed attempts. Please try again later.';
    }
    toast.error(message);
    throw error;
  }
};

export const registerUser = async (email, password, displayName, role = 'member') => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update profile with display name
    await updateProfile(user, { displayName });
    
    // Send email verification
    await sendEmailVerification(user);
    toast.info('Verification email sent! Please verify your email.');
    
    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: displayName,
      role: role,
      points: 0,
      createdAt: serverTimestamp(),
      eventsAttended: [],
      skills: [],
      badges: [],
      branch: '',
      bio: ''
    });
    
    toast.success('Account created successfully! 🎉');
    return user;
  } catch (error) {
    console.error('Registration error:', error);
    let message = 'Registration failed. Please try again.';
    if (error.code === 'auth/email-already-in-use') {
      message = 'This email is already registered.';
    } else if (error.code === 'auth/weak-password') {
      message = 'Password should be at least 6 characters.';
    }
    toast.error(message);
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
    toast.success('Logged out successfully');
  } catch (error) {
    console.error('Logout error:', error);
    toast.error('Failed to logout. Please try again.');
    throw error;
  }
};

export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    toast.success('Password reset email sent! Check your inbox.');
  } catch (error) {
    console.error('Password reset error:', error);
    let message = 'Failed to send reset email.';
    if (error.code === 'auth/user-not-found') {
      message = 'No account found with this email.';
    }
    toast.error(message);
    throw error;
  }
};