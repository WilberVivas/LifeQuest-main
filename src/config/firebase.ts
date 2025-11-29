import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FIREBASE_API_KEY, FIREBASE_AUTH_DOMAIN, FIREBASE_PROJECT_ID, FIREBASE_STORAGE_BUCKET, FIREBASE_MESSAGING_SENDER_ID, FIREBASE_APP_ID, FIREBASE_MEASUREMENT_ID } from '@env';

// Firebase configuration
const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: FIREBASE_AUTH_DOMAIN,
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: FIREBASE_STORAGE_BUCKET,
  messagingSenderId: FIREBASE_MESSAGING_SENDER_ID,
  appId: FIREBASE_APP_ID,
  measurementId: FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// Initialize Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore
const db = getFirestore(app);

// Initialize Storage
const storage = getStorage(app);

// Firestore collections
const COLLECTIONS = {
  USERS: 'users',
  AVATAR_STATES: 'avatar_states',
  HABITS: 'habits',
  HABIT_COMPLETIONS: 'habit_completions',
  ECONOMY_BALANCE: 'economy_balance',
  TEMPTATION_USES: 'temptation_uses',
  ACHIEVEMENTS: 'achievements',
  PROGRESS: 'progress',
  STORE_ITEMS: 'store_items',
  TRANSACTIONS: 'transactions',
} as const;

// Firestore field paths
const FIELDS = {
  CREATED_AT: 'createdAt',
  UPDATED_AT: 'updatedAt',
  USER_ID: 'userId',
  HABIT_ID: 'habitId',
  COMPLETED_AT: 'completedAt',
  LEVEL: 'level',
  TOTAL_XP: 'totalXp',
  STREAK_DAYS: 'streakDays',
  GOLD: 'gold',
  TIME_TOKENS: 'timeTokens',
} as const;

// Firebase errors
const FIREBASE_ERRORS = {
  EMAIL_ALREADY_IN_USE: 'auth/email-already-in-use',
  INVALID_EMAIL: 'auth/invalid-email',
  OPERATION_NOT_ALLOWED: 'auth/operation-not-allowed',
  WEAK_PASSWORD: 'auth/weak-password',
  USER_DISABLED: 'auth/user-disabled',
  USER_NOT_FOUND: 'auth/user-not-found',
  WRONG_PASSWORD: 'auth/wrong-password',
  NETWORK_REQUEST_FAILED: 'auth/network-request-failed',
  TOO_MANY_REQUESTS: 'auth/too-many-requests',
  INTERNAL_ERROR: 'auth/internal-error',
  INVALID_CREDENTIAL: 'auth/invalid-credential',
  EXPIRED_ACTION_CODE: 'auth/expired-action-code',
  INVALID_ACTION_CODE: 'auth/invalid-action-code',
} as const;

export { app, auth, db, storage, COLLECTIONS, FIELDS, FIREBASE_ERRORS };