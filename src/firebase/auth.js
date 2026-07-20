import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification,
  confirmPasswordReset,
  verifyPasswordResetCode,
  applyActionCode,
  checkActionCode
} from 'firebase/auth';
import { auth } from './config';
import { setDoc, doc, serverTimestamp, getDoc } from 'firebase/firestore';
import { db } from './config';
import toast from 'react-hot-toast';

// ============ LOGIN ============
export const loginUser = async (email, password) => {
  try {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Check if email is verified (optional - you can remove this if you don't want to enforce)
    // if (!user.emailVerified) {
    //   toast.warning('Please verify your email before logging in.');
    //   await signOut(auth);
    //   throw new Error('Email not verified');
    // }
    
    toast.success('Welcome back! 🎉');
    return user;
  } catch (error) {
    console.error('Login error:', error);
    let message = 'Login failed. Please try again.';
    
    switch (error.code) {
      case 'auth/user-not-found':
        message = 'No account found with this email.';
        break;
      case 'auth/wrong-password':
        message = 'Incorrect password. Please try again.';
        break;
      case 'auth/too-many-requests':
        message = 'Too many failed attempts. Please try again later.';
        break;
      case 'auth/invalid-email':
        message = 'Please enter a valid email address.';
        break;
      case 'auth/user-disabled':
        message = 'This account has been disabled. Please contact support.';
        break;
      case 'auth/network-request-failed':
        message = 'Network error. Please check your connection.';
        break;
      default:
        message = error.message || 'Login failed. Please try again.';
    }
    
    toast.error(message);
    throw new Error(message);
  }
};

// ============ REGISTER ============
export const registerUser = async (email, password, displayName, role = 'member') => {
  try {
    // Validation
    if (!email || !password || !displayName) {
      throw new Error('All fields are required');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    if (displayName.length < 2) {
      throw new Error('Display name must be at least 2 characters');
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update profile with display name
    await updateProfile(user, { displayName });
    
    // Send email verification
    await sendEmailVerification(user);
    toast.info('📧 Verification email sent! Please verify your email.');
    
    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: displayName,
      role: role,
      points: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      eventsAttended: [],
      skills: [],
      badges: [],
      branch: '',
      bio: '',
      photoURL: '',
      isEmailVerified: false
    });
    
    toast.success('Account created successfully! 🎉');
    toast.info('📧 Please check your email for verification link.');
    return user;
  } catch (error) {
    console.error('Registration error:', error);
    let message = 'Registration failed. Please try again.';
    
    switch (error.code) {
      case 'auth/email-already-in-use':
        message = 'This email is already registered. Please login instead.';
        break;
      case 'auth/weak-password':
        message = 'Password should be at least 6 characters.';
        break;
      case 'auth/invalid-email':
        message = 'Please enter a valid email address.';
        break;
      case 'auth/operation-not-allowed':
        message = 'Email/password accounts are not enabled. Please contact support.';
        break;
      case 'auth/network-request-failed':
        message = 'Network error. Please check your connection.';
        break;
      default:
        message = error.message || 'Registration failed. Please try again.';
    }
    
    toast.error(message);
    throw new Error(message);
  }
};

// ============ LOGOUT ============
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

// ============ RESET PASSWORD ============
export const resetPassword = async (email) => {
  try {
    if (!email) {
      throw new Error('Email is required');
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Please enter a valid email address');
    }
    
    await sendPasswordResetEmail(auth, email, {
      url: window.location.origin + '/login',
      handleCodeInApp: true
    });
    
    toast.success('📧 Password reset email sent! Check your inbox.');
    return true;
  } catch (error) {
    console.error('Password reset error:', error);
    let message = 'Failed to send reset email. Please try again.';
    
    switch (error.code) {
      case 'auth/user-not-found':
        message = 'No account found with this email address.';
        break;
      case 'auth/invalid-email':
        message = 'Please enter a valid email address.';
        break;
      case 'auth/too-many-requests':
        message = 'Too many requests. Please try again later.';
        break;
      case 'auth/network-request-failed':
        message = 'Network error. Please check your connection.';
        break;
      default:
        message = error.message || 'Failed to send reset email.';
    }
    
    toast.error(message);
    throw new Error(message);
  }
};

// ============ CONFIRM PASSWORD RESET ============
export const confirmResetPassword = async (oobCode, newPassword) => {
  try {
    if (!oobCode || !newPassword) {
      throw new Error('Invalid reset code or password');
    }
    if (newPassword.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    await confirmPasswordReset(auth, oobCode, newPassword);
    toast.success('✅ Password reset successfully! Please login.');
    return true;
  } catch (error) {
    console.error('Confirm password reset error:', error);
    let message = 'Failed to reset password.';
    
    switch (error.code) {
      case 'auth/expired-action-code':
        message = 'Reset link has expired. Please request a new one.';
        break;
      case 'auth/invalid-action-code':
        message = 'Invalid reset link. Please request a new one.';
        break;
      case 'auth/user-disabled':
        message = 'This account has been disabled.';
        break;
      case 'auth/weak-password':
        message = 'Password should be at least 6 characters.';
        break;
      default:
        message = error.message || 'Failed to reset password.';
    }
    
    toast.error(message);
    throw new Error(message);
  }
};

// ============ VERIFY RESET CODE ============
export const verifyResetCode = async (oobCode) => {
  try {
    const email = await verifyPasswordResetCode(auth, oobCode);
    return email;
  } catch (error) {
    console.error('Verify reset code error:', error);
    let message = 'Invalid or expired reset link.';
    
    switch (error.code) {
      case 'auth/expired-action-code':
        message = 'Reset link has expired. Please request a new one.';
        break;
      case 'auth/invalid-action-code':
        message = 'Invalid reset link. Please request a new one.';
        break;
      default:
        message = error.message || 'Invalid reset link.';
    }
    
    toast.error(message);
    throw new Error(message);
  }
};

// ============ VERIFY EMAIL ============
export const verifyEmail = async (oobCode) => {
  try {
    await applyActionCode(auth, oobCode);
    
    // Update user's email verification status in Firestore
    const user = auth.currentUser;
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, { isEmailVerified: true }, { merge: true });
    }
    
    toast.success('✅ Email verified successfully!');
    return true;
  } catch (error) {
    console.error('Email verification error:', error);
    let message = 'Failed to verify email.';
    
    switch (error.code) {
      case 'auth/expired-action-code':
        message = 'Verification link has expired. Please request a new one.';
        break;
      case 'auth/invalid-action-code':
        message = 'Invalid verification link. Please request a new one.';
        break;
      default:
        message = error.message || 'Failed to verify email.';
    }
    
    toast.error(message);
    throw new Error(message);
  }
};

// ============ RESEND VERIFICATION EMAIL ============
export const resendVerificationEmail = async () => {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('No user logged in');
    }
    if (user.emailVerified) {
      toast.info('Email is already verified.');
      return true;
    }
    
    await sendEmailVerification(user);
    toast.success('📧 Verification email resent! Check your inbox.');
    return true;
  } catch (error) {
    console.error('Resend verification error:', error);
    toast.error('Failed to resend verification email.');
    throw error;
  }
};

// ============ GET CURRENT USER ============
export const getCurrentUser = () => {
  return auth.currentUser;
};

// ============ CHECK IF USER IS VERIFIED ============
export const isEmailVerified = () => {
  const user = auth.currentUser;
  return user ? user.emailVerified : false;
};

// ============ UPDATE USER PROFILE ============
export const updateUserDisplayName = async (displayName) => {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('No user logged in');
    }
    
    await updateProfile(user, { displayName });
    
    // Update Firestore
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, { displayName, updatedAt: serverTimestamp() }, { merge: true });
    
    toast.success('Profile updated successfully!');
    return true;
  } catch (error) {
    console.error('Update display name error:', error);
    toast.error('Failed to update profile.');
    throw error;
  }
};