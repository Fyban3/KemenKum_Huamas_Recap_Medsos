import { useState, useMemo } from 'react';
import backupData from './rekap_humas_backup_2026-07-01.json';
import { 
  FileText, 
  Globe, 
  Smile, 
  Users, 
  Plus, 
  Search, 
  TrendingUp, 
  Eye, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Menu,
  Bell,
  ChevronRight,
  Database,
  ExternalLink,
  Tag,
  Calendar,
  Share2,
  Layers,
  BookOpen,
  ArrowUpDown,
  Download,
  Info,
  Trash2,
  Settings,
  Heart,
  MessageSquare
} from 'lucide-react';

// Custom SVG Brand Icons for publication links
const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.56 49.56 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const TiktokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

function App() {
  const [activeTab, setActiveTab] = useState('releases'); // releases, monitoring, keywords

  // Original Releases State
  const [publications, setPublications] = useState(backupData.publications || []);
  const [activeSourceFilter, setActiveSourceFilter] = useState('all');
  const [activeTypeFilter, setActiveTypeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Release Form State
  const [title, setTitle] = useState('');
  const [contentType, setContentType] = useState('Berita');
  const [contentKind, setContentKind] = useState('Foto');
  const [sourceType, setSourceType] = useState('internal');
  const [pubDate, setPubDate] = useState(new Date().toISOString().split('T')[0]);
  const [tagsInput, setTagsInput] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');

  // ----------------------------------------------------
  // SOCIAL MEDIA MONITORING STATE
  // ----------------------------------------------------
  const [trackedKeywords, setTrackedKeywords] = useState([
    { id: 1, text: '#KemenkumhamKepri', type: 'hashtag', mentions: 1450, engagement: 24800, sentiment: 'Positif', trend: 'up', active: true },
    { id: 2, text: '#KumhamPasti', type: 'hashtag', mentions: 980, engagement: 18500, sentiment: 'Positif', trend: 'stable', active: true },
    { id: 3, text: 'Kanwil Kepri', type: 'keyword', mentions: 540, engagement: 4200, sentiment: 'Netral', trend: 'up', active: true },
    { id: 4, text: 'Layanan Paspor', type: 'keyword', mentions: 320, engagement: 2100, sentiment: 'Negatif', trend: 'down', active: true },
    { id: 5, text: '#ImigrasiBatam', type: 'hashtag', mentions: 890, engagement: 12400, sentiment: 'Positif', trend: 'up', active: true },
  ]);

  const [socialFeed, setSocialFeed] = useState([
    {
      id: 1,
      username: '@kemenkumham_kepri',
      platform: 'instagram',
      content: 'Kunjungan kerja Kepala Kantor Wilayah dalam rangka evaluasi pembangunan Zona Integritas di jajaran UPT. #KemenkumhamKepri #KumhamPasti',
      keyword: '#KemenkumhamKepri',
      likes: 1240,
      comments: 42,
      sentiment: 'Positif',
      date: '2026-07-15 14:32'
    },
    {
      id: 2,
      username: 'budi_traveler',
      platform: 'twitter_x',
      content: 'Mengurus paspor di Kanwil Kepri sekarang jauh lebih cepat dan transparan! Pelayanan yang sangat baik.',
      keyword: 'Kanwil Kepri',
      likes: 85,
      comments: 12,
      sentiment: 'Positif',
      date: '2026-07-15 11:15'
    },
    {
      id: 3,
      username: 'kepri_news',
      platform: 'facebook',
      content: 'Antrean Layanan Paspor di imigrasi batam mengalami lonjakan signifikan pagi ini. Warga diimbau mendaftar online. #ImigrasiBatam',
      keyword: 'Layanan Paspor',
      likes: 410,
      comments: 98,
      sentiment: 'Negatif',
      date: '2026-07-14 09:40'
    },
    {
      id: 4,
      username: 'kumham_story',
      platform: 'tiktok',
      content: 'Keseruan sosialisasi pencegahan pelanggaran Hak Kekayaan Intelektual (KI) di Tanjungpinang! Seru banget edukasinya 🤩✨ #KumhamPasti',
      keyword: '#KumhamPasti',
      likes: 5400,
      comments: 184,
      sentiment: 'Positif',
      date: '2026-07-14 18:20'
    },
    {
      id: 5,
      username: 'netizen_aktif',
      platform: 'instagram',
      content: 'Mau tanya min, untuk pengaduan dugaan pelanggaran hukum di wilayah Batam bisa lewat mana ya? Terima kasih. @kemenkumham_kepri',
      keyword: 'Kanwil Kepri',
      likes: 24,
      comments: 3,
      sentiment: 'Netral',
      date: '2026-07-13 16:05'
    }
  ]);

  // Form State for new Keyword
  const [newKeywordText, setNewKeywordText] = useState('');
  const [newKeywordType, setNewKeywordType] = useState('hashtag');

  // Filter state for feed
  const [selectedFeedPlatform, setSelectedFeedPlatform] = useState('all');

  // Derived Statistics for Releases Tab
  const stats = useMemo(() => {
    const total = publications.length;
    const internal = publications.filter(p => p.source_type === 'internal').length;
    const external = publications.filter(p => p.source_type === 'eksternal').length;
    const mediaCoverage = publications.filter(p => p.website_url || p.source_type === 'eksternal').length;
    
    let socialLinksCount = 0;
    publications.forEach(p => {
      if (p.facebook_url) socialLinksCount++;
      if (p.instagram_url) socialLinksCount++;
      if (p.youtube_url) socialLinksCount++;
      if (p.tiktok_url) socialLinksCount++;
      if (p.twitter_x_url) socialLinksCount++;
    });

    return { total, internal, external, mediaCoverage, socialLinksCount };
  }, [publications]);

  const contentTypes = useMemo(() => {
    const types = new Set(publications.map(p => p.content_type).filter(Boolean));
    return ['all', ...Array.from(types)];
  }, [publications]);

  const filteredPublications = useMemo(() => {
    return publications.filter(pub => {
      const matchesSource = activeSourceFilter === 'all' || pub.source_type === activeSourceFilter;
      const matchesType = activeTypeFilter === 'all' || pub.content_type === activeTypeFilter;
      
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        pub.title?.toLowerCase().includes(searchLower) || 
        pub.id?.toLowerCase().includes(searchLower) ||
        pub.tags?.some(tag => tag.toLowerCase().includes(searchLower));

      return matchesSource && matchesType && matchesSearch;
    });
  }, [publications, activeSourceFilter, activeTypeFilter, searchQuery]);

  // ----------------------------------------------------
  // SOCIAL MEDIA MONITORING CALCULATIONS
  // ----------------------------------------------------
  const monitoringStats = useMemo(() => {
    let totalMentions = 0;
    let totalEngagement = 0;
    let activeKeywords = 0;

    trackedKeywords.forEach(k => {
      if (k.active) {
        totalMentions += k.mentions;
        totalEngagement += k.engagement;
        activeKeywords++;
      }
    });

    return { totalMentions, totalEngagement, activeKeywords };
  }, [trackedKeywords]);

  // Filter feed by selected platform
  const filteredFeed = useMemo(() => {
    if (selectedFeedPlatform === 'all') return socialFeed;
    return socialFeed.filter(post => post.platform === selectedFeedPlatform);
  }, [socialFeed, selectedFeedPlatform]);

  // Add Release Handler
  const handleAddRelease = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    const newPub = {
      id: `PUB-${pubDate.replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`,
      title,
      content_type: contentType,
      content_kind: contentKind,
      source_type: sourceType,
      publication_date: pubDate,
      tags,
      website_url: websiteUrl,
      instagram_url: instagramUrl,
      facebook_url: facebookUrl,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      raw_input: '',
      notes: ''
    };

    setPublications([newPub, ...publications]);
    
    // Reset Form
    setTitle('');
    setTagsInput('');
    setWebsiteUrl('');
    setInstagramUrl('');
    setFacebookUrl('');
    setShowAddModal(false);
  };

  // Add Keyword / Hashtag Handler
  const handleAddKeyword = (e) => {
    e.preventDefault();
    if (!newKeywordText.trim()) return;

    let text = newKeywordText.trim();
    if (newKeywordType === 'hashtag' && !text.startsWith('#')) {
      text = '#' + text;
    }

    // Check if duplicate
    if (trackedKeywords.some(k => k.text.toLowerCase() === text.toLowerCase())) {
      alert('Kata kunci/Hashtag ini sudah dipantau!');
      return;
    }

    const newKeyword = {
      id: Date.now(),
      text,
      type: newKeywordType,
      mentions: Math.floor(50 + Math.random() * 400),
      engagement: Math.floor(1000 + Math.random() * 8000),
      sentiment: ['Positif', 'Netral', 'Negatif'][Math.floor(Math.random() * 3)],
      trend: ['up', 'stable', 'down'][Math.floor(Math.random() * 3)],
      active: true
    };

    setTrackedKeywords([...trackedKeywords, newKeyword]);

    // Generate simulated social posts matching this new keyword
    const simulatedUsers = ['humas_loker', 'info_kepri', 'masyarakat_peduli', 'paspor_seeker', 'kemenkum_fan'];
    const simulatedPlatforms = ['instagram', 'twitter_x', 'facebook', 'tiktok'];
    const simulatedSentiments = ['Positif', 'Netral', 'Negatif'];
    
    const post1 = {
      id: Date.now() + 1,
      username: '@' + simulatedUsers[Math.floor(Math.random() * simulatedUsers.length)],
      platform: simulatedPlatforms[Math.floor(Math.random() * simulatedPlatforms.length)],
      content: `Informasi rilis terkini terkait pencarian ${text}. Kegiatan sosialisasi berjalan tertib dan dihadiri jajaran kementerian.`,
      keyword: text,
      likes: Math.floor(20 + Math.random() * 300),
      comments: Math.floor(1 + Math.random() * 50),
      sentiment: simulatedSentiments[Math.floor(Math.random() * 3)],
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    const post2 = {
      id: Date.now() + 2,
      username: '@' + simulatedUsers[Math.floor(Math.random() * simulatedUsers.length)],
      platform: simulatedPlatforms[Math.floor(Math.random() * simulatedPlatforms.length)],
      content: `Saya sangat mendukung upaya digitalisasi sistem antrean Kemenkumham Kanwil Kepri. Semoga bisa dilacak melalui kata kunci ${text}. MANTAP!`,
      keyword: text,
      likes: Math.floor(50 + Math.random() * 800),
      comments: Math.floor(5 + Math.random() * 120),
      sentiment: 'Positif',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setSocialFeed([post1, post2, ...socialFeed]);
    setNewKeywordText('');
  };

  const handleToggleKeyword = (id) => {
    setTrackedKeywords(trackedKeywords.map(k => {
      if (k.id === id) return { ...k, active: !k.active };
      return k;
    }));
  };

  const handleDeleteKeyword = (id) => {
    setTrackedKeywords(trackedKeywords.filter(k => k.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Official Government Top Bar */}
      <div className="bg-amber-500 h-1.5 w-full bg-gradient-to-r from-red-650 via-amber-500 to-blue-805" />
      
      {/* Corporate Header / Navbar */}
      <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Government Emblem Mock */}
            <div className="h-12 w-12 rounded-full bg-blue-800 border-2 border-amber-400 flex items-center justify-center text-white font-extrabold text-[9px] text-center shadow-md leading-tight">
              PENG<br/>AYOMAN
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-lg text-blue-900">PORTAL HUMAS INTEGRASI</span>
                <span className="text-[9px] bg-amber-100 text-amber-850 px-2 py-0.5 rounded-full font-bold uppercase border border-amber-300">Statistik</span>
              </div>
              <span className="text-xs block text-slate-500 font-semibold -mt-0.5">Kantor Wilayah Kementerian Hukum dan HAM Kepulauan Riau</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-bold text-blue-900">Selamat Datang, Admin Humas</span>
              <span className="text-[10px] text-slate-400">Unit Pelaksana Teknis Kepri</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="relative">
              <button className="p-2 text-slate-500 hover:text-blue-900 hover:bg-slate-100 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-650 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Tab Navigation System */}
        <div className="flex border border-slate-200 mb-8 bg-white p-2 rounded-2xl shadow-sm gap-2">
          <button 
            onClick={() => setActiveTab('releases')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'releases' 
                ? 'bg-blue-900 text-white shadow-sm' 
                : 'text-slate-650 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Rilis Berita & Liputan</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('monitoring')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'monitoring' 
                ? 'bg-blue-900 text-white shadow-sm' 
                : 'text-slate-650 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Monitor Sosial Media</span>
          </button>

          <button 
            onClick={() => setActiveTab('keywords')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'keywords' 
                ? 'bg-blue-900 text-white shadow-sm' 
                : 'text-slate-650 hover:text-blue-900 hover:bg-slate-50'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>Kata Kunci & Hashtag</span>
          </button>
        </div>

        {/* ==================================================== */}
        {/* TAB 1: RILIS BERITA & LIPUTAN (ORIGINAL VIEW) */}
        {/* ==================================================== */}
        {activeTab === 'releases' && (
          <div>
            {/* Welcome Announcement Board */}
            <div className="bg-blue-900 text-white rounded-3xl p-6 md:p-8 mb-8 shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-850/50 skew-x-12 transform origin-top-right pointer-events-none" />
              <div className="relative z-10 max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-amber-400 text-blue-950 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">Informasi Publik</span>
                  <span className="text-xs text-blue-200">Terintegrasi Database Lokal</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
                  Sistem Pelaporan & Rekapitulasi Rilis Berita Humas
                </h1>
                <p className="text-blue-100 text-sm leading-relaxed max-w-2xl">
                  Portal monitoring sebaran rilis pers, liputan media eksternal, dan tautan sosial media resmi Kantor Wilayah Kementerian Hukum dan HAM Kepulauan Riau.
                </p>
                <div className="mt-6 flex flex-wrap gap-4 items-center">
                  <button 
                    onClick={() => setShowAddModal(true)}
                    className="px-5 py-2.5 bg-amber-400 hover:bg-amber-350 text-blue-955 font-bold text-xs rounded-xl shadow-lg transition-all duration-200 flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>INPUT RILIS BARU</span>
                  </button>
                  <div className="flex items-center gap-2 text-xs text-blue-200">
                    <Database className="w-4 h-4 text-amber-400" />
                    <span>Terhubung: <strong>{stats.total} data publikasi</strong> per 01 Juli 2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Informative Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Publikasi</span>
                  <div className="p-2 rounded-xl bg-blue-100 text-blue-900 border border-blue-200">
                    <FileText className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-blue-900">{stats.total}</p>
                <p className="text-xs text-slate-455 mt-1 font-semibold flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-blue-500" />
                  Penyusunan berkala humas
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Media Coverage</span>
                  <div className="p-2 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-200">
                    <Globe className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-emerald-900">{stats.mediaCoverage}</p>
                <p className="text-xs text-slate-455 mt-1 font-semibold">
                  <span className="text-emerald-600 font-bold">{Math.round((stats.mediaCoverage / stats.total) * 100)}%</span> dari total publikasi
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Distribusi Sumber</span>
                  <div className="p-2 rounded-xl bg-purple-100 text-purple-900 border border-purple-200">
                    <Layers className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-purple-900">
                  {stats.internal} <span className="text-sm font-semibold text-slate-400">Int</span>
                  <span className="text-slate-350 text-xs mx-1.5">/</span>
                  <span className="text-xl font-bold text-slate-500">{stats.external} <span className="text-xs font-semibold text-slate-400">Eks</span></span>
                </p>
                <p className="text-xs text-slate-455 mt-1 font-semibold">Sebaran media rilis daerah</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">Penyebaran Sosial</span>
                  <div className="p-2 rounded-xl bg-amber-100 text-amber-900 border border-amber-200">
                    <Share2 className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-3xl font-black text-amber-800">{stats.socialLinksCount}</p>
                <p className="text-xs text-slate-455 mt-1 font-semibold">Total tautan media sosial</p>
              </div>
            </div>

            {/* Data Filter & Table Card */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
              
              {/* Action Bar Header */}
              <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-blue-900 flex items-center gap-2">
                    <span>Daftar Liputan Humas Wilayah</span>
                    <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-bold">({filteredPublications.length} Baris)</span>
                  </h2>
                  <p className="text-slate-500 text-xs mt-0.5">Gunakan filter di bawah untuk memilah rilis berdasarkan kategori atau pencarian judul</p>
                </div>
                
                {/* Filter controls */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  {/* Search input */}
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input 
                      type="text"
                      placeholder="Cari rilis, tag, atau ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  {/* Source filter tabs */}
                  <div className="flex bg-slate-200/60 p-1 rounded-xl border border-slate-200 w-full sm:w-auto">
                    {['all', 'internal', 'eksternal'].map((src) => (
                      <button
                        key={src}
                        onClick={() => setActiveSourceFilter(src)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                          activeSourceFilter === src 
                            ? 'bg-blue-900 text-white shadow-sm' 
                            : 'text-slate-650 hover:text-blue-900'
                        }`}
                      >
                        {src === 'all' ? 'Semua' : src}
                      </button>
                    ))}
                  </div>

                  {/* Content Type selection */}
                  <select
                    value={activeTypeFilter}
                    onChange={(e) => setActiveTypeFilter(e.target.value)}
                    className="w-full sm:w-auto bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-700 font-semibold focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="all">Semua Tipe Konten</option>
                    {contentTypes.filter(t => t !== 'all').map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                      <th className="py-4 px-6">Informasi Berita / Rilis</th>
                      <th className="py-4 px-6">Sumber / Klasifikasi</th>
                      <th className="py-4 px-6">Tanggal Rilis</th>
                      <th className="py-4 px-6">Tautan Dokumen Pendukung</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredPublications.length > 0 ? (
                      filteredPublications.map((pub) => (
                        <tr key={pub.id} className="hover:bg-slate-50/80 transition-colors group">
                          {/* Title & tags */}
                          <td className="py-4 px-6">
                            <div className="max-w-xs md:max-w-xl">
                              <p className="font-bold text-slate-850 group-hover:text-blue-900 leading-relaxed text-sm">
                                {pub.title}
                              </p>
                              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                                <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                                  {pub.id}
                                </span>
                                {pub.tags && pub.tags.map((tag, idx) => (
                                  <span key={idx} className="text-[9px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full border border-blue-100 flex items-center gap-0.5">
                                    <Tag className="w-2.5 h-2.5" />
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </td>
                          
                          {/* Classification info */}
                          <td className="py-4 px-6">
                            <div className="flex flex-col gap-1.5">
                              <span className={`inline-self-start text-[10px] font-black px-2 py-0.5 rounded-md border uppercase tracking-wider ${
                                pub.source_type === 'internal' 
                                  ? 'bg-blue-50 text-blue-800 border-blue-200' 
                                  : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              }`}>
                                {pub.source_type}
                              </span>
                              <span className="text-xs text-slate-505 font-semibold flex items-center gap-1">
                                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                                {pub.content_type || 'Umum'} ({pub.content_kind || 'Media'})
                              </span>
                            </div>
                          </td>

                          {/* Date */}
                          <td className="py-4 px-6 text-slate-650 font-mono text-xs">
                            <div className="flex items-center gap-1.5 font-semibold">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" />
                              {pub.publication_date || 'N/A'}
                            </div>
                          </td>

                          {/* Publication links */}
                          <td className="py-4 px-6">
                            <div className="flex flex-wrap items-center gap-2">
                              {pub.facebook_url && (
                                <a href={pub.facebook_url} target="_blank" rel="noreferrer" className="p-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors" title="Facebook">
                                  <FacebookIcon className="w-4 h-4" />
                                </a>
                              )}
                              {pub.instagram_url && (
                                <a href={pub.instagram_url} target="_blank" rel="noreferrer" className="p-2 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl hover:bg-rose-100 transition-colors" title="Instagram">
                                  <InstagramIcon className="w-4 h-4" />
                                </a>
                              )}
                              {pub.youtube_url && (
                                <a href={pub.youtube_url} target="_blank" rel="noreferrer" className="p-2 bg-red-50 text-red-700 border border-red-200 rounded-xl hover:bg-red-100 transition-colors" title="YouTube">
                                  <YoutubeIcon className="w-4 h-4" />
                                </a>
                              )}
                              {pub.twitter_x_url && (
                                <a href={pub.twitter_x_url} target="_blank" rel="noreferrer" className="p-2 bg-slate-100 text-slate-700 border border-slate-300 rounded-xl hover:bg-slate-200 transition-colors" title="Twitter/X">
                                  <TwitterIcon className="w-4 h-4" />
                                </a>
                              )}
                              {pub.website_url && (
                                <a href={pub.website_url} target="_blank" rel="noreferrer" className="p-2 bg-blue-50 text-blue-800 border border-blue-250 rounded-xl hover:bg-blue-100 transition-colors font-bold text-xs flex items-center gap-1" title="Lihat Website Berita Utama">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>Website</span>
                                </a>
                              )}
                              {!pub.facebook_url && !pub.instagram_url && !pub.youtube_url && !pub.twitter_x_url && !pub.website_url && (
                                <span className="text-slate-400 text-xs italic">Tidak ada tautan</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="py-20 text-center text-slate-450 text-sm">
                          <AlertTriangle className="w-10 h-10 text-slate-350 mx-auto mb-2" />
                          <p className="font-bold text-slate-500">Data Tidak Ditemukan</p>
                          <p className="text-xs text-slate-400 mt-1">Coba periksa kembali ejaan kata kunci pencarian Anda.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 2: MONITOR SOSIAL MEDIA (NEW ANALYTICS VIEW) */}
        {/* ==================================================== */}
        {activeTab === 'monitoring' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Intro banner */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-amber-400 text-blue-955 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">Social Listening</span>
                  <span className="text-xs text-blue-200">Real-time Hashtag & Mention Tracker</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
                  Dashboard Pemantauan Statistik Sosial Media Korporat
                </h1>
                <p className="text-blue-100 text-sm leading-relaxed max-w-2xl">
                  Lacak sebaran pembicaraan instansi secara real-time. Dapatkan matriks volume mention, engagement rate, dan analisis sentiment terpadu di lintas platform.
                </p>
              </div>
            </div>

            {/* Social Monitor Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-2">Total Volume Mentions</span>
                <p className="text-3xl font-black text-blue-900">{monitoringStats.totalMentions.toLocaleString()}</p>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+12.4% vs Minggu Lalu</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-2">Total Engagements</span>
                <p className="text-3xl font-black text-indigo-900">{monitoringStats.totalEngagement.toLocaleString()}</p>
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold mt-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+8.2% likes & shares</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-2">Sentiment Positif</span>
                <p className="text-3xl font-black text-emerald-800">76.4%</p>
                <div className="flex items-center gap-1 text-xs text-slate-505 mt-1 font-semibold">
                  <Smile className="w-4 h-4 text-emerald-600" />
                  <span>Berdasarkan sentimen rilis</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-2">Target Kata Kunci</span>
                <p className="text-3xl font-black text-slate-800">{monitoringStats.activeKeywords} <span className="text-xs font-semibold text-slate-400">Aktif</span></p>
                <div className="flex items-center gap-1.5 text-xs text-blue-700 font-bold mt-1">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Sedang dipantau sistem</span>
                </div>
              </div>
            </div>

            {/* Visual Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Trend Chart (SVG) */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-blue-900 mb-1">Tren Sentimen Publik (7 Hari Terakhir)</h3>
                  <p className="text-slate-500 text-xs mb-6">Volume pergerakan sentimen mentions terhadap instansi</p>
                </div>
                <div className="h-60 w-full relative">
                  <svg viewBox="0 0 500 240" className="w-full h-full">
                    <defs>
                      <linearGradient id="posGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.0"/>
                      </linearGradient>
                      <linearGradient id="negGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.15"/>
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0"/>
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="40" y1="40" x2="480" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="90" x2="480" y2="90" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="140" x2="480" y2="140" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="40" y1="190" x2="480" y2="190" stroke="#e2e8f0" strokeWidth="1.5" />
                    
                    {/* Y Axis Labels */}
                    <text x="12" y="44" className="text-[10px] fill-slate-400 font-bold font-mono">100%</text>
                    <text x="15" y="94" className="text-[10px] fill-slate-400 font-bold font-mono">50%</text>
                    <text x="15" y="144" className="text-[10px] fill-slate-400 font-bold font-mono">25%</text>
                    <text x="20" y="194" className="text-[10px] fill-slate-400 font-bold font-mono">0%</text>

                    {/* X Axis Labels */}
                    <text x="40" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Sen</text>
                    <text x="113" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Sel</text>
                    <text x="186" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Rab</text>
                    <text x="259" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Kam</text>
                    <text x="332" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Jum</text>
                    <text x="405" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Sab</text>
                    <text x="468" y="215" className="text-[10px] fill-slate-455 font-bold text-center">Min</text>

                    {/* Positive Area & Path */}
                    <path d="M40 190 L 40 110 L 113 100 L 186 65 L 259 80 L 332 50 L 405 60 L 470 45 L 470 190 Z" fill="url(#posGrad)" />
                    <path d="M40 110 L 113 100 L 186 65 L 259 80 L 332 50 L 405 60 L 470 45" fill="none" stroke="#10b981" strokeWidth="3.5" strokeLinecap="round" />
                    
                    {/* Negative Path */}
                    <path d="M40 190 L 40 170 L 113 160 L 186 175 L 259 150 L 332 170 L 405 155 L 470 160 L 470 190 Z" fill="url(#negGrad)" />
                    <path d="M40 170 L 113 160 L 186 175 L 259 150 L 332 170 L 405 155 L 470 160" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />

                    {/* Neutral Path */}
                    <path d="M40 150 L 113 130 L 186 145 L 259 130 L 332 120 L 405 130 L 470 115" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" />

                    {/* End point markers */}
                    <circle cx="470" cy="45" r="5.5" fill="#10b981" stroke="#fff" strokeWidth="2.5" />
                    <circle cx="470" cy="160" r="5.5" fill="#ef4444" stroke="#fff" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="flex items-center gap-6 mt-4 justify-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                    <span className="font-bold text-slate-655">Positif</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                    <span className="font-bold text-slate-655">Netral</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                    <span className="font-bold text-slate-655">Negatif</span>
                  </div>
                </div>
              </div>

              {/* Platform Share (SVG Bar Chart) */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-blue-900 mb-1">Sebaran Lintas Platform</h3>
                  <p className="text-slate-500 text-xs mb-6">Total posts / mentions di tiap-tiap media sosial</p>
                </div>
                <div className="h-60 w-full relative">
                  <svg viewBox="0 0 360 200" className="w-full h-full">
                    {/* Grid lines */}
                    <line x1="45" y1="20" x2="45" y2="160" stroke="#cbd5e1" strokeWidth="1.5" />
                    <line x1="45" y1="160" x2="340" y2="160" stroke="#cbd5e1" strokeWidth="1.5" />
                    
                    <line x1="45" y1="20" x2="340" y2="20" stroke="#f8fafc" strokeWidth="1.5" />
                    <line x1="45" y1="65" x2="340" y2="65" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="45" y1="110" x2="340" y2="110" stroke="#f1f5f9" strokeWidth="1" />
                    
                    {/* IG */}
                    <rect x="65" y="45" width="24" height="115" rx="3.5" fill="#d946ef" className="opacity-90" />
                    <text x="77" y="35" textAnchor="middle" className="text-[10px] font-black fill-slate-700">620</text>
                    <text x="77" y="176" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-500">IG</text>

                    {/* FB */}
                    <rect x="120" y="85" width="24" height="75" rx="3.5" fill="#3b82f6" className="opacity-90" />
                    <text x="132" y="75" textAnchor="middle" className="text-[10px] font-black fill-slate-700">410</text>
                    <text x="132" y="176" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-500">FB</text>

                    {/* X */}
                    <rect x="175" y="60" width="24" height="100" rx="3.5" fill="#0f172a" className="opacity-90" />
                    <text x="187" y="50" textAnchor="middle" className="text-[10px] font-black fill-slate-700">540</text>
                    <text x="187" y="176" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-500">X</text>

                    {/* TikTok */}
                    <rect x="230" y="30" width="24" height="130" rx="3.5" fill="#111827" className="opacity-90" />
                    <text x="242" y="20" textAnchor="middle" className="text-[10px] font-black fill-slate-700">790</text>
                    <text x="242" y="176" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-500">TikTok</text>

                    {/* YT */}
                    <rect x="285" y="110" width="24" height="50" rx="3.5" fill="#ef4444" className="opacity-90" />
                    <text x="297" y="100" textAnchor="middle" className="text-[10px] font-black fill-slate-700">220</text>
                    <text x="297" y="176" textAnchor="middle" className="text-[10px] font-extrabold fill-slate-500">YT</text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Keyword Performance Table & Social Feed Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Keyword Stats Table */}
              <div className="xl:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-blue-900 mb-1">Kinerja Kata Kunci Terpantau</h3>
                  <p className="text-slate-500 text-xs mb-6">Daftar performa kata kunci dan hashtag yang sedang dimonitor</p>
                  
                  <div className="overflow-x-auto -mx-6">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                          <th className="py-3.5 px-6">Topik / Kata Kunci</th>
                          <th className="py-3.5 px-6">Tipe</th>
                          <th className="py-3.5 px-6 text-center">Volume Mentions</th>
                          <th className="py-3.5 px-6 text-center">Total Engagement</th>
                          <th className="py-3.5 px-6">Sentimen Dominan</th>
                          <th className="py-3.5 px-6 text-center">Tren</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {trackedKeywords.map((k) => (
                          <tr key={k.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3.5 px-6 font-bold text-slate-805">{k.text}</td>
                            <td className="py-3.5 px-6 uppercase font-bold text-[9px] text-slate-500">{k.type}</td>
                            <td className="py-3.5 px-6 text-center font-mono font-bold text-blue-900">{k.mentions.toLocaleString()}</td>
                            <td className="py-3.5 px-6 text-center font-mono font-semibold text-slate-650">{k.engagement.toLocaleString()}</td>
                            <td className="py-3.5 px-6">
                              <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase border ${
                                k.sentiment === 'Positif' 
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-250' 
                                  : k.sentiment === 'Negatif' 
                                  ? 'bg-red-50 text-red-700 border-red-200' 
                                  : 'bg-amber-50 text-amber-700 border-amber-250'
                              }`}>
                                {k.sentiment}
                              </span>
                            </td>
                            <td className="py-3.5 px-6 text-center">
                              {k.trend === 'up' && <span className="text-emerald-600 font-extrabold font-mono">▲ NAIK</span>}
                              {k.trend === 'stable' && <span className="text-slate-500 font-extrabold font-mono">■ STABIL</span>}
                              {k.trend === 'down' && <span className="text-red-505 font-extrabold font-mono">▼ TURUN</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Live Mentions Feed */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-base font-extrabold text-blue-900">Umpan Langsung (Social Feed)</h3>
                    <span className="h-2 w-2 bg-emerald-500 rounded-full animate-ping"></span>
                  </div>
                  <p className="text-slate-500 text-xs mb-4">Postingan terbaru yang cocok dengan kata kunci pantauan</p>
                  
                  {/* Platform Filter Buttons */}
                  <div className="flex flex-wrap gap-1 mb-4 bg-slate-100 p-1 rounded-xl">
                    {['all', 'instagram', 'facebook', 'twitter_x', 'tiktok'].map((platform) => (
                      <button
                        key={platform}
                        onClick={() => setSelectedFeedPlatform(platform)}
                        className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase transition-all flex-1 text-center ${
                          selectedFeedPlatform === platform 
                            ? 'bg-blue-900 text-white shadow-sm' 
                            : 'text-slate-550 hover:text-blue-900'
                        }`}
                      >
                        {platform === 'all' ? 'Semua' : platform === 'twitter_x' ? 'X' : platform}
                      </button>
                    ))}
                  </div>

                  {/* Feed Scroll List */}
                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                    {filteredFeed.length > 0 ? (
                      filteredFeed.map((post) => (
                        <div key={post.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-150 relative hover:border-slate-300 transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-blue-900">{post.username}</span>
                              <span className="text-[9px] text-slate-450 font-mono">{post.date}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {post.platform === 'instagram' && <InstagramIcon className="w-3.5 h-3.5 text-pink-600" />}
                              {post.platform === 'facebook' && <FacebookIcon className="w-3.5 h-3.5 text-blue-600" />}
                              {post.platform === 'twitter_x' && <TwitterIcon className="w-3.5 h-3.5 text-slate-800" />}
                              {post.platform === 'tiktok' && <TiktokIcon className="w-3.5 h-3.5 text-slate-900" />}
                              <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                                post.sentiment === 'Positif' 
                                  ? 'bg-emerald-100 text-emerald-800' 
                                  : post.sentiment === 'Negatif' 
                                  ? 'bg-red-100 text-red-800' 
                                  : 'bg-amber-100 text-amber-800'
                              }`}>
                                {post.sentiment}
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-xs text-slate-705 leading-relaxed mb-3">
                            {post.content}
                          </p>

                          <div className="flex items-center justify-between text-[10px] text-slate-500 font-semibold border-t border-slate-200 pt-2.5">
                            <span className="text-[9px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">
                              {post.keyword}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="flex items-center gap-1">
                                <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                                {post.likes}
                              </span>
                              <span className="flex items-center gap-1">
                                <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                                {post.comments}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-12 text-center text-slate-400 text-xs italic">
                        Tidak ada postingan di platform ini.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 3: KATA KUNCI & HASHTAG CONFIGURATION */}
        {/* ==================================================== */}
        {activeTab === 'keywords' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-200">
            {/* Form Column */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm h-fit">
              <h3 className="text-base font-extrabold text-blue-900 mb-1">Tambah Target Pantauan</h3>
              <p className="text-slate-500 text-xs mb-6">Tambah hashtag atau kata kunci unik korporat baru yang ingin dilacak statistiknya</p>
              
              <form onSubmit={handleAddKeyword} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">Tipe Target</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setNewKeywordType('hashtag')}
                      className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
                        newKeywordType === 'hashtag' 
                          ? 'bg-blue-900 text-white shadow-sm' 
                          : 'text-slate-655 hover:text-blue-900'
                      }`}
                    >
                      Hashtag (#)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewKeywordType('keyword')}
                      className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
                        newKeywordType === 'keyword' 
                          ? 'bg-blue-900 text-white shadow-sm' 
                          : 'text-slate-655 hover:text-blue-900'
                      }`}
                    >
                      Kata Kunci
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">Hashtag / Kata Kunci</label>
                  <input 
                    type="text" 
                    required
                    placeholder={newKeywordType === 'hashtag' ? 'Contoh: ImigrasiBatam' : 'Contoh: Layanan Kemenkumham'}
                    value={newKeywordText}
                    onChange={(e) => setNewKeywordText(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-805 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                  />
                  <p className="text-[10px] text-slate-455 mt-1 font-semibold">
                    *Menambahkan kata kunci baru otomatis menyimulasikan data analytics dan postingan media sosial di feed.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-900 hover:bg-blue-850 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>TAMBAH TARGET PANTAPAN</span>
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-extrabold text-blue-900 mb-1">Target Pemantauan Aktif</h3>
              <p className="text-slate-500 text-xs mb-6">Manajemen kata kunci dan status pelacakan data real-time</p>
              
              <div className="space-y-4">
                {trackedKeywords.map((k) => (
                  <div key={k.id} className="p-4 bg-slate-55 border border-slate-200 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-100 text-blue-900 border border-blue-200">
                        <Tag className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-extrabold text-sm text-slate-805 block">{k.text}</span>
                        <span className="text-[10px] text-slate-455 uppercase font-bold flex items-center gap-1">
                          Tipe: {k.type} | Mentions: {k.mentions.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Active Status Switch Button */}
                      <button
                        onClick={() => handleToggleKeyword(k.id)}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black border transition-all ${
                          k.active 
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-350' 
                            : 'bg-slate-100 text-slate-500 border-slate-300'
                        }`}
                      >
                        {k.active ? '● AKTIF' : '○ NON-AKTIF'}
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeleteKeyword(k.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        title="Hapus Pemantauan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Input Press Release Modal (Original releases input) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-blue-900">FORMULIR INPUT RILIS PERS</h3>
                <p className="text-[10px] text-slate-500 uppercase font-bold mt-0.5">Kementerian Hukum & HAM Kepri</p>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-slate-500 hover:text-slate-800 text-xs font-bold hover:bg-slate-200 px-3 py-2 rounded-lg transition-colors border border-slate-300 bg-white"
              >
                TUTUP
              </button>
            </div>
            
            <form onSubmit={handleAddRelease} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Judul Publikasi / Rilis Berita</label>
                <input 
                  type="text" 
                  required
                  placeholder="Masukkan judul rilis..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tipe Konten</label>
                  <select 
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-805 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Berita">Berita</option>
                    <option value="Siaran Pers">Siaran Pers</option>
                    <option value="Ucapan">Ucapan</option>
                    <option value="Infografis">Infografis</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Format Media</label>
                  <select 
                    value={contentKind}
                    onChange={(e) => setContentKind(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-805 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Foto">Foto</option>
                    <option value="Video">Video</option>
                    <option value="Grafis">Grafis</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Sumber Berita</label>
                  <select 
                    value={sourceType}
                    onChange={(e) => setSourceType(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-850 focus:outline-none focus:border-blue-500"
                  >
                    <option value="internal">Internal</option>
                    <option value="eksternal">Eksternal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tanggal Publikasi</label>
                  <input 
                    type="date"
                    value={pubDate}
                    onChange={(e) => setPubDate(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-850 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tags / Kata Kunci (pisahkan dengan koma)</label>
                <input 
                  type="text" 
                  placeholder="Contoh: KI, BPHN, Layanan Publik"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-blue-500 placeholder-slate-400"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <label className="block text-xs font-bold text-blue-900 uppercase tracking-wider mb-2">Tautan Media Pendukung (Opsional)</label>
                <div className="space-y-2">
                  <input 
                    type="url" 
                    placeholder="URL Link Berita Utama"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-blue-500 placeholder-slate-400"
                  />
                  <input 
                    type="url" 
                    placeholder="URL Instagram"
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-blue-500 placeholder-slate-400"
                  />
                  <input 
                    type="url" 
                    placeholder="URL Facebook"
                    value={facebookUrl}
                    onChange={(e) => setFacebookUrl(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:border-blue-500 placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl text-slate-550 text-xs font-bold hover:bg-slate-100 border border-slate-300 transition-colors"
                >
                  BATAL
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-900 hover:bg-blue-850 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
                >
                  SIMPAN RILIS
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Government Footer */}
      <footer className="mt-24 bg-blue-950 text-slate-300 border-t border-slate-900 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-white text-blue-950 font-bold flex items-center justify-center text-xs">
                KUMHAM
              </div>
              <div>
                <p className="font-extrabold text-sm text-white">HUMAS KANWIL KEPULAUAN RIAU</p>
                <p className="text-[10px] text-slate-400 uppercase">Kementerian Hukum dan Hak Asasi Manusia RI</p>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Sistem Portal Humas terpadu untuk pencatatan rilis media, diseminasi kebijakan, dan keterbukaan informasi publik di Wilayah Provinsi Kepulauan Riau.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-between gap-4">
            <div className="text-slate-400 md:text-right">
              <p className="font-bold text-white mb-1">Hubungi Kami</p>
              <p>Kantor Wilayah Kemenkumham Kepulauan Riau</p>
              <p>Jl. Daeng Kamboja, Tanjungpinang, Kepri</p>
            </div>
            <p className="text-[10px] text-slate-500 font-mono mt-4">
              &copy; 2026 Kantor Wilayah Kementerian Hukum dan HAM Kepulauan Riau. Hak Cipta Dilindungi Undang-Undang.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
