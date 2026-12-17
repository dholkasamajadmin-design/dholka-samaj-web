// Firebase Integration & Resilient Local Fallback Service
// Supports both live Firebase Firestore / Auth and instant client-side offline storage

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { initialFamilies, initialDonations, initialEvents } from '../data/mockData';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDummyKeyForDevelopment123456789",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "dholka-samaj.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dholka-samaj",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "dholka-samaj.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1234567890",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1234567890:web:abcdef123456"
};

let app = null;
let db = null;
let isFirebaseLive = false;

try {
  if (import.meta.env.VITE_FIREBASE_API_KEY) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    isFirebaseLive = true;
    console.log("Firebase initialized in live cloud mode");
  } else {
    console.log("Running in resilient local storage / mock Firebase mode");
  }
} catch (e) {
  console.warn("Firebase initialization skipped, using resilient local storage:", e);
}

// Storage helpers
const STORAGE_KEYS = {
  FAMILIES: 'dholka_samaj_families',
  DONATIONS: 'dholka_samaj_donations',
  EVENTS: 'dholka_samaj_events',
  REGISTRATIONS: 'dholka_samaj_registrations',
  VISITOR_COUNT: 'dholka_samaj_visitor_count',
};

export const getStoredFamilies = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FAMILIES);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return initialFamilies;
};

export const saveFamilies = (families) => {
  try {
    localStorage.setItem(STORAGE_KEYS.FAMILIES, JSON.stringify(families));
  } catch (e) {
    console.error(e);
  }
};

export const getStoredDonations = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DONATIONS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return initialDonations;
};

export const saveDonations = (donations) => {
  try {
    localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(donations));
  } catch (e) {
    console.error(e);
  }
};

export const getStoredEvents = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return initialEvents;
};

export const saveEvents = (events) => {
  try {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  } catch (e) {
    console.error(e);
  }
};

export const getStoredRegistrations = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error(e);
  }
  return [];
};

export const saveRegistration = (reg) => {
  const current = getStoredRegistrations();
  const updated = [reg, ...current];
  try {
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
  return updated;
};

export const getVisitorCount = () => {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.VISITOR_COUNT);
    if (val) return parseInt(val, 10);
  } catch (e) {
    console.error(e);
  }
  // Initial requested counter state: 1,452
  return 1452;
};

export const incrementVisitorCount = () => {
  const current = getVisitorCount();
  const next = current + 1;
  try {
    localStorage.setItem(STORAGE_KEYS.VISITOR_COUNT, next.toString());
  } catch (e) {
    console.error(e);
  }
  return next;
};

export { db, isFirebaseLive };
