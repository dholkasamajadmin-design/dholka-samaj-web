import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  requestOtp,
  verifyOtpCode,
  requestAdminEmailOtp,
  verifyAdminEmailOtp as verifyAdminEmailOtpService,
  getPersistedUser,
  clearUserSession,
  isCommitteePhone,
  getHouseholdForUser,
  getAdminConfig,
  isAuthorizedAdminEmail
} from '../services/dataService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [activeOtpSession, setActiveOtpSession] = useState(null);
  const [activeAdminOtpSession, setActiveAdminOtpSession] = useState(null);

  // Initialize from persisted session
  useEffect(() => {
    try {
      const stored = getPersistedUser();
      if (stored) {
        if (stored.role === 'ADMIN' || stored.isAdmin) {
          // Verify admin email is still current (primary or backup)
          const adminConfig = getAdminConfig();
          const isValidAdmin = isAuthorizedAdminEmail(stored.email, adminConfig);
          if (isValidAdmin) {
            setCurrentUser({
              ...stored,
              role: 'ADMIN',
              isAdmin: true,
              isCommitteeMember: true
            });
          } else {
            clearUserSession();
            setCurrentUser(null);
          }
        } else {
          // Re-verify committee status dynamically against current DB
          const dynamicCommittee = isCommitteePhone(stored.phone);
          const dynamicHousehold = getHouseholdForUser(stored);
          const updated = {
            ...stored,
            role: dynamicCommittee ? 'COMMITTEE' : 'MEMBER',
            isCommitteeMember: !!dynamicCommittee,
            isAdmin: false,
            committeeDetails: dynamicCommittee || null,
            familyId: dynamicHousehold ? dynamicHousehold.id : stored.familyId,
            householdDetails: dynamicHousehold || stored.householdDetails
          };
          setCurrentUser(updated);
        }
      }
    } catch (e) {
      console.error("Auth hydration error:", e);
    }
  }, []);

  const refreshUser = useCallback(() => {
    if (!currentUser) return;
    if (currentUser.role === 'ADMIN' || currentUser.isAdmin) return;

    const dynamicCommittee = isCommitteePhone(currentUser.phone);
    const dynamicHousehold = getHouseholdForUser(currentUser);
    const updated = {
      ...currentUser,
      role: dynamicCommittee ? 'COMMITTEE' : 'MEMBER',
      isCommitteeMember: !!dynamicCommittee,
      isAdmin: false,
      committeeDetails: dynamicCommittee || null,
      familyId: dynamicHousehold ? dynamicHousehold.id : currentUser.familyId,
      householdDetails: dynamicHousehold || currentUser.householdDetails
    };
    setCurrentUser(updated);
  }, [currentUser]);

  // Standard Member/Committee Mobile OTP
  const sendOtp = (phoneOrEmail) => {
    const res = requestOtp(phoneOrEmail);
    if (res.success) {
      setActiveOtpSession(res);
    }
    return res;
  };

  const verifyOtp = (phoneOrEmail, enteredOtp) => {
    const res = verifyOtpCode(phoneOrEmail, enteredOtp);
    if (res.success) {
      setCurrentUser(res.user);
      setActiveOtpSession(null);
    }
    return res;
  };

  // Dedicated Admin Email OTP Flow
  const sendAdminEmailOtp = (email) => {
    const res = requestAdminEmailOtp(email);
    if (res.success) {
      setActiveAdminOtpSession(res);
    }
    return res;
  };

  const verifyAdminEmailOtp = (email, enteredOtp) => {
    const res = verifyAdminEmailOtpService(email, enteredOtp);
    if (res.success) {
      setCurrentUser(res.user);
      setActiveAdminOtpSession(null);
      setShowAdminLoginModal(false);
    }
    return res;
  };

  const logout = () => {
    clearUserSession();
    setCurrentUser(null);
    setActiveOtpSession(null);
    setActiveAdminOtpSession(null);
  };

  const isAdmin = currentUser?.role === 'ADMIN' || !!currentUser?.isAdmin;
  const isCommitteeMember = isAdmin;
  const isLoggedIn = !!currentUser;

  return (
    <AuthContext.Provider value={{
      currentUser,
      isLoggedIn,
      isAdmin,
      isCommitteeMember,
      showAuthModal,
      setShowAuthModal,
      showAdminLoginModal,
      setShowAdminLoginModal,
      activeOtpSession,
      activeAdminOtpSession,
      sendOtp,
      verifyOtp,
      sendAdminEmailOtp,
      verifyAdminEmailOtp,
      logout,
      refreshUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
