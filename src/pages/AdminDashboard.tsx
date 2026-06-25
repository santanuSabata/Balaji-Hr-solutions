import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogOut, Shield, LayoutDashboard, FileText, Image as ImageIcon, Briefcase, Users, MessageSquare, 
  Mail, Settings, Plus, Edit2, Trash2, Check, X, ShieldAlert, Star, ExternalLink, RefreshCw,
  Building, Phone, Share2, Compass, Search
} from 'lucide-react';
import { apiService } from '../services/api';
import { Page } from '../types';
import Helmet from '../components/Helmet';
import { useSettings } from '../context/SettingsContext';

interface AdminDashboardProps {
  setCurrentPage: (page: Page) => void;
}

export default function AdminDashboard({ setCurrentPage }: AdminDashboardProps) {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'cms' | 'services' | 'gallery' | 'team' | 'testimonials' | 'enquiries' | 'users' | 'settings'>('overview');
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Database States
  const [cmsData, setCmsData] = useState<any>(null);
  const [services, setServices] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [team, setTeam] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);

  // Status/Alert Message
  const [alertMsg, setAlertMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Form Modals States
  const [modalType, setModalType] = useState<'service' | 'gallery' | 'team' | 'testimonial' | 'user' | null>(null);
  const [editItem, setEditItem] = useState<any>(null); // Holds the item being edited

  // Form Input States
  const [serviceForm, setServiceForm] = useState({ title: '', shortDescription: '', longDescription: '', iconName: 'Briefcase', category: 'recruitment', featuresString: '', status: 'active' });
  const [galleryForm, setGalleryForm] = useState({ title: '', category: 'events', imageUrl: '', description: '', status: 'active' });
  const [teamForm, setTeamForm] = useState({ name: '', position: '', bio: '', imageUrl: '', linkedin: '#', email: '', status: 'active' });
  const [testimonialForm, setTestimonialForm] = useState({ name: '', role: '', company: '', feedback: '', imageUrl: '', rating: 5, status: 'active' });
  const [userForm, setUserForm] = useState({ username: '', email: '', password: '', role: 'editor', name: '', status: 'active' });

  // Settings State & Context Synchronization
  const { settings: globalSettings, refreshSettings } = useSettings();
  const [settingsForm, setSettingsForm] = useState<any>(null);

  useEffect(() => {
    if (globalSettings) {
      setSettingsForm({ ...globalSettings });
    }
  }, [globalSettings]);

  // Verification & Auto-Redirect
  useEffect(() => {
    if (!apiService.auth.isAuthenticated()) {
      setCurrentPage('admin-login');
      return;
    }
    const currUser = apiService.auth.getCurrentUser();
    setUser(currUser);
  }, [setCurrentPage]);

  // Load All DB Data
  useEffect(() => {
    if (!apiService.auth.isAuthenticated()) return;

    const loadData = async () => {
      setLoading(true);
      try {
        const [cmsRes, srvRes, galRes, teamRes, testRes, enqRes] = await Promise.all([
          apiService.cms.fetchCmsData(),
          apiService.services.fetchAll(),
          apiService.gallery.fetchAll(),
          apiService.team.fetchAll(),
          apiService.testimonials.fetchAll(),
          apiService.enquiries.fetchAll()
        ]);
        
        setCmsData(cmsRes);
        setServices(srvRes);
        setGallery(galRes);
        setTeam(teamRes);
        setTestimonials(testRes);
        setEnquiries(enqRes);

        // Fetch users only if user is super_admin
        const currUser = apiService.auth.getCurrentUser();
        if (currUser && currUser.role === 'super_admin') {
          const userRes = await apiService.users.fetchAll();
          setUsers(userRes);
        }
      } catch (err: any) {
        triggerAlert('error', `Failed to sync backend assets: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [refreshTrigger]);

  const triggerAlert = (type: 'success' | 'error', text: string) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg(null), 4000);
  };

  const forceRefresh = () => {
    setRefreshTrigger(p => p + 1);
  };

  const handleLogout = () => {
    apiService.auth.logout();
    setCurrentPage('admin-login');
  };

  // CMS UPDATES
  const handleCmsHomeSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.cms.updateHome(cmsData.home);
      triggerAlert('success', 'Homepage content updated on live servers.');
      forceRefresh();
    } catch (err: any) {
      triggerAlert('error', err.message);
    }
  };

  const handleCmsAboutSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.cms.updateAbout(cmsData.about);
      triggerAlert('success', 'About page journey content updated.');
      forceRefresh();
    } catch (err: any) {
      triggerAlert('error', err.message);
    }
  };

  const handleCmsContactSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.cms.updateContact(cmsData.contact);
      triggerAlert('success', 'Corporate contact coordinates updated.');
      forceRefresh();
    } catch (err: any) {
      triggerAlert('error', err.message);
    }
  };

  const handleSettingsSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.settings.update(settingsForm);
      triggerAlert('success', 'General Global Settings successfully synchronized with the database.');
      await refreshSettings();
    } catch (err: any) {
      triggerAlert('error', `Failed to save general settings: ${err.message}`);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        triggerAlert('error', 'File size limit exceeded. Max is 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettingsForm((prev: any) => ({
          ...prev,
          websiteLogo: reader.result as string
        }));
        triggerAlert('success', 'Logo image loaded. Click Save changes to sync.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFaviconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 500 * 1024) {
        triggerAlert('error', 'Favicon size limit exceeded. Max is 500KB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettingsForm((prev: any) => ({
          ...prev,
          websiteFavicon: reader.result as string
        }));
        triggerAlert('success', 'Favicon image loaded. Click Save changes to sync.');
      };
      reader.readAsDataURL(file);
    }
  };

  // GENERIC CRUD OPERATION HANDLERS
  const openModal = (type: typeof modalType, item: any = null) => {
    setEditItem(item);
    setModalType(type);

    if (type === 'service') {
      setServiceForm({
        title: item?.title || '',
        shortDescription: item?.shortDescription || '',
        longDescription: item?.longDescription || '',
        iconName: item?.iconName || 'Briefcase',
        category: item?.category || 'recruitment',
        featuresString: item?.features ? item.features.join('\n') : '',
        status: item?.status || 'active'
      });
    } else if (type === 'gallery') {
      setGalleryForm({
        title: item?.title || '',
        category: item?.category || 'events',
        imageUrl: item?.imageUrl || '',
        description: item?.description || '',
        status: item?.status || 'active'
      });
    } else if (type === 'team') {
      setTeamForm({
        name: item?.name || '',
        position: item?.position || '',
        bio: item?.bio || '',
        imageUrl: item?.imageUrl || '',
        linkedin: item?.linkedin || '#',
        email: item?.email || '',
        status: item?.status || 'active'
      });
    } else if (type === 'testimonial') {
      setTestimonialForm({
        name: item?.name || '',
        role: item?.role || '',
        company: item?.company || '',
        feedback: item?.feedback || '',
        imageUrl: item?.imageUrl || '',
        rating: item?.rating || 5,
        status: item?.status || 'active'
      });
    } else if (type === 'user') {
      setUserForm({
        username: item?.username || '',
        email: item?.email || '',
        password: '', // Leave empty on edit
        role: item?.role || 'editor',
        name: item?.name || '',
        status: item?.status || 'active'
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (modalType === 'service') {
        const payload = {
          ...serviceForm,
          features: serviceForm.featuresString.split('\n').filter(f => f.trim() !== '')
        };
        if (editItem) {
          await apiService.services.update(editItem.id, payload);
          triggerAlert('success', `Service "${payload.title}" updated successfully.`);
        } else {
          await apiService.services.create(payload);
          triggerAlert('success', `New service "${payload.title}" launched.`);
        }
      } else if (modalType === 'gallery') {
        if (!galleryForm.imageUrl) {
          triggerAlert('error', 'An image URL or local photo upload is required.');
          return;
        }
        if (editItem) {
          await apiService.gallery.update(editItem.id, galleryForm);
          triggerAlert('success', 'Gallery moment revised.');
        } else {
          await apiService.gallery.create(galleryForm);
          triggerAlert('success', 'New moment captured and published in gallery.');
        }
      } else if (modalType === 'team') {
        if (!teamForm.imageUrl) {
          triggerAlert('error', 'An image URL or local photo upload is required.');
          return;
        }
        if (editItem) {
          await apiService.team.update(editItem.id, teamForm);
          triggerAlert('success', 'Consultant profile revised.');
        } else {
          await apiService.team.create(teamForm);
          triggerAlert('success', 'New consultant joined our roster.');
        }
      } else if (modalType === 'testimonial') {
        if (editItem) {
          await apiService.testimonials.update(editItem.id, testimonialForm);
          triggerAlert('success', 'Testimonial modified.');
        } else {
          await apiService.testimonials.create(testimonialForm);
          triggerAlert('success', 'Client testimonial published.');
        }
      } else if (modalType === 'user') {
        if (editItem) {
          await apiService.users.update(editItem.id, userForm);
          triggerAlert('success', 'Admin user roles modified.');
        } else {
          await apiService.users.create(userForm);
          triggerAlert('success', 'New administrator credentials provisioned.');
        }
      }

      setModalType(null);
      setEditItem(null);
      forceRefresh();
    } catch (err: any) {
      triggerAlert('error', err.message);
    }
  };

  const handleDelete = async (type: 'service' | 'gallery' | 'team' | 'testimonial' | 'user' | 'enquiry', id: string) => {
    // Restrict deletes to super_admin or admin
    if (user?.role !== 'super_admin' && user?.role !== 'admin') {
      triggerAlert('error', 'Forbidden: Limited editors cannot delete records.');
      return;
    }

    if (!window.confirm('Are you absolutely sure you want to permanently purge this record?')) {
      return;
    }

    try {
      if (type === 'service') await apiService.services.delete(id);
      else if (type === 'gallery') await apiService.gallery.delete(id);
      else if (type === 'team') await apiService.team.delete(id);
      else if (type === 'testimonial') await apiService.testimonials.delete(id);
      else if (type === 'user') await apiService.users.delete(id);
      else if (type === 'enquiry') await apiService.enquiries.delete(id);

      triggerAlert('success', 'Asset successfully purged from server storage.');
      forceRefresh();
    } catch (err: any) {
      triggerAlert('error', err.message);
    }
  };

  const handleEnquiryStatusChange = async (id: string, status: string) => {
    try {
      await apiService.enquiries.updateStatus(id, status);
      triggerAlert('success', `Enquiry status updated to: ${status}`);
      forceRefresh();
    } catch (err: any) {
      triggerAlert('error', err.message);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-[#f7f5f2] flex flex-col font-sans" id="admin-dashboard-container">
      <Helmet 
        title="Corporate CMS Admin Dashboard" 
        description="Centralized administration panel for managing services, event drives, testimonials, and statutory consultants."
      />

      {/* DASHBOARD ALERT NOTIFICATION banner */}
      <AnimatePresence>
        {alertMsg && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-6 py-3.5 shadow-xl flex items-center gap-3 border text-xs font-bold uppercase tracking-widest ${
              alertMsg.type === 'success' 
                ? 'bg-[#800000] text-white border-[#D4AF37]/30' 
                : 'bg-red-950 text-red-200 border-red-500/30'
            }`}
            id="cms-toast-alert"
          >
            {alertMsg.type === 'success' ? <Check className="w-4 h-4 text-[#D4AF37]" /> : <ShieldAlert className="w-4 h-4 text-red-400" />}
            <span>{alertMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col lg:flex-row" id="dashboard-layout-row">
        
        {/* SIDEBAR NAVIGATION CONTROLS */}
        <aside className="w-full lg:w-64 bg-white border-r border-[#80000010] flex flex-col p-4 shrink-0" id="dashboard-sidebar">
          {/* Active Admin Identity info box */}
          <div className="p-4 bg-[#fdfcfb] border border-[#80000010] mb-6 flex flex-col gap-1.5" id="admin-user-profile-widget">
            <div className="flex items-center gap-2 text-[#800000]">
              <Shield className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                {user?.role === 'super_admin' ? 'Super Administrator' : user?.role === 'admin' ? 'Co-Administrator' : 'Content Editor'}
              </span>
            </div>
            <h4 className="font-serif text-sm font-bold text-gray-800">{user?.name || 'Authorized Staff'}</h4>
            <span className="text-[10px] text-gray-500 font-mono">{user?.email}</span>
          </div>

          <nav className="space-y-1.5 flex-1" id="sidebar-nav">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'overview' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setActiveTab('cms')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'cms' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>CMS Page Content</span>
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'services' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Services CRUD</span>
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'gallery' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Gallery CRUD</span>
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'team' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Team Members</span>
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'testimonials' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Testimonials</span>
            </button>
            <button
              onClick={() => setActiveTab('enquiries')}
              className={`w-full text-left px-4 py-3 flex justify-between items-center text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'enquiries' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>Contact Enquiries</span>
              </div>
              {enquiries.filter(e => e.status === 'new').length > 0 && (
                <span className="bg-[#D4AF37] text-maroon-950 font-bold px-2 py-0.5 rounded-full text-[9px] font-mono animate-pulse">
                  {enquiries.filter(e => e.status === 'new').length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'settings' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>General Settings</span>
            </button>

            {user?.role === 'super_admin' && (
              <button
                onClick={() => setActiveTab('users')}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'users' ? 'bg-[#800000] text-white' : 'text-gray-600 hover:bg-[#80000010] hover:text-[#800000]'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Admin User Settings</span>
              </button>
            )}
          </nav>

          <div className="pt-4 border-t border-gray-100" id="sidebar-footer">
            <button
              onClick={forceRefresh}
              className="w-full text-left px-4 py-2 flex items-center gap-3 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 hover:text-[#800000] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync Server Assets</span>
            </button>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 transition-colors mt-2 cursor-pointer"
              id="sidebar-logout-btn"
            >
              <LogOut className="w-4 h-4" />
              <span>Terminate Session</span>
            </button>
          </div>
        </aside>

        {/* MAIN BODY DASHBOARD PANEL */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto max-h-[calc(100vh-80px)] bg-[#f7f5f2]" id="dashboard-main-panel">
          
          {loading ? (
            <div className="py-20 text-center flex flex-col items-center justify-center gap-3" id="dashboard-loading-state">
              <div className="w-8 h-8 border-4 border-[#800000] border-t-transparent rounded-full animate-spin" />
              <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                Fetching records...
              </span>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                
                {/* 1. OVERVIEW SCREEN */}
                {activeTab === 'overview' && (
                  <div className="space-y-6" id="view-overview">
                    
                    {/* Header bar */}
                    <div className="flex justify-between items-center border-b border-[#80000010] pb-4">
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-[#800000]">Operational Intelligence Overview</h2>
                        <p className="text-xs text-gray-500 mt-1">Real-time telemetry and management controls for Balaji HR Solutions assets.</p>
                      </div>
                      <button 
                        onClick={forceRefresh} 
                        className="p-2.5 bg-white border border-[#80000010] hover:bg-[#80000010] hover:text-[#800000] transition-colors rounded-none text-gray-600"
                        title="Force refresh statistics"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    </div>

                    {/* METRIC BENTO TILES */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" id="metric-grid">
                      <div className="bg-white p-4 border border-[#80000010] shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Total Pages</span>
                        <div className="font-serif text-3xl font-bold text-[#800000] mt-2">5</div>
                        <span className="text-[9px] text-[#D4AF37] font-mono uppercase mt-1">Live CMS</span>
                      </div>
                      <div className="bg-white p-4 border border-[#80000010] shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Services</span>
                        <div className="font-serif text-3xl font-bold text-[#800000] mt-2">{services.length}</div>
                        <span className="text-[9px] text-gray-500 font-mono uppercase mt-1">Active items</span>
                      </div>
                      <div className="bg-white p-4 border border-[#80000010] shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Gallery Items</span>
                        <div className="font-serif text-3xl font-bold text-[#800000] mt-2">{gallery.length}</div>
                        <span className="text-[9px] text-gray-500 font-mono uppercase mt-1">Published images</span>
                      </div>
                      <div className="bg-white p-4 border border-[#80000010] shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Consultants</span>
                        <div className="font-serif text-3xl font-bold text-[#800000] mt-2">{team.length}</div>
                        <span className="text-[9px] text-gray-500 font-mono uppercase mt-1">Sourcing experts</span>
                      </div>
                      <div className="bg-white p-4 border border-[#80000010] shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Testimonials</span>
                        <div className="font-serif text-3xl font-bold text-[#800000] mt-2">{testimonials.length}</div>
                        <span className="text-[9px] text-gray-500 font-mono uppercase mt-1">Client reviews</span>
                      </div>
                      <div className="bg-white p-4 border border-[#80000010] shadow-sm flex flex-col justify-between">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Enquiries</span>
                        <div className="font-serif text-3xl font-bold text-[#800000] mt-2">{enquiries.length}</div>
                        <span className="text-[9px] text-amber-600 font-mono uppercase mt-1">
                          {enquiries.filter(e => e.status === 'new').length} Uncontacted
                        </span>
                      </div>
                    </div>

                    {/* RECENT INTAKE SECTION */}
                    <div className="bg-white border border-[#80000010] shadow-sm p-6" id="dashboard-recent-enquiries-box">
                      <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
                        <h3 className="font-serif text-base font-bold text-gray-800">Recent Corporate Sourcing Dossiers</h3>
                        <button 
                          onClick={() => setActiveTab('enquiries')}
                          className="text-[#800000] hover:underline text-xs font-bold uppercase tracking-wider"
                        >
                          Manage All Enquiries
                        </button>
                      </div>

                      <div className="overflow-x-auto" id="recent-enquiries-table">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-[#fcfaf7] border-b border-gray-200 text-gray-600 font-mono text-[10px] uppercase tracking-wider">
                              <th className="p-3">Client details</th>
                              <th className="p-3">Requirement parameters</th>
                              <th className="p-3">Received stamp</th>
                              <th className="p-3">Status</th>
                              <th className="p-3">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-gray-700">
                            {enquiries.slice(0, 4).map((enq) => (
                              <tr key={enq.id} className="hover:bg-gray-50">
                                <td className="p-3">
                                  <div className="font-bold text-gray-800">{enq.fullName}</div>
                                  <div className="text-[10px] text-gray-500">{enq.companyName}</div>
                                  <div className="text-[10px] text-gray-500">{enq.phoneNumber} | {enq.email}</div>
                                </td>
                                <td className="p-3 max-w-xs truncate" title={enq.requirementDetails}>
                                  {enq.requirementDetails}
                                </td>
                                <td className="p-3 font-mono text-[10px] text-gray-500">
                                  {new Date(enq.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-3">
                                  <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest ${
                                    enq.status === 'new' 
                                      ? 'bg-red-100 text-red-800 border border-red-200' 
                                      : enq.status === 'contacted'
                                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                      : 'bg-green-100 text-green-800 border border-green-200'
                                  }`}>
                                    {enq.status}
                                  </span>
                                </td>
                                <td className="p-3 flex items-center gap-1.5">
                                  {enq.status === 'new' && (
                                    <button 
                                      onClick={() => handleEnquiryStatusChange(enq.id, 'contacted')}
                                      className="px-2 py-1 bg-amber-500 text-white rounded-none text-[9px] font-bold uppercase tracking-wider hover:bg-amber-600 cursor-pointer"
                                    >
                                      Contacted
                                    </button>
                                  )}
                                  {enq.status !== 'resolved' && (
                                    <button 
                                      onClick={() => handleEnquiryStatusChange(enq.id, 'resolved')}
                                      className="px-2 py-1 bg-green-700 text-white rounded-none text-[9px] font-bold uppercase tracking-wider hover:bg-green-800 cursor-pointer"
                                    >
                                      Resolve
                                    </button>
                                  )}
                                  <button 
                                    onClick={() => handleDelete('enquiry', enq.id)}
                                    className="p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                                    title="Purge dossier"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. CMS MANAGEMENT SCREEN */}
                {activeTab === 'cms' && cmsData && (
                  <div className="space-y-8" id="view-cms">
                    
                    <div className="border-b border-[#80000010] pb-4">
                      <h2 className="font-serif text-2xl font-bold text-[#800000]">Live Website Content Manager</h2>
                      <p className="text-xs text-gray-500 mt-1">Rewrite critical headings, mission briefs, and office contact coordinates.</p>
                    </div>

                    {/* HOMEPAGE CMS FORM */}
                    <div className="bg-white border border-[#80000010] p-6 shadow-sm">
                      <h3 className="font-serif text-base font-bold text-gray-800 mb-4 pb-1.5 border-b border-gray-100">Homepage CMS</h3>
                      
                      <form onSubmit={handleCmsHomeSave} className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Hero Display Title (Serif Heading)
                            </label>
                            <input
                              type="text"
                              value={cmsData.home.heroTitle}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                home: { ...cmsData.home, heroTitle: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Hero Sourcing Paragraph Subtitle
                            </label>
                            <textarea
                              value={cmsData.home.heroSubtitle}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                home: { ...cmsData.home, heroSubtitle: e.target.value }
                              })}
                              rows={3}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Hero Button Text
                            </label>
                            <input
                              type="text"
                              value={cmsData.home.heroCtaText}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                home: { ...cmsData.home, heroCtaText: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Section 1 Heading ("Who We Are")
                            </label>
                            <input
                              type="text"
                              value={cmsData.home.section1Title}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                home: { ...cmsData.home, section1Title: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Section 1 Brief Description
                            </label>
                            <input
                              type="text"
                              value={cmsData.home.section1Desc}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                home: { ...cmsData.home, section1Desc: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[11px] font-bold uppercase tracking-wider rounded-none cursor-pointer flex items-center gap-2"
                        >
                          <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Save Homepage CMS</span>
                        </button>
                      </form>
                    </div>

                    {/* ABOUT PAGE CMS FORM */}
                    <div className="bg-white border border-[#80000010] p-6 shadow-sm">
                      <h3 className="font-serif text-base font-bold text-gray-800 mb-4 pb-1.5 border-b border-gray-100">About Page Corporate Brief</h3>
                      
                      <form onSubmit={handleCmsAboutSave} className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                            Company Journey Description
                          </label>
                          <textarea
                            value={cmsData.about.companyDescription}
                            onChange={(e) => setCmsData({
                              ...cmsData,
                              about: { ...cmsData.about, companyDescription: e.target.value }
                            })}
                            rows={3}
                            className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Corporate Mission Statement
                            </label>
                            <textarea
                              value={cmsData.about.mission}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                about: { ...cmsData.about, mission: e.target.value }
                              })}
                              rows={3}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Corporate Vision Statement
                            </label>
                            <textarea
                              value={cmsData.about.vision}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                about: { ...cmsData.about, vision: e.target.value }
                              })}
                              rows={3}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[11px] font-bold uppercase tracking-wider rounded-none cursor-pointer flex items-center gap-2"
                        >
                          <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Save About CMS</span>
                        </button>
                      </form>
                    </div>

                    {/* CONTACT CMS FORM */}
                    <div className="bg-white border border-[#80000010] p-6 shadow-sm">
                      <h3 className="font-serif text-base font-bold text-gray-800 mb-4 pb-1.5 border-b border-gray-100">Contact Coordinates & Social URLs</h3>
                      
                      <form onSubmit={handleCmsContactSave} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Office Phone Number
                            </label>
                            <input
                              type="text"
                              value={cmsData.contact.phone}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                contact: { ...cmsData.contact, phone: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Consulting Email Address
                            </label>
                            <input
                              type="email"
                              value={cmsData.contact.email}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                contact: { ...cmsData.contact, email: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Main Office Postal Address
                            </label>
                            <input
                              type="text"
                              value={cmsData.contact.address}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                contact: { ...cmsData.contact, address: e.target.value }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              LinkedIn Company URL
                            </label>
                            <input
                              type="url"
                              value={cmsData.contact.socialLinks.linkedin}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                contact: { 
                                  ...cmsData.contact, 
                                  socialLinks: { ...cmsData.contact.socialLinks, linkedin: e.target.value }
                                }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Twitter URL
                            </label>
                            <input
                              type="url"
                              value={cmsData.contact.socialLinks.twitter}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                contact: { 
                                  ...cmsData.contact, 
                                  socialLinks: { ...cmsData.contact.socialLinks, twitter: e.target.value }
                                }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-2">
                              Facebook Business URL
                            </label>
                            <input
                              type="url"
                              value={cmsData.contact.socialLinks.facebook}
                              onChange={(e) => setCmsData({
                                ...cmsData,
                                contact: { 
                                  ...cmsData.contact, 
                                  socialLinks: { ...cmsData.contact.socialLinks, facebook: e.target.value }
                                }
                              })}
                              className="w-full px-3 py-2.5 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm text-gray-800 rounded-none bg-[#fdfcfb]"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[11px] font-bold uppercase tracking-wider rounded-none cursor-pointer flex items-center gap-2"
                        >
                          <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Save Contact Coordinates</span>
                        </button>
                      </form>
                    </div>

                  </div>
                )}

                {/* 3. SERVICES CRUD SCREEN */}
                {activeTab === 'services' && (
                  <div className="space-y-6" id="view-services-crud">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-[#80000010] pb-4">
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-[#800000]">Manage Professional Sourcing Services</h2>
                        <p className="text-xs text-gray-500 mt-1">Publish executive headhunting modules, compliance structures, and temporary staffing pools.</p>
                      </div>
                      <button
                        onClick={() => openModal('service')}
                        className="px-5 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-widest rounded-none shadow flex items-center gap-2 self-start cursor-pointer"
                        id="btn-add-service"
                      >
                        <Plus className="w-4 h-4 text-[#D4AF37]" />
                        <span>Launch New Service</span>
                      </button>
                    </div>

                    <div className="bg-white border border-[#80000010] shadow-sm overflow-hidden" id="services-crud-table-wrapper">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#fcfaf7] border-b border-gray-200 text-gray-600 font-mono text-[10px] uppercase tracking-wider">
                            <th className="p-4">Title & Classification</th>
                            <th className="p-4">Brief Sourcing Pitch</th>
                            <th className="p-4">Icon Name</th>
                            <th className="p-4">Bullet Points Count</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-700">
                          {services.map((srv) => (
                            <tr key={srv.id} className="hover:bg-gray-50">
                              <td className="p-4">
                                <div className="font-bold text-gray-800">{srv.title}</div>
                                <div className="text-[10px] text-gray-500 capitalize">{srv.category} module</div>
                              </td>
                              <td className="p-4 max-w-sm truncate">{srv.shortDescription}</td>
                              <td className="p-4 font-mono text-[10px] text-[#800000]">{srv.iconName}</td>
                              <td className="p-4 font-mono text-center">{srv.features?.length || 0}</td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded-none font-mono text-[9px] font-bold uppercase tracking-wider ${
                                  srv.status === 'active' || srv.status === undefined
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-gray-200 text-gray-700'
                                }`}>
                                  {srv.status || 'active'}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                                <button
                                  onClick={() => openModal('service', srv)}
                                  className="p-1.5 text-blue-600 hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-200 cursor-pointer inline-flex items-center"
                                  title="Edit details"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDelete('service', srv.id)}
                                  className="p-1.5 text-red-600 hover:bg-red-50 transition-colors border border-transparent hover:border-red-200 cursor-pointer inline-flex items-center"
                                  title="Purge"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. GALLERY CRUD SCREEN */}
                {activeTab === 'gallery' && (
                  <div className="space-y-6" id="view-gallery-crud">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-[#80000010] pb-4">
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-[#800000]">Enterprise Gallery CMS</h2>
                        <p className="text-xs text-gray-500 mt-1">Add, update, or purge images illustrating active recruitment career drives and office consulting desks.</p>
                      </div>
                      <button
                        onClick={() => openModal('gallery')}
                        className="px-5 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-widest rounded-none shadow flex items-center gap-2 self-start cursor-pointer"
                        id="btn-add-gallery"
                      >
                        <Plus className="w-4 h-4 text-[#D4AF37]" />
                        <span>Publish New Photo</span>
                      </button>
                    </div>

                    {/* GALLERY GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="gallery-crud-grid">
                      {gallery.map((item) => (
                        <div key={item.id} className="bg-white border border-[#80000010] p-3 shadow-sm flex flex-col justify-between group" id={`gal-card-${item.id}`}>
                          <div className="relative aspect-[3/2] overflow-hidden bg-gray-100 border border-gray-200">
                            <img 
                              src={item.imageUrl} 
                              alt={item.title} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-2 left-2 bg-[#800000] text-white text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5">
                              {item.category}
                            </div>
                          </div>

                          <div className="py-3 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-serif text-sm font-bold text-gray-800 line-clamp-1 mt-1">{item.title}</h4>
                              <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 leading-relaxed">{item.description}</p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-3">
                              <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                                item.status === 'active' || item.status === undefined
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-200 text-gray-700'
                              }`}>
                                {item.status || 'active'}
                              </span>

                              <div className="flex gap-1">
                                <button
                                  onClick={() => openModal('gallery', item)}
                                  className="p-1.5 text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 cursor-pointer"
                                  title="Edit details"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDelete('gallery', item.id)}
                                  className="p-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 cursor-pointer"
                                  title="Purge"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. TEAM CRUD SCREEN */}
                {activeTab === 'team' && (
                  <div className="space-y-6" id="view-team-crud">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-[#80000010] pb-4">
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-[#800000]">Corporate Consulting Roster</h2>
                        <p className="text-xs text-gray-500 mt-1">Manage profiles of senior headhunters and labor contract compliance directors displayed in our directory.</p>
                      </div>
                      <button
                        onClick={() => openModal('team')}
                        className="px-5 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-widest rounded-none shadow flex items-center gap-2 self-start cursor-pointer"
                        id="btn-add-team"
                      >
                        <Plus className="w-4 h-4 text-[#D4AF37]" />
                        <span>Enlist Consultant</span>
                      </button>
                    </div>

                    {/* TEAM MEMBERS CRUD ROW */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="team-crud-grid">
                      {team.map((member) => (
                        <div key={member.id} className="bg-white border border-[#80000010] p-4 shadow-sm flex gap-4" id={`team-card-${member.id}`}>
                          <div className="w-20 h-20 rounded-none overflow-hidden bg-gray-100 shrink-0 border border-[#80000015]">
                            <img 
                              src={member.imageUrl} 
                              alt={member.name} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-serif text-sm font-bold text-gray-800">{member.name}</h4>
                              <p className="text-[11px] font-mono text-[#800000] uppercase tracking-wider font-semibold">{member.position}</p>
                              <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 leading-relaxed" title={member.bio}>{member.bio}</p>
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-100 pt-2.5 mt-2.5">
                              <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                                member.status === 'active' || member.status === undefined
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-200 text-gray-700'
                              }`}>
                                {member.status || 'active'}
                              </span>

                              <div className="flex gap-1">
                                <button
                                  onClick={() => openModal('team', member)}
                                  className="p-1.5 text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 cursor-pointer"
                                  title="Edit profile"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDelete('team', member.id)}
                                  className="p-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 cursor-pointer"
                                  title="Purge"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. TESTIMONIALS SCREEN */}
                {activeTab === 'testimonials' && (
                  <div className="space-y-6" id="view-testimonials-crud">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-[#80000010] pb-4">
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-[#800000]">Client Testimonial Feedbacks</h2>
                        <p className="text-xs text-gray-500 mt-1">Manage executive feedback and ratings loaded dynamically into our homepage slider carousel.</p>
                      </div>
                      <button
                        onClick={() => openModal('testimonial')}
                        className="px-5 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-widest rounded-none shadow flex items-center gap-2 self-start cursor-pointer"
                        id="btn-add-testimonial"
                      >
                        <Plus className="w-4 h-4 text-[#D4AF37]" />
                        <span>Publish Review</span>
                      </button>
                    </div>

                    {/* TESTIMONIALS LIST */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="testimonials-crud-grid">
                      {testimonials.map((test) => (
                        <div key={test.id} className="bg-white border border-[#80000010] p-5 shadow-sm flex flex-col justify-between" id={`test-card-${test.id}`}>
                          <div>
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 border border-gray-200">
                                  <img 
                                    src={test.imageUrl} 
                                    alt={test.name} 
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                                <div>
                                  <h4 className="font-serif text-sm font-bold text-gray-800">{test.name}</h4>
                                  <p className="text-[10px] text-gray-500">{test.role} at <span className="font-bold text-gray-700">{test.company}</span></p>
                                </div>
                              </div>
                              
                              <div className="flex gap-0.5 text-amber-500">
                                {[...Array(test.rating || 5)].map((_, i) => (
                                  <Star key={i} className="w-3 h-3 fill-current" />
                                ))}
                              </div>
                            </div>
                            
                            <p className="text-xs text-gray-600 italic leading-relaxed">"{test.feedback}"</p>
                          </div>

                          <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-4">
                            <span className={`px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                              test.status === 'active' || test.status === undefined
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-200 text-gray-700'
                            }`}>
                              {test.status || 'active'}
                            </span>

                            <div className="flex gap-1">
                              <button
                                onClick={() => openModal('testimonial', test)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 cursor-pointer"
                                title="Edit review"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete('testimonial', test.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 cursor-pointer"
                                title="Purge"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. CONTACT ENQUIRIES TRACKER */}
                {activeTab === 'enquiries' && (
                  <div className="space-y-6" id="view-enquiries">
                    <div className="border-b border-[#80000010] pb-4">
                      <h2 className="font-serif text-2xl font-bold text-[#800000]">Manage Intake Dossiers & Inquiries</h2>
                      <p className="text-xs text-gray-500 mt-1">Review organizational briefs, set contact priorities, or resolve client requests.</p>
                    </div>

                    <div className="bg-white border border-[#80000010] shadow-sm overflow-hidden" id="enquiries-crud-table-wrapper">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#fcfaf7] border-b border-gray-200 text-gray-600 font-mono text-[10px] uppercase tracking-wider">
                            <th className="p-4">Contact Profile</th>
                            <th className="p-4">Staffing Details & Sourcing Brief</th>
                            <th className="p-4">Intake Timestamp</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-700">
                          {enquiries.map((enq) => (
                            <tr key={enq.id} className="hover:bg-gray-50">
                              <td className="p-4">
                                <div className="font-bold text-gray-800">{enq.fullName}</div>
                                <div className="text-[10px] text-gray-500 font-bold">{enq.companyName}</div>
                                <div className="text-[10px] text-gray-400 mt-1 font-mono">{enq.phoneNumber}</div>
                                <div className="text-[10px] text-gray-400 font-mono">{enq.email}</div>
                              </td>
                              <td className="p-4 max-w-sm whitespace-normal leading-relaxed text-gray-600 font-sans">
                                {enq.requirementDetails}
                              </td>
                              <td className="p-4 font-mono text-[10px] text-gray-500 whitespace-nowrap">
                                {new Date(enq.createdAt).toLocaleString()}
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                <span className={`px-2.5 py-0.5 rounded-none font-mono text-[9px] font-bold uppercase tracking-widest ${
                                  enq.status === 'new' 
                                    ? 'bg-red-100 text-red-800 border border-red-200' 
                                    : enq.status === 'contacted'
                                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                    : 'bg-green-100 text-green-800 border border-green-200'
                                }`}>
                                  {enq.status}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-1 whitespace-nowrap">
                                {enq.status === 'new' && (
                                  <button
                                    onClick={() => handleEnquiryStatusChange(enq.id, 'contacted')}
                                    className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-none text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                                  >
                                    Contacted
                                  </button>
                                )}
                                {enq.status !== 'resolved' && (
                                  <button
                                    onClick={() => handleEnquiryStatusChange(enq.id, 'resolved')}
                                    className="px-2 py-1 bg-green-700 hover:bg-green-800 text-white rounded-none text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                                  >
                                    Resolve
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDelete('enquiry', enq.id)}
                                  className="p-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 rounded-none cursor-pointer inline-flex items-center"
                                  title="Delete Enquiry"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}

                          {enquiries.length === 0 && (
                            <tr>
                              <td colSpan={5} className="p-8 text-center text-gray-500 font-mono">
                                No customer enquiries found in database files.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 8. ADMIN USER SETTINGS (Only visible to super_admin) */}
                {activeTab === 'users' && user?.role === 'super_admin' && (
                  <div className="space-y-6" id="view-users-crud">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-[#80000010] pb-4">
                      <div>
                        <h2 className="font-serif text-2xl font-bold text-[#800000]">Manage Administrator Credentials</h2>
                        <p className="text-xs text-gray-500 mt-1">Control administrative permissions and allocate system roles (Super Admin, Co-Admin, Editor).</p>
                      </div>
                      <button
                        onClick={() => openModal('user')}
                        className="px-5 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-widest rounded-none shadow flex items-center gap-2 self-start cursor-pointer"
                        id="btn-add-user"
                      >
                        <Plus className="w-4 h-4 text-[#D4AF37]" />
                        <span>Add Admin Account</span>
                      </button>
                    </div>

                    <div className="bg-white border border-[#80000010] shadow-sm overflow-hidden" id="users-crud-table-wrapper">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-[#fcfaf7] border-b border-gray-200 text-gray-600 font-mono text-[10px] uppercase tracking-wider">
                            <th className="p-4">Staff Member</th>
                            <th className="p-4">Auth Username</th>
                            <th className="p-4">System Role</th>
                            <th className="p-4">Access Status</th>
                            <th className="p-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-gray-700">
                          {users.map((uItem) => (
                            <tr key={uItem.id} className="hover:bg-gray-50">
                              <td className="p-4">
                                <div className="font-bold text-gray-800">{uItem.name}</div>
                                <div className="text-[10px] text-gray-400 font-mono">{uItem.email}</div>
                              </td>
                              <td className="p-4 font-mono text-gray-600">{uItem.username}</td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded-none font-mono text-[9px] font-bold uppercase tracking-wider ${
                                  uItem.role === 'super_admin' 
                                    ? 'bg-[#800000] text-[#D4AF37] font-semibold border border-[#D4AF37]/20' 
                                    : uItem.role === 'admin'
                                    ? 'bg-orange-100 text-orange-800'
                                    : 'bg-blue-100 text-blue-800'
                                }`}>
                                  {uItem.role}
                                </span>
                              </td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded-none font-mono text-[9px] font-bold uppercase tracking-wider ${
                                  uItem.status === 'active' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {uItem.status}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                                <button
                                  onClick={() => openModal('user', uItem)}
                                  className="p-1.5 text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 cursor-pointer inline-flex items-center"
                                  title="Edit role"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                {uItem.id !== 'u1' && (
                                  <button
                                    onClick={() => handleDelete('user', uItem.id)}
                                    className="p-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 cursor-pointer inline-flex items-center"
                                    title="Revoke access"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 9. GENERAL SYSTEM SETTINGS */}
                {activeTab === 'settings' && settingsForm && (
                  <div className="space-y-6 animate-fadeIn" id="view-general-settings">
                    <div className="border-b border-[#80000010] pb-4">
                      <h2 className="font-serif text-2xl font-bold text-[#800000]">General System Settings</h2>
                      <p className="text-xs text-gray-500 mt-1">Configure global organization metadata, contact avenues, social handles, and SEO markers.</p>
                    </div>

                    <form onSubmit={handleSettingsSave} className="space-y-8" id="settings-form">
                      {/* Section 1: Website Identity */}
                      <div className="bg-white border border-[#80000010] p-6 shadow-sm space-y-6 rounded-none">
                        <div className="border-b border-gray-100 pb-3 flex items-center gap-2">
                          <Building className="w-4 h-4 text-[#800000]" />
                          <h3 className="font-serif text-sm font-bold text-[#800000] uppercase tracking-wider">Website Identity & Branding</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Website Name</label>
                            <input
                              type="text"
                              value={settingsForm.websiteName || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, websiteName: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              required
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Used globally in titles, logos, copyright, and system metadata.</p>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Website Tagline / Slogan</label>
                            <input
                              type="text"
                              value={settingsForm.websiteTagline || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, websiteTagline: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Appears as an administrative motto and sub-branding details.</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-gray-50">
                          {/* Logo Upload */}
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block">Website Corporate Logo</label>
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 border border-gray-200 p-1 flex items-center justify-center bg-[#fcfaf7] shrink-0">
                                {settingsForm.websiteLogo ? (
                                  <img src={settingsForm.websiteLogo} alt="Logo Preview" className="w-full h-full object-contain animate-fadeIn" />
                                ) : (
                                  <span className="text-[10px] text-gray-400 font-mono">No Logo</span>
                                )}
                              </div>
                              <div className="flex-1">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleLogoUpload}
                                  id="logo-file-input"
                                  className="hidden"
                                />
                                <div className="flex gap-2">
                                  <label
                                    htmlFor="logo-file-input"
                                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-mono font-semibold uppercase tracking-wider border border-gray-300 cursor-pointer transition-colors inline-block"
                                  >
                                    Choose Logo File
                                  </label>
                                  {settingsForm.websiteLogo && (
                                    <button
                                      type="button"
                                      onClick={() => setSettingsForm({ ...settingsForm, websiteLogo: '' })}
                                      className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-[10px] font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                                <p className="text-[9px] text-gray-400 mt-1.5 leading-relaxed font-sans">
                                  Recommend transparent PNG, SVG or high-res JPG. Maximum size 2MB. Converts to server-stored base64.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Favicon Upload */}
                          <div className="space-y-3">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block">Website Favicon (.ico / .png)</label>
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 border border-gray-200 p-2 flex items-center justify-center bg-[#fcfaf7] shrink-0">
                                {settingsForm.websiteFavicon ? (
                                  <img src={settingsForm.websiteFavicon} alt="Favicon Preview" className="w-8 h-8 object-contain animate-fadeIn" />
                                ) : (
                                  <span className="text-[10px] text-gray-400 font-mono">No Icon</span>
                                )}
                              </div>
                              <div className="flex-1">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleFaviconUpload}
                                  id="favicon-file-input"
                                  className="hidden"
                                />
                                <div className="flex gap-2">
                                  <label
                                    htmlFor="favicon-file-input"
                                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-mono font-semibold uppercase tracking-wider border border-gray-300 cursor-pointer transition-colors inline-block"
                                  >
                                    Choose Favicon
                                  </label>
                                  {settingsForm.websiteFavicon && (
                                    <button
                                      type="button"
                                      onClick={() => setSettingsForm({ ...settingsForm, websiteFavicon: '' })}
                                      className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-[10px] font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                                <p className="text-[9px] text-gray-400 mt-1.5 leading-relaxed font-sans">
                                  Recommend square .ico or .png file, 32x32 pixels. Maximum size 500KB.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Contact Details */}
                      <div className="bg-white border border-[#80000010] p-6 shadow-sm space-y-6 rounded-none">
                        <div className="border-b border-gray-100 pb-3 flex items-center gap-2">
                          <Phone className="w-4 h-4 text-[#800000]" />
                          <h3 className="font-serif text-sm font-bold text-[#800000] uppercase tracking-wider">Contact & Consultation Coordinates</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Primary Mobile Line</label>
                            <input
                              type="text"
                              value={settingsForm.primaryMobile || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, primaryMobile: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              required
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Primary contact phone number displayed in header, footer, and floaters.</p>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Secondary Mobile Line (Optional)</label>
                            <input
                              type="text"
                              value={settingsForm.secondaryMobile || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, secondaryMobile: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Alternative backup consulting line displayed across contact portals.</p>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Primary Contact Email</label>
                            <input
                              type="email"
                              value={settingsForm.contactEmail || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, contactEmail: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              required
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Official communication email address used for public enquiries.</p>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Alternate Sourcing Email</label>
                            <input
                              type="email"
                              value={settingsForm.alternateEmail || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, alternateEmail: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Secondary business email for resume submissions and corporate accounts.</p>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">WhatsApp Hotline Number</label>
                            <input
                              type="text"
                              value={settingsForm.whatsAppNumber || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, whatsAppNumber: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                            />
                            <p className="text-[9px] text-gray-400 font-sans">Must include country code (e.g. +919439158281 or 919439158281) for correct link building.</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 pt-4 border-t border-gray-50">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Corporate Headquarters Address</label>
                          <textarea
                            rows={3}
                            value={settingsForm.officeAddress || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, officeAddress: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] resize-y"
                            required
                          />
                          <p className="text-[9px] text-gray-400 font-sans">Physical location details printed on contact screens and footer cards.</p>
                        </div>
                      </div>

                      {/* Section 3: Social Connections */}
                      <div className="bg-white border border-[#80000010] p-6 shadow-sm space-y-6 rounded-none">
                        <div className="border-b border-gray-100 pb-3 flex items-center gap-2">
                          <Share2 className="w-4 h-4 text-[#800000]" />
                          <h3 className="font-serif text-sm font-bold text-[#800000] uppercase tracking-wider">Social Media Integrations</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">LinkedIn Corporate Page</label>
                            <input
                              type="url"
                              value={settingsForm.linkedinUrl || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, linkedinUrl: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              placeholder="https://linkedin.com/company/..."
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Facebook Page</label>
                            <input
                              type="url"
                              value={settingsForm.facebookUrl || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, facebookUrl: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              placeholder="https://facebook.com/..."
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Instagram Profile</label>
                            <input
                              type="url"
                              value={settingsForm.instagramUrl || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              placeholder="https://instagram.com/..."
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Twitter / X Handle</label>
                            <input
                              type="url"
                              value={settingsForm.twitterUrl || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, twitterUrl: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              placeholder="https://twitter.com/..."
                            />
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">YouTube Channel</label>
                            <input
                              type="url"
                              value={settingsForm.youtubeUrl || ''}
                              onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                              placeholder="https://youtube.com/..."
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 4: Footer Configurations */}
                      <div className="bg-[#fcfaf7] border border-[#80000010] p-6 shadow-sm space-y-6 rounded-none">
                        <div className="border-b border-gray-150 pb-3 flex items-center gap-2">
                          <Compass className="w-4 h-4 text-[#800000]" />
                          <h3 className="font-serif text-sm font-bold text-[#800000] uppercase tracking-wider">Footer Content Details</h3>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Footer Branding Description</label>
                          <textarea
                            rows={3}
                            value={settingsForm.footerDesc || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, footerDesc: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none bg-white focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] resize-y"
                            required
                          />
                          <p className="text-[9px] text-gray-400 font-sans">A short professional description displayed in the footer next to the logo.</p>
                        </div>

                        <div className="flex flex-col gap-1.5 pt-4 border-t border-gray-150">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Copyright Notice Text</label>
                          <input
                            type="text"
                            value={settingsForm.copyrightText || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, copyrightText: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none bg-white focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                            required
                          />
                          <p className="text-[9px] text-gray-400 font-sans">Displayed at the absolute bottom footer line. Usually includes year and name.</p>
                        </div>
                      </div>

                      {/* Section 5: SEO Configurations */}
                      <div className="bg-white border border-[#80000010] p-6 shadow-sm space-y-6 rounded-none">
                        <div className="border-b border-gray-100 pb-3 flex items-center gap-2">
                          <Search className="w-4 h-4 text-[#800000]" />
                          <h3 className="font-serif text-sm font-bold text-[#800000] uppercase tracking-wider">SEO & Search Engine Configuration</h3>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Global Meta Title (Meta Title)</label>
                          <input
                            type="text"
                            value={settingsForm.metaTitle || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, metaTitle: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                            required
                          />
                          <p className="text-[9px] text-gray-400 font-sans">Optimized browser tab heading when landing on the home portal.</p>
                        </div>

                        <div className="flex flex-col gap-1.5 pt-4 border-t border-gray-50">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Global Meta Description</label>
                          <textarea
                            rows={3}
                            value={settingsForm.metaDescription || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, metaDescription: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] resize-y"
                            required
                          />
                          <p className="text-[9px] text-gray-400 font-sans">Used by search crawlers for indexing summaries on SERP pages.</p>
                        </div>

                        <div className="flex flex-col gap-1.5 pt-4 border-t border-gray-50">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Global Meta Keywords (Comma-Separated)</label>
                          <input
                            type="text"
                            value={settingsForm.metaKeywords || ''}
                            onChange={(e) => setSettingsForm({ ...settingsForm, metaKeywords: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-200 text-xs text-gray-800 rounded-none focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
                          />
                        </div>
                      </div>

                      {/* Action Controls at the bottom */}
                      <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                        <span className="text-[10px] text-gray-500 font-mono italic">Ensure all branding details are verified before syncing.</span>
                        <button
                          type="submit"
                          className="px-6 py-3 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-widest rounded-none shadow transition-all duration-300 cursor-pointer"
                        >
                          Save Settings Changes
                        </button>
                      </div>
                    </form>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          )}

        </main>
      </div>

      {/* COMPREHENSIVE MODAL FOR CREATING AND UPDATING RECORDS */}
      <AnimatePresence>
        {modalType && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto select-none" id="cms-crud-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full rounded-none border border-[#80000015] shadow-2xl overflow-hidden relative"
              id="cms-modal-body"
            >
              {/* Premium Gold Accent top line */}
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#D4AF37]" />

              <div className="px-6 py-4 bg-[#800000] text-white flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest">Balaji Database Gate</span>
                  <h3 className="font-serif text-base font-bold text-white capitalize mt-0.5">
                    {editItem ? 'Edit' : 'Create'} {modalType}
                  </h3>
                </div>
                <button 
                  onClick={() => { setModalType(null); setEditItem(null); }}
                  className="p-1.5 hover:bg-white/10 text-white hover:text-[#D4AF37] rounded-none transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto" id="modal-crud-form">
                
                {/* A. SERVICES FIELDS */}
                {modalType === 'service' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Service Name / Title</label>
                      <input 
                        type="text" 
                        required
                        value={serviceForm.title}
                        onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Category</label>
                        <select
                          value={serviceForm.category}
                          onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none bg-white"
                        >
                          <option value="recruitment">Recruitment</option>
                          <option value="consulting">Consulting</option>
                          <option value="management">Management</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Lucide Icon Name</label>
                        <input 
                          type="text" 
                          value={serviceForm.iconName}
                          onChange={(e) => setServiceForm({ ...serviceForm, iconName: e.target.value })}
                          placeholder="Briefcase, Crown, Users, TrendingUp..."
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Short Pitch Description</label>
                      <input 
                        type="text" 
                        required
                        value={serviceForm.shortDescription}
                        onChange={(e) => setServiceForm({ ...serviceForm, shortDescription: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Full In-depth Offering</label>
                      <textarea 
                        value={serviceForm.longDescription}
                        onChange={(e) => setServiceForm({ ...serviceForm, longDescription: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Key Features (One feature per line)</label>
                      <textarea 
                        value={serviceForm.featuresString}
                        onChange={(e) => setServiceForm({ ...serviceForm, featuresString: e.target.value })}
                        rows={3}
                        placeholder="Comprehensive profiling&#10;Background checks&#10;Cultural alignment assessments"
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-xs font-mono rounded-none"
                      />
                    </div>
                  </div>
                )}

                {/* B. GALLERY FIELDS */}
                {modalType === 'gallery' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Moment Title</label>
                      <input 
                        type="text" 
                        required
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Division Category</label>
                        <select
                          value={galleryForm.category}
                          onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none bg-white"
                        >
                          <option value="office">Corporate Office</option>
                          <option value="team">Our Sourcing Team</option>
                          <option value="events">Recruitment Events</option>
                          <option value="consulting">HR Consulting</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Status</label>
                        <select
                          value={galleryForm.status}
                          onChange={(e) => setGalleryForm({ ...galleryForm, status: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none bg-white"
                        >
                          <option value="active">Active (Visible)</option>
                          <option value="inactive">Inactive (Hidden)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Image / Photo Source</label>
                        <span className="text-[9px] text-[#800000] font-bold uppercase tracking-widest bg-[#80000010] px-1.5 py-0.5">Required</span>
                      </div>
                      
                      <div className="border border-gray-200 p-3 bg-[#fdfcfb] space-y-3">
                        {/* URL Option */}
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Option A: Paste Web Image URL</label>
                          <input 
                            type="text" 
                            value={galleryForm.imageUrl.startsWith('data:') ? '' : galleryForm.imageUrl}
                            onChange={(e) => setGalleryForm({ ...galleryForm, imageUrl: e.target.value })}
                            placeholder="https://images.unsplash.com/photo-..."
                            className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-xs font-mono rounded-none bg-white"
                          />
                        </div>

                        {/* Separator Divider */}
                        <div className="flex items-center gap-2">
                          <div className="h-[1px] bg-gray-200 flex-1"></div>
                          <span className="text-[9px] font-mono text-gray-400 font-bold uppercase">OR</span>
                          <div className="h-[1px] bg-gray-200 flex-1"></div>
                        </div>

                        {/* File Upload Option */}
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Option B: Upload Local Photo</label>
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  if (typeof reader.result === 'string') {
                                    setGalleryForm({ ...galleryForm, imageUrl: reader.result });
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:border file:border-[#800000]/20 file:text-[10px] file:font-bold file:uppercase file:tracking-wider file:bg-white file:text-[#800000] hover:file:bg-[#80000010] file:cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Preview Box */}
                      {galleryForm.imageUrl && (
                        <div className="mt-3 border border-[#80000010] p-2 bg-white flex items-center gap-3">
                          <img 
                            src={galleryForm.imageUrl} 
                            alt="Live Preview" 
                            className="w-14 h-14 object-cover border border-gray-200" 
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=150&q=80';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[9px] font-mono font-bold text-green-700 uppercase tracking-widest bg-green-50 px-1 py-0.5 rounded-none">Active Selection</span>
                            <p className="text-[10px] text-gray-500 truncate mt-1">
                              {galleryForm.imageUrl.startsWith('data:') ? 'Local file selected (Base64 data stream)' : galleryForm.imageUrl}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setGalleryForm({ ...galleryForm, imageUrl: '' })}
                            className="text-[10px] font-mono font-bold text-red-600 hover:underline px-2 py-1"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Brief Description / Captions</label>
                      <textarea 
                        value={galleryForm.description}
                        onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>
                  </div>
                )}

                {/* C. TEAM FIELDS */}
                {modalType === 'team' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={teamForm.name}
                          onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Corporate Designation</label>
                        <input 
                          type="text" 
                          required
                          value={teamForm.position}
                          onChange={(e) => setTeamForm({ ...teamForm, position: e.target.value })}
                          placeholder="Principal Consultant, Head of Staffing..."
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">LinkedIn Profile Link</label>
                        <input 
                          type="text" 
                          value={teamForm.linkedin}
                          onChange={(e) => setTeamForm({ ...teamForm, linkedin: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-xs font-mono rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Corporate Email Address</label>
                        <input 
                          type="email" 
                          value={teamForm.email}
                          onChange={(e) => setTeamForm({ ...teamForm, email: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Profile Photo / Image</label>
                        <span className="text-[9px] text-[#800000] font-bold uppercase tracking-widest bg-[#80000010] px-1.5 py-0.5">Required</span>
                      </div>
                      
                      <div className="border border-gray-200 p-3 bg-[#fdfcfb] space-y-3">
                        {/* URL Option */}
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Option A: Paste Web Photo URL</label>
                          <input 
                            type="text" 
                            value={teamForm.imageUrl.startsWith('data:') ? '' : teamForm.imageUrl}
                            onChange={(e) => setTeamForm({ ...teamForm, imageUrl: e.target.value })}
                            placeholder="https://images.unsplash.com/photo-..."
                            className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-xs font-mono rounded-none bg-white"
                          />
                        </div>

                        {/* Separator Divider */}
                        <div className="flex items-center gap-2">
                          <div className="h-[1px] bg-gray-200 flex-1"></div>
                          <span className="text-[9px] font-mono text-gray-400 font-bold uppercase">OR</span>
                          <div className="h-[1px] bg-gray-200 flex-1"></div>
                        </div>

                        {/* File Upload Option */}
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Option B: Upload Local Photo</label>
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  if (typeof reader.result === 'string') {
                                    setTeamForm({ ...teamForm, imageUrl: reader.result });
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:border file:border-[#800000]/20 file:text-[10px] file:font-bold file:uppercase file:tracking-wider file:bg-white file:text-[#800000] hover:file:bg-[#80000010] file:cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Preview Box */}
                      {teamForm.imageUrl && (
                        <div className="mt-3 border border-[#80000010] p-2 bg-white flex items-center gap-3">
                          <img 
                            src={teamForm.imageUrl} 
                            alt="Live Preview" 
                            className="w-14 h-14 object-cover border border-gray-200" 
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[9px] font-mono font-bold text-green-700 uppercase tracking-widest bg-green-50 px-1 py-0.5 rounded-none">Active Selection</span>
                            <p className="text-[10px] text-gray-500 truncate mt-1">
                              {teamForm.imageUrl.startsWith('data:') ? 'Local file selected (Base64 data stream)' : teamForm.imageUrl}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setTeamForm({ ...teamForm, imageUrl: '' })}
                            className="text-[10px] font-mono font-bold text-red-600 hover:underline px-2 py-1"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Expertise Biography Summary</label>
                      <textarea 
                        value={teamForm.bio}
                        onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>
                  </div>
                )}

                {/* D. TESTIMONIAL FIELDS */}
                {modalType === 'testimonial' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Customer Name</label>
                        <input 
                          type="text" 
                          required
                          value={testimonialForm.name}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Enterprise Rating (1-5)</label>
                        <select
                          value={testimonialForm.rating}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none bg-white"
                        >
                          <option value="5">5 Stars (Excellent)</option>
                          <option value="4">4 Stars (High-Quality)</option>
                          <option value="3">3 Stars (Adequate)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Designation / Role</label>
                        <input 
                          type="text" 
                          required
                          value={testimonialForm.role}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
                          placeholder="VP Human Resources, Managing Director..."
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Company / Organization</label>
                        <input 
                          type="text" 
                          required
                          value={testimonialForm.company}
                          onChange={(e) => setTestimonialForm({ ...testimonialForm, company: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Avatar Photo / Image</label>
                        <span className="text-[9px] text-[#800000] font-bold uppercase tracking-widest bg-[#80000010] px-1.5 py-0.5">Optional</span>
                      </div>
                      
                      <div className="border border-gray-200 p-3 bg-[#fdfcfb] space-y-3">
                        {/* URL Option */}
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Option A: Paste Web Photo URL</label>
                          <input 
                            type="text" 
                            value={testimonialForm.imageUrl.startsWith('data:') ? '' : testimonialForm.imageUrl}
                            onChange={(e) => setTestimonialForm({ ...testimonialForm, imageUrl: e.target.value })}
                            placeholder="https://images.unsplash.com/photo-..."
                            className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-xs font-mono rounded-none bg-white"
                          />
                        </div>

                        {/* Separator Divider */}
                        <div className="flex items-center gap-2">
                          <div className="h-[1px] bg-gray-200 flex-1"></div>
                          <span className="text-[9px] font-mono text-gray-400 font-bold uppercase">OR</span>
                          <div className="h-[1px] bg-gray-200 flex-1"></div>
                        </div>

                        {/* File Upload Option */}
                        <div>
                          <label className="block text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider mb-1">Option B: Upload Local Photo</label>
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  if (typeof reader.result === 'string') {
                                    setTestimonialForm({ ...testimonialForm, imageUrl: reader.result });
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:border file:border-[#800000]/20 file:text-[10px] file:font-bold file:uppercase file:tracking-wider file:bg-white file:text-[#800000] hover:file:bg-[#80000010] file:cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Preview Box */}
                      {testimonialForm.imageUrl && (
                        <div className="mt-3 border border-[#80000010] p-2 bg-white flex items-center gap-3">
                          <img 
                            src={testimonialForm.imageUrl} 
                            alt="Live Preview" 
                            className="w-14 h-14 object-cover border border-gray-200" 
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[9px] font-mono font-bold text-green-700 uppercase tracking-widest bg-green-50 px-1 py-0.5 rounded-none">Active Selection</span>
                            <p className="text-[10px] text-gray-500 truncate mt-1">
                              {testimonialForm.imageUrl.startsWith('data:') ? 'Local file selected (Base64 data stream)' : testimonialForm.imageUrl}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setTestimonialForm({ ...testimonialForm, imageUrl: '' })}
                            className="text-[10px] font-mono font-bold text-red-600 hover:underline px-2 py-1"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Feedback Endorsement Text</label>
                      <textarea 
                        required
                        value={testimonialForm.feedback}
                        onChange={(e) => setTestimonialForm({ ...testimonialForm, feedback: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>
                  </div>
                )}

                {/* E. USER SETTINGS FIELDS (Super Admins only) */}
                {modalType === 'user' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Staff Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={userForm.name}
                          onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">System Username</label>
                        <input 
                          type="text" 
                          required
                          value={userForm.username}
                          onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">Corporate Email</label>
                        <input 
                          type="email" 
                          required
                          value={userForm.email}
                          onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">System Role</label>
                        <select
                          value={userForm.role}
                          onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none bg-white"
                        >
                          <option value="super_admin">Super Admin (Full Access)</option>
                          <option value="admin">Admin (Website Content + Reviews)</option>
                          <option value="editor">Editor (Limited Text Edits)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1">
                        Security Password {editItem && '(Leave blank to retain current)'}
                      </label>
                      <input 
                        type="password" 
                        required={!editItem}
                        value={userForm.password}
                        onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 focus:outline-none focus:border-[#800000] text-sm rounded-none"
                      />
                    </div>
                  </div>
                )}

                {/* MODAL ACTION CONTROL FOOTER */}
                <div className="border-t border-gray-100 pt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => { setModalType(null); setEditItem(null); }}
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold uppercase tracking-wider rounded-none cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#800000] hover:bg-[#600000] text-white text-[10px] font-bold uppercase tracking-wider rounded-none cursor-pointer"
                  >
                    {editItem ? 'Save Updates' : 'Launch Asset'}
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
