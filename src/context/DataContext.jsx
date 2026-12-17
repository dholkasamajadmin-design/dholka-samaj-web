import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getCommitteeMembers,
  addCommitteeMember,
  updateCommitteeMember,
  toggleCommitteeStatus,
  deleteCommitteeMember,
  getHouseholds,
  saveHousehold,
  deleteHousehold,
  approveHousehold,
  getNews,
  addNews,
  updateNews,
  deleteNews,
  getEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  getDonations,
  addDonation,
  getVisitorCount,
  incrementVisitorCount,
  officialSamajDonationDetails,
  // New Admin & Dynamic Modules
  getAdminConfig,
  updateAdminEmail,
  updateAdminProfile,
  getVastiPatrakSchema,
  getVastiPatrakSchemaHistory,
  saveVastiPatrakSchema,
  getDonationSettings,
  saveDonationSettings,
  getWebsiteSettings,
  saveWebsiteSettings,
  getSiteSections,
  saveSiteSections,
  upsertSiteSection,
  deleteSiteSection,
  getMediaItems,
  uploadMediaItem,
  deleteMediaItem,
  getAuditLogs,
  getFeeConfig,
  saveFeeConfig,
  getShabhayFees,
  recordShabhayFee,
  deleteShabhayFee,
  getEventRegistrations,
  saveEventRegistration,
  updateDonationRecord,
  deleteDonationRecord
} from '../services/dataService';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [committeeMembers, setCommitteeMembers] = useState([]);
  const [households, setHouseholds] = useState([]);
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);
  const [donations, setDonations] = useState([]);
  const [visitorCount, setVisitorCount] = useState(1452);
  const [toastMessage, setToastMessage] = useState(null);

  // New Dynamic States
  const [vpSchema, setVpSchema] = useState(getVastiPatrakSchema());
  const [donationSettings, setDonationSettings] = useState(getDonationSettings());
  const [websiteSettings, setWebsiteSettings] = useState(getWebsiteSettings());
  const [siteSections, setSiteSections] = useState(getSiteSections());
  const [mediaItems, setMediaItems] = useState(getMediaItems());
  const [auditLogs, setAuditLogs] = useState(getAuditLogs());
  const [adminConfig, setAdminConfig] = useState(getAdminConfig());
  const [feeConfig, setFeeConfig] = useState(getFeeConfig());
  const [shabhayFees, setShabhayFees] = useState(getShabhayFees());
  const [eventRegistrations, setEventRegistrations] = useState(getEventRegistrations());

  // Load all data on mount
  useEffect(() => {
    reloadAllData();
    const count = incrementVisitorCount();
    setVisitorCount(count);
  }, []);

  const reloadAllData = () => {
    setCommitteeMembers(getCommitteeMembers());
    setHouseholds(getHouseholds());
    setNews(getNews());
    setEvents(getEvents());
    setDonations(getDonations());
    setVpSchema(getVastiPatrakSchema());
    setDonationSettings(getDonationSettings());
    setWebsiteSettings(getWebsiteSettings());
    setSiteSections(getSiteSections());
    setMediaItems(getMediaItems());
    setAuditLogs(getAuditLogs());
    setAdminConfig(getAdminConfig());
    setFeeConfig(getFeeConfig());
    setShabhayFees(getShabhayFees());
    setEventRegistrations(getEventRegistrations());
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // --- Vasti Patrak Handlers (with backend authorization enforcement) ---
  const saveHouseholdRecord = (user, householdData) => {
    try {
      const saved = saveHousehold(user, householdData);
      setHouseholds(getHouseholds());
      showToast(householdData.id ? "Vasti Patrak record updated successfully!" : "Vasti Patrak submitted successfully!");
      return { success: true, record: saved };
    } catch (e) {
      showToast(e.message || "Failed to save record.");
      return { success: false, error: e.message };
    }
  };

  const deleteHouseholdRecord = (user, id) => {
    try {
      deleteHousehold(user, id);
      setHouseholds(getHouseholds());
      showToast("Household record deleted.");
      return { success: true };
    } catch (e) {
      showToast(e.message || "Failed to delete record.");
      return { success: false, error: e.message };
    }
  };

  const approveHouseholdRecord = (user, id) => {
    try {
      approveHousehold(user, id);
      setHouseholds(getHouseholds());
      showToast(`Record ${id} has been Approved and published!`);
      return { success: true };
    } catch (e) {
      showToast(e.message || "Approval failed.");
      return { success: false, error: e.message };
    }
  };

  // --- Dynamic Committee Handlers ---
  const addCommittee = (memberData) => {
    try {
      const added = addCommitteeMember(memberData);
      setCommitteeMembers(getCommitteeMembers());
      showToast(`Committee member ${added.name} added successfully!`);
      return { success: true, member: added };
    } catch (e) {
      showToast(e.message || "Failed to add committee member.");
      return { success: false, error: e.message };
    }
  };

  const updateCommittee = (id, fields) => {
    try {
      const updated = updateCommitteeMember(id, fields);
      setCommitteeMembers(getCommitteeMembers());
      showToast("Committee member details updated!");
      return { success: true, member: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const toggleCommittee = (id) => {
    try {
      const updated = toggleCommitteeStatus(id);
      setCommitteeMembers(getCommitteeMembers());
      showToast(`Status updated to ${updated.status}.`);
      return { success: true, member: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const deleteCommittee = (id) => {
    try {
      deleteCommitteeMember(id);
      setCommitteeMembers(getCommitteeMembers());
      showToast("Committee member removed.");
      return { success: true };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- News Handlers ---
  const publishNews = (user, newsData) => {
    try {
      const newItem = addNews(user, newsData);
      setNews(getNews());
      showToast("Announcement published successfully!");
      return { success: true, item: newItem };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const updateNewsItem = (user, id, fields) => {
    try {
      const updated = updateNews(user, id, fields);
      setNews(getNews());
      showToast("Announcement updated!");
      return { success: true, item: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const deleteNewsItem = (user, id) => {
    try {
      deleteNews(user, id);
      setNews(getNews());
      showToast("Announcement deleted.");
      return { success: true };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Events Handlers ---
  const createEvent = (user, eventData) => {
    try {
      const newEvt = addEvent(user, eventData);
      setEvents(getEvents());
      showToast("Event created successfully!");
      return { success: true, event: newEvt };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const updateEventItem = (user, id, fields) => {
    try {
      const updated = updateEvent(user, id, fields);
      setEvents(getEvents());
      showToast("Event updated!");
      return { success: true, event: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const deleteEventItem = (user, id) => {
    try {
      deleteEvent(user, id);
      setEvents(getEvents());
      showToast("Event deleted.");
      return { success: true };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Donations Handler ---
  const recordDonation = (donationData) => {
    const newDonation = addDonation(donationData);
    setDonations(getDonations());
    showToast(`Contribution of ₹${Number(donationData.amount).toLocaleString('en-IN')} recorded! Receipt #${newDonation.receiptNo}`);
    return newDonation;
  };

  const editDonation = (user, id, fields) => {
    try {
      const updated = updateDonationRecord(user, id, fields);
      setDonations(getDonations());
      setAuditLogs(getAuditLogs());
      showToast("Donation / Kayami Data record updated!");
      return { success: true, donation: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const removeDonation = (user, id) => {
    try {
      deleteDonationRecord(user, id);
      setDonations(getDonations());
      setAuditLogs(getAuditLogs());
      showToast("Donation record deleted.");
      return { success: true };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Shabhay Fees, Pass Pricing & Event Registrations ---
  const updateFeeConfig = (user, config) => {
    try {
      const saved = saveFeeConfig(user, config);
      setFeeConfig(saved);
      setAuditLogs(getAuditLogs());
      showToast("Shabhay Fee & Event Pass pricing updated!");
      return { success: true, config: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const addShabhayFee = (user, feeData) => {
    try {
      const saved = recordShabhayFee(user, feeData);
      setShabhayFees(getShabhayFees());
      setAuditLogs(getAuditLogs());
      showToast(`Shabhay Fee recorded for ${saved.memberName}!`);
      return { success: true, fee: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const removeShabhayFee = (user, id) => {
    try {
      deleteShabhayFee(user, id);
      setShabhayFees(getShabhayFees());
      showToast("Fee record removed.");
      return { success: true };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const registerForSnehMilan = (regData) => {
    const saved = saveEventRegistration(regData);
    setEventRegistrations(getEventRegistrations());
    showToast(`Event Pass #${saved.passId} generated!`);
    return saved;
  };

  // --- Admin Form Schema Builder Handlers ---
  const updateVpSchema = (adminUser, newSchema) => {
    try {
      const saved = saveVastiPatrakSchema(adminUser, newSchema);
      setVpSchema(getVastiPatrakSchema());
      setAuditLogs(getAuditLogs());
      showToast(`Vasti Patrak Form Schema v${saved.version} published successfully!`);
      return { success: true, schema: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Dynamic Donation & QR Settings Handlers ---
  const updateDonationConfig = (adminUser, newSettings) => {
    try {
      const saved = saveDonationSettings(adminUser, newSettings);
      setDonationSettings(getDonationSettings());
      setAuditLogs(getAuditLogs());
      showToast("Donation QR code and payment details updated!");
      return { success: true, settings: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Dynamic Website Content Settings Handlers ---
  const updateWebsiteConfig = (adminUser, newSettings) => {
    try {
      const saved = saveWebsiteSettings(adminUser, newSettings);
      setWebsiteSettings(getWebsiteSettings());
      setAuditLogs(getAuditLogs());
      showToast("Website content and settings saved!");
      return { success: true, settings: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Media & Gallery Handlers ---
  const uploadMedia = (adminUser, mediaData) => {
    try {
      const saved = uploadMediaItem(adminUser, mediaData);
      setMediaItems(getMediaItems());
      setAuditLogs(getAuditLogs());
      showToast(`Media '${saved.title}' uploaded successfully!`);
      return { success: true, item: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const deleteMedia = (adminUser, id) => {
    try {
      deleteMediaItem(adminUser, id);
      setMediaItems(getMediaItems());
      setAuditLogs(getAuditLogs());
      showToast("Media item removed.");
      return { success: true };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Dynamic Site Sections & Custom Blocks Handlers ---
  const updateSiteSections = (adminUser, sections) => {
    try {
      const saved = saveSiteSections(adminUser, sections);
      setSiteSections(saved);
      setAuditLogs(getAuditLogs());
      showToast("Website sections layout & order saved!");
      return { success: true, sections: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const saveSingleSection = (adminUser, sectionData) => {
    try {
      const saved = upsertSiteSection(adminUser, sectionData);
      setSiteSections(saved);
      setAuditLogs(getAuditLogs());
      showToast(sectionData.id ? "Section updated!" : "New custom section added to website!");
      return { success: true, sections: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const removeSiteSection = (adminUser, sectionId) => {
    try {
      const saved = deleteSiteSection(adminUser, sectionId);
      setSiteSections(saved);
      setAuditLogs(getAuditLogs());
      showToast("Custom section deleted.");
      return { success: true, sections: saved };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  // --- Admin Account Handlers ---
  const changeAdminEmail = (adminUser, newEmail) => {
    try {
      const updated = updateAdminEmail(adminUser, newEmail);
      setAdminConfig(getAdminConfig());
      setAuditLogs(getAuditLogs());
      showToast(`Admin email updated to: ${updated.adminEmail}`);
      return { success: true, config: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  const updateSingleAdminProfile = (adminUser, profileData) => {
    try {
      const updated = updateAdminProfile(adminUser, profileData);
      setAdminConfig(getAdminConfig());
      setAuditLogs(getAuditLogs());
      showToast(`Single Site Admin assigned: ${updated.adminName} (${updated.adminEmail})`);
      return { success: true, config: updated };
    } catch (e) {
      showToast(e.message);
      return { success: false, error: e.message };
    }
  };

  return (
    <DataContext.Provider value={{
      committeeMembers,
      households,
      news,
      events,
      donations,
      visitorCount,
      officialSamajDonationDetails,
      toastMessage,
      showToast,
      reloadAllData,
      // Vasti Patrak
      saveHouseholdRecord,
      deleteHouseholdRecord,
      approveHouseholdRecord,
      // Committee
      addCommittee,
      updateCommittee,
      toggleCommittee,
      deleteCommittee,
      // News
      publishNews,
      updateNewsItem,
      deleteNewsItem,
      // Events
      createEvent,
      updateEventItem,
      deleteEventItem,
      // Donations
      recordDonation,
      addDonation: recordDonation,
      families: households,
      // Dynamic Admin Controlled Modules
      vpSchema,
      updateVpSchema,
      donationSettings,
      updateDonationConfig,
      websiteSettings,
      updateWebsiteConfig,
      siteSections,
      updateSiteSections,
      saveSingleSection,
      removeSiteSection,
      mediaItems,
      uploadMedia,
      deleteMedia,
      auditLogs,
      adminConfig,
      changeAdminEmail,
      updateSingleAdminProfile,
      // Fees, Passes & Kayami/Event Donations
      feeConfig,
      updateFeeConfig,
      shabhayFees,
      addShabhayFee,
      removeShabhayFee,
      eventRegistrations,
      registerForSnehMilan,
      editDonation,
      removeDonation
    }}>
      {children}
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-md w-[92%] bg-red-950 text-amber-200 border-2 border-amber-400 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center justify-between gap-3 text-sm font-medium animate-in fade-in duration-200">
          <span className="flex-1 font-sans">✨ {toastMessage}</span>
          <button 
            onClick={() => setToastMessage(null)}
            className="text-amber-400 hover:text-white text-xs px-2.5 py-1 rounded-lg bg-red-900 border border-amber-500/30 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
