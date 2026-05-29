'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  PenTool, 
  BookOpen, 
  Sparkles, 
  Trash2, 
  Edit3, 
  Layers, 
  Wifi, 
  Settings, 
  Database, 
  Copy, 
  Check, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  ExternalLink, 
  FileText, 
  RotateCcw, 
  CheckCircle2, 
  X,
  HelpCircle,
  TrendingUp,
  Newspaper,
  Plus,
  Eye,
  Archive,
  Shield,
  ArrowUpRight,
  Upload,
  Mail,
  MapPin,
  UserPlus,
  LogIn,
  LogOut
} from 'lucide-react';
import { 
  getPosts, 
  createPost, 
  updatePost, 
  deletePost, 
  isSupabaseConnected, 
  seedPosts,
  registerSupabaseUser,
  loginSupabaseUser,
  type Post 
} from '@/lib/supabase';

// Helper to render simple markdown blocks (headings, bold, lists, paragraphs) safely
function renderSimpleMarkdown(text: string) {
  if (!text) return '';
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Headers
    if (line.startsWith('### ')) {
      return <h4 key={i} className="text-lg font-bold text-zinc-100 mt-4 mb-2 font-sans tracking-tight">{line.replace('### ', '')}</h4>;
    }
    if (line.startsWith('## ')) {
      return <h3 key={i} className="text-xl font-bold text-zinc-100 mt-6 mb-3 font-sans tracking-tight border-b border-zinc-800 pb-1">{line.replace('## ', '')}</h3>;
    }
    if (line.startsWith('# ')) {
      return <h2 key={i} className="text-2xl font-bold text-zinc-100 mt-8 mb-4 font-sans tracking-tight">{line.replace('# ', '')}</h2>;
    }
    // Blockquotes
    if (line.startsWith('> ')) {
      return (
        <blockquote key={i} className="border-l-4 border-red-600 pl-4 italic text-zinc-300 my-4 bg-zinc-900/50 p-2.5 rounded-r">
          {line.replace('> ', '')}
        </blockquote>
      );
    }
    // Bullet lists
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      return (
        <li key={i} className="ml-6 list-disc text-zinc-300 my-1 leading-relaxed">
          {line.trim().substring(2)}
        </li>
      );
    }
    // Numbered lists
    const numMatch = line.trim().match(/^(\d+)\.\s(.*)/);
    if (numMatch) {
      return (
        <li key={i} className="ml-6 list-decimal text-zinc-300 my-1 leading-relaxed">
          {numMatch[2]}
        </li>
      );
    }
    // Empty line
    if (line.trim() === '') {
      return <div key={i} className="h-3" />;
    }
    // Regular paragraph (with basic inline bold ** and links)
    const boldRegex = /\*\*(.*?)\*\*/g;
    let renderedLine: React.ReactNode = line;
    if (boldRegex.test(line)) {
      const parts = line.split(boldRegex);
      renderedLine = parts.map((part, index) => index % 2 === 1 ? <strong key={index} className="font-bold text-white">{part}</strong> : part);
    }

    return <p key={i} className="text-zinc-300 leading-relaxed my-3 font-sans text-[15px]">{renderedLine}</p>;
  });
}

const CATEGORIES = [
  'All',
  'Marine Ecology',
  'Maritime Trade',
  'Sustainable Tourism',
  'Regional History',
  'Ecology News'
];

function LogoImage({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 500 500" 
      className={`${className} select-none`}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sky Radial Gradient */}
        <radialGradient id="skyGrad" cx="250" cy="220" r="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#c5e4fc" />
          <stop offset="65%" stopColor="#63abec" />
          <stop offset="100%" stopColor="#125cb3" />
        </radialGradient>

        {/* Sea Depth Linear Gradient */}
        <linearGradient id="seaGrad" x1="250" y1="230" x2="250" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1466bf" />
          <stop offset="40%" stopColor="#05275e" />
          <stop offset="100%" stopColor="#010e24" />
        </linearGradient>

        {/* Outer Ring Glow/Gradient */}
        <linearGradient id="ringGrad" x1="0" y1="0" x2="500" y2="500" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0a4db0" />
          <stop offset="50%" stopColor="#031e4e" />
          <stop offset="100%" stopColor="#020e28" />
        </linearGradient>

        {/* Coral Gradient */}
        <linearGradient id="coralGrad" x1="300" y1="360" x2="480" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00a3e8" />
          <stop offset="100%" stopColor="#042a5c" />
        </linearGradient>
      </defs>

      {/* Thick Outer Shield Ring */}
      <circle cx="250" cy="250" r="238" stroke="url(#ringGrad)" strokeWidth="18" fill="#01102b" />
      {/* Light Inner Highlight Ring */}
      <circle cx="250" cy="250" r="226" stroke="#489cf3" strokeWidth="3.5" fill="none" opacity="0.85" />

      {/* --- UPPER HALF: SKY, SUN, MOUNTAINS, BIRDS --- */}
      <g>
        {/* Sky Base */}
        <path d="M26,250 C26,126 126,26 250,26 C374,26 474,126 474,250 Z" fill="url(#skyGrad)" />
        
        {/* Glowing Ambient Sun */}
        <circle cx="250" cy="235" r="75" fill="#ffffff" />
        
        {/* Soft clouds */}
        <path d="M120,200 Q150,190 180,200 T240,202 T290,195" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.35" fill="none" />
        <path d="M280,180 Q320,172 360,180 T410,178" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" fill="none" />

        {/* Left Side Mountain peaks */}
        <path d="M26,250 L50,185 Q80,170 110,190 T180,210 T245,236 L245,250 Z" fill="#031633" />
        
        {/* Right Side Mountain peaks */}
        <path d="M474,250 L450,170 Q410,165 375,192 T300,205 T240,236 L240,250 Z" fill="#02122b" />

        {/* Flying maritime birds */}
        <path d="M211,105 Q225,115 233,108 Q240,116 255,108 Q241,120 211,105 Z" fill="#021430" />
        <path d="M206,125 Q215,131 220,126 Q225,131 234,126 Q225,135 206,125 Z" fill="#021430" opacity="0.8" />
        <path d="M262,130 Q273,138 279,132 Q285,138 296,132 Q285,142 262,130 Z" fill="#021430" opacity="0.8" />
      </g>

      {/* --- MIDDLE WAVES HIGHLIGHTS (Behind main caption) --- */}
      <path d="M26,242 Q250,277 474,242 L474,255 Q250,290 26,255 Z" fill="#2984f5" opacity="0.4" />
      <path d="M27,246 Q250,280 473,246 L473,251 Q250,285 27,251 Z" fill="#ffffff" opacity="0.7" />

      {/* --- LOWER HALF: DEEP BLUE SEABED, REEFS, SUBMARINE LIFE --- */}
      <g>
        {/* Deep ocean base */}
        <path d="M26,250 C26,250 100,252 250,252 C400,252 474,250 474,250 C474,374 374,474 250,474 C126,474 26,374 26,250 Z" fill="url(#seaGrad)" />

        {/* Coral Fan elements at seabed */}
        <path d="M350,470 C360,440 345,410 360,390 C365,385 375,388 380,395 C385,405 380,420 395,415 C405,410 400,390 415,380 C425,372 435,385 430,395 C425,410 435,425 445,410 C452,400 458,382 468,390 C474,395 464,415 470,432 C472,442 474,455 472,470 Z" fill="url(#coralGrad)" opacity="0.85" />
        <path d="M380,470 C385,445 390,430 405,420 C412,415 418,422 415,430 C412,440 422,445 428,435 C433,425 440,412 452,425 C458,432 450,445 456,455 C460,460 464,450 468,470 Z" fill="#1fc5ff" opacity="0.35" />

        {/* Bubbles */}
        <circle cx="210" cy="275" r="4" fill="#ffffff" opacity="0.4" />
        <circle cx="218" cy="290" r="2.5" fill="#ffffff" opacity="0.3" />
        <circle cx="225" cy="282" r="5" fill="#ffffff" opacity="0.5" />
        <circle cx="232" cy="305" r="3" fill="#ffffff" opacity="0.4" />
        <circle cx="245" cy="298" r="6.5" fill="#ffffff" opacity="0.25" />
        <circle cx="255" cy="312" r="4.5" fill="#ffffff" opacity="0.4" />
        <circle cx="264" cy="295" r="2.5" fill="#ffffff" opacity="0.3" />
        <circle cx="270" cy="308" r="5.5" fill="#ffffff" opacity="0.45" />
        <circle cx="295" cy="315" r="3.5" fill="#ffffff" opacity="0.3" />

        {/* Fish silhouettes */}
        <path d="M165,285 C185,280 205,295 215,296 C210,299 212,304 216,306 C200,307 180,305 165,298 C160,296 150,298 145,294 C152,291 160,288 165,285 Z" fill="#031e45" />
        <path d="M190,320 C210,314 230,328 240,329 C235,332 237,337 241,339 C225,340 208,338 195,332 C190,330 180,332 175,328 C182,325 188,322 190,320 Z" fill="#042c61" />
        <path d="M260,345 C270,342 280,349 285,349 C282,351 283,353 285,354 C278,355 270,354 264,351 C261,350 256,351 254,349 Z" fill="#0ca5e2" opacity="0.7" />
        <path d="M245,335 C253,332 261,338 265,338 C262,340 263,341 265,342 C259,343 253,342 248,340 Z" fill="#0ca5e2" opacity="0.6" />
        <path d="M272,356 C280,354 288,359 292,359 C289,361 290,362 292,363 C286,364 280,363 276,361 Z" fill="#0ca5e2" opacity="0.8" />
      </g>

      {/* --- CENTRAL GRACEFUL RIBBON SPLIT --- */}
      <path 
        d="M93,248 Q250,292 407,248 C419,268 417,283 397,298 Q250,341 103,298 C83,283 81,268 93,248 Z" 
        fill="#094bb3" 
        stroke="#2582f3" 
        strokeWidth="4" 
      />
      <path d="M107,256 Q250,298 393,256" stroke="#1fd1ff" strokeWidth="1.2" fill="none" opacity="0.5" />
      <path d="M113,290 Q250,330 387,290" stroke="#1fd1ff" strokeWidth="1.2" fill="none" opacity="0.5" />

      {/* Elegant Serif Font "RED SEA" */}
      <text 
        x="250" 
        y="288" 
        textAnchor="middle" 
        fill="#ffffff" 
        fontFamily="Georgia, serif" 
        fontWeight="bold"
        fontSize="38px"
      >
        RED SEA
      </text>

      {/* FOCUS banner */}
      <path d="M140,301 Q250,336 360,301 C365,308 360,318 345,322 Q250,353 155,322 C140,318 135,308 140,301 Z" fill="#021430" stroke="#00a3e8" strokeWidth="1.2" />
      <text 
        x="250" 
        y="323" 
        textAnchor="middle" 
        fill="#bde6ff" 
        fontFamily="sans-serif"
        fontWeight="bold"
        fontSize="16px"
        letterSpacing="3.5px"
      >
        FOCUS
      </text>
    </svg>
  );
}

export default function Page() {
  return <RedSeaFocusBlogApp />;
}

export function RedSeaFocusBlogApp({ initialView }: { initialView?: 'feed' | 'read' | 'admin' | 'about' | 'contact' } = {}) {
  // Navigation & View States
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [view, setView] = useState<'feed' | 'read' | 'admin' | 'about' | 'contact'>(initialView || 'feed');
  const [adminSubView, setAdminSubView] = useState<'dashboard' | 'compose'>('dashboard');
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Admin credentials & auth states with linter-certified lazy initializer functions
  const [admins, setAdmins] = useState<{username: string; password_hash: string}[]>(() => {
    if (typeof window !== 'undefined') {
      const storedAdmins = localStorage.getItem('red_sea_admins');
      if (storedAdmins) {
        try {
          return JSON.parse(storedAdmins);
        } catch {
          return [{ username: 'admin', password_hash: 'admin123' }];
        }
      } else {
        const defaultList = [{ username: 'admin', password_hash: 'admin123' }];
        localStorage.setItem('red_sea_admins', JSON.stringify(defaultList));
        return defaultList;
      }
    }
    return [{ username: 'admin', password_hash: 'admin123' }];
  });

  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('red_sea_active_admin');
    }
    return null;
  });

  const [authUsername, setAuthUsername] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authConfirmPassword, setAuthConfirmPassword] = useState('');
  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Contact page form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Research Inquiry');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [submittingContact, setSubmittingContact] = useState(false);
  const [contactTicketNum, setContactTicketNum] = useState<number | null>(null);

  // Admin/Compose form states
  const [formTitle, setFormTitle] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formCategory, setFormCategory] = useState('Marine Ecology');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formReadTime, setFormReadTime] = useState(3);
  const [isFormPublished, setIsFormPublished] = useState(true);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);

  // Gemini AI Tool States
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [aiError, setAiError] = useState('');
  const [sidebarTab, setSidebarTab] = useState<'presets' | 'proofread' | 'generate'>('presets');
  
  // Settings & DB status states
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [dbConnected, setDbConnected] = useState(false);

  // Initial Data Fetching & Auth Loading
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const isConnected = isSupabaseConnected();
      setDbConnected(isConnected);
      const fetched = await getPosts();
      setPosts(fetched);
      setLoading(false);
    }
    loadData();
  }, []);

  // Admin Portal Account Management Handlers (Supabase/LocalStorage Hybrid)
  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!authUsername || !authPassword) {
      setAuthError('Please supply both your username or email and password.');
      return;
    }

    setAuthSuccess('Verifying credentials with registry...');
    const result = await loginSupabaseUser(authUsername, authPassword);

    if (!result.success) {
      setAuthSuccess('');
      setAuthError(result.error || 'Invalid staff or administrator credentials.');
      return;
    }

    const user = result.user!;
    localStorage.setItem('red_sea_active_admin', user.username);
    setCurrentUser(user.username);
    setAuthUsername('');
    setAuthPassword('');
    setAuthSuccess('Staff credentials verified! Loading secure command center...');
  };

  const handleAdminRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!authUsername || !authEmail || !authPassword || !authConfirmPassword) {
      setAuthError('Please supply all required registration parameters.');
      return;
    }

    if (!authEmail.includes('@')) {
      setAuthError('Please enter a valid email address.');
      return;
    }

    if (authPassword !== authConfirmPassword) {
      setAuthError('Confirm password entries do not match.');
      return;
    }

    if (authPassword.length < 4) {
      setAuthError('Security standard: Password must be at least 4 characters.');
      return;
    }

    setAuthSuccess('Creating account inside security database...');
    const result = await registerSupabaseUser(authUsername, authEmail, authPassword, 'admin');

    if (!result.success) {
      setAuthSuccess('');
      setAuthError(result.error || 'Failed to register account.');
      return;
    }

    if (result.error) {
      setAuthSuccess(`Account ready locally! (Note: ${result.error})`);
    } else {
      setAuthSuccess('Account registered successfully in cloud database! Please sign in.');
    }

    setAuthMode('signin');
    setAuthPassword('');
    setAuthConfirmPassword('');
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('red_sea_active_admin');
    setCurrentUser(null);
    setView('feed');
  };

  // Secure Message Submission Handler for Contact Screen
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) {
      alert("Please completely fill out the required inquiry form parameters.");
      return;
    }
    setSubmittingContact(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          topic: contactTopic,
          message: contactMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send message.');
      setContactTicketNum(data.ticketNum);
      setContactSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setTimeout(() => setContactSubmitted(false), 8000);
    } catch (err: any) {
      alert('Failed to transmit message: ' + err.message);
    } finally {
      setSubmittingContact(false);
    }
  };

  // PC/Phone Image Uploader with Base64 Conversion
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit: limit to 2.5MB to ensure fast Supabase sync & avoid payload issues
    if (file.size > 2.5 * 1024 * 1024) {
      alert("Please choose a picture smaller than 2.5MB for fast database sync performance.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setFormImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Sync db status on client interaction
  const checkDbStatus = () => {
    const isConn = isSupabaseConnected();
    setDbConnected(isConn);
    return isConn;
  };

  // Seeding states and handler for direct table insertion
  const [seeding, setSeeding] = useState(false);
  const [seedSuccessMsg, setSeedSuccessMsg] = useState('');
  const [seedErrorMsg, setSeedErrorMsg] = useState('');

  const handleUploadPresetNews = async () => {
    setSeeding(true);
    setSeedSuccessMsg('');
    setSeedErrorMsg('');
    try {
      const inserted = await seedPosts();
      setSeedSuccessMsg(`Successfully synchronized ${inserted.length} news dispatches with your live Supabase database!`);
      // Re-fetch current list so UI refreshes immediately
      const updatedList = await getPosts();
      setPosts(updatedList);
    } catch (err: any) {
      console.error(err);
      setSeedErrorMsg(err?.message || 'Failed to insert dispatches. Ensure the SQL schema (posts table) exists in your Supabase SQL Editor.');
    } finally {
      setSeeding(false);
    }
  };

  // Tag helper
  const parseTags = (tagStr: string): string[] => {
    return tagStr
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);
  };

  // Submit Post
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formContent) {
      alert("Please supply both a title and main content.");
      return;
    }

    const excerptText = formExcerpt || formContent.split('\n')[0].substring(0, 160) + '...';
    const tagList = parseTags(formTags);
    const fallbackImage = formImageUrl || `https://picsum.photos/seed/${encodeURIComponent(formTitle.substring(0, 10))}/800/500`;

    const postPayload = {
      title: formTitle,
      excerpt: excerptText,
      content: formContent,
      category: formCategory,
      image_url: fallbackImage,
      tags: tagList,
      read_time: Number(formReadTime) || 3,
      published: isFormPublished,
    };

    setLoading(true);
    if (editingPostId) {
      const updated = await updatePost(editingPostId, postPayload);
      setPosts(prev => prev.map(p => p.id === editingPostId ? updated : p));
    } else {
      const added = await createPost(postPayload);
      setPosts(prev => [added, ...prev]);
    }
    
    // Clear and return to admin dashboard
    handleResetForm();
    const updatedList = await getPosts();
    setPosts(updatedList);
    setLoading(false);
    setView('admin');
    setAdminSubView('dashboard');
  };

  // Populates editing fields
  const handleEditInit = (post: Post) => {
    setEditingPostId(post.id);
    setFormTitle(post.title);
    setFormExcerpt(post.excerpt);
    setFormContent(post.content);
    setFormCategory(post.category);
    setFormImageUrl(post.image_url);
    setFormTags(post.tags.join(', '));
    setFormReadTime(post.read_time);
    setIsFormPublished(post.published);
    setView('admin');
    setAdminSubView('compose');
  };

  // Deleting process
  const handleDelete = async (postId: string) => {
    if (confirm("Are you sure you want to permanently delete this article?")) {
      setLoading(true);
      await deletePost(postId);
      setPosts(prev => prev.filter(p => p.id !== postId));
      if (selectedPost?.id === postId) {
        setSelectedPost(null);
        setView('feed');
      }
      setLoading(false);
    }
  };

  const handleResetForm = () => {
    setEditingPostId(null);
    setFormTitle('');
    setFormExcerpt('');
    setFormContent('');
    setFormCategory('Marine Ecology');
    setFormImageUrl('');
    setFormTags('');
    setFormReadTime(3);
    setIsFormPublished(true);
    setAiOutput('');
    setAiPrompt('');
    setAiError('');
  };

  // Gemini API Trigger Handler
  const triggerGeminiTool = async (action: 'outline' | 'proofread' | 'tag_generator' | 'ai_draft') => {
    setAiLoading(true);
    setAiError('');
    setAiOutput('');

    let requestBody: any = { action };

    if (action === 'outline') {
      if (!aiPrompt) {
        setAiError("Please supply a topic or title in the AI helper input below.");
        setAiLoading(false);
        return;
      }
      requestBody.prompt = aiPrompt;
    } else if (action === 'ai_draft') {
      if (!aiPrompt) {
        setAiError("Please type a clear article topic or description of what you want written.");
        setAiLoading(false);
        return;
      }
      requestBody.prompt = aiPrompt;
    } else if (action === 'proofread') {
      if (!formContent) {
        setAiError("Please write some draft text in the main body input first.");
        setAiLoading(false);
        return;
      }
      requestBody.title = formTitle || "Untitled Draft";
      requestBody.content = formContent;
    } else if (action === 'tag_generator') {
      if (!formContent) {
        setAiError("You need some content in the main body text so that the AI can extract keywords.");
        setAiLoading(false);
        return;
      }
      requestBody.title = formTitle || "Untitled Article";
      requestBody.content = formContent;
    }

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to utilize AI help.");
      }

      if (action === 'tag_generator') {
        try {
          // Parse string returning from JSON model config
          const parsedTags = JSON.parse(data.result);
          if (Array.isArray(parsedTags)) {
            setFormTags(prev => prev ? `${prev}, ${parsedTags.join(', ')}` : parsedTags.join(', '));
            setAiOutput(`✨ Generated tags loaded successfully: ${parsedTags.join(', ')}`);
          } else {
            setAiOutput(data.result);
          }
        } catch {
          setAiOutput(data.result);
        }
      } else {
        setAiOutput(data.result);
      }
    } catch (err: any) {
      setAiError(err.message || 'Error occurred contacting AI developer. Make sure GEMINI_API_KEY is configured.');
    } finally {
      setAiLoading(false);
    }
  };

  // Accept generated AI content directly into body
  const applyAiGeneratedDraft = () => {
    if (aiOutput) {
      setFormContent(aiOutput);
      setAiOutput('');
      alert("AI draft applied directly into standard draft editor!");
    }
  };

  // Filter & Search Logic (Mem-Cached for Maximum Performance)
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const categoryMatches = activeCategory === 'All' || post.category === activeCategory;
      const searchLower = searchQuery.toLowerCase();
      const searchMatches = searchQuery === '' || 
        post.title.toLowerCase().includes(searchLower) ||
        post.excerpt.toLowerCase().includes(searchLower) ||
        post.content.toLowerCase().includes(searchLower) ||
        post.tags.some(t => t.toLowerCase().includes(searchLower));
      return categoryMatches && searchMatches && (post.published || view === 'admin');
    });
  }, [posts, activeCategory, searchQuery, view]);

  const recentPosts = useMemo(() => {
    return posts.filter(p => p.published).slice(0, 3);
  }, [posts]);

  const getRecentPosts = () => {
    return recentPosts;
  };

  const copySqlBlock = () => {
    const sql = `create table if not exists posts (
  id text primary key,
  title text not null,
  content text not null,
  excerpt text,
  category text,
  read_time integer default 3,
  published boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  image_url text,
  tags text[]
);

create table if not exists users (
  id text primary key,
  username text not null unique,
  email text not null unique,
  password_hash text not null,
  role text default 'reader',
  created_at timestamp with time zone default timezone('utc'::text, now())
);`;
    navigator.clipboard.writeText(sql);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#020815] selection:bg-blue-600/30 text-zinc-100" id="app-root">
      
      {/* Editorial Top Border - Logo Gradient wave colors */}
      <div className="h-[3px] bg-gradient-to-r from-blue-700 via-cyan-400 to-blue-700 animate-pulse" id="top-accent-bar" />

      {/* Header Grid - Deep Navy translucent backdrop */}
      <header className="border-b border-slate-900/80 py-4 px-4 md:px-8 bg-[#020b1c]/90 backdrop-blur-md sticky top-0 z-50 shadow-md shadow-blue-950/20" id="main-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo / Title Block */}
          <div className="flex items-center gap-3.5 cursor-pointer" id="logo-block" onClick={() => { setView('feed'); setSelectedPost(null); }}>
            <LogoImage className="w-11 h-11 md:w-12 md:h-12 hover:scale-105 active:scale-95 transition-all duration-300" />
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-sans font-black tracking-tight uppercase text-white hover:text-cyan-400 transition-all flex items-center gap-1">
                  RED SEA <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 font-black">FOCUS</span>
                </h1>
                <span className="px-1.5 py-0.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded text-[8px] font-mono font-bold tracking-wider uppercase">PORTAL</span>
              </div>
              <p className="text-[9px] uppercase tracking-[0.16em] text-cyan-500/80 font-mono mt-0.5">
                Journal of Marine Ecology, Shipping Logistics & Regional Affairs
              </p>
            </div>
          </div>

          {/* Action Hub */}
          <div className="flex items-center flex-wrap justify-center gap-3" id="header-action-panel">
            {/* Supabase Status Pill */}
            <button 
              id="db-status-pill"
              onClick={() => setIsSettingsOpen(true)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold border transition-all ${
                dbConnected 
                  ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/40 hover:bg-emerald-900/30' 
                  : 'bg-amber-950/30 text-amber-400 border-amber-900/40 hover:bg-amber-900/30'
              }`}
            >
              {dbConnected ? (
                <>
                  <Wifi className="w-3 h-3 text-emerald-400 animate-pulse" />
                  <span>SUPABASE ONLINE</span>
                </>
              ) : (
                <>
                  <Database className="w-3 h-3 text-amber-400" />
                  <span>LOCAL PLAYGROUND</span>
                </>
              )}
            </button>

            {/* Primary Editorial Navigation Tabs */}
            <div className="flex items-center gap-1.5 md:gap-2 border-l border-slate-900/60 pl-3 mr-1" id="editorial-nav-tabs">
              <button
                type="button"
                id="tab-view-feed"
                onClick={() => { setView('feed'); setSelectedPost(null); }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-sans font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                  view === 'feed' || view === 'read'
                    ? 'bg-blue-600/15 border border-blue-500/30 text-cyan-400 shadow-sm'
                    : 'border border-transparent text-zinc-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                Feed
              </button>
              <button
                type="button"
                id="tab-view-about"
                onClick={() => { setView('about'); setSelectedPost(null); }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-sans font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                  view === 'about'
                    ? 'bg-blue-600/15 border border-blue-500/30 text-cyan-400 shadow-sm'
                    : 'border border-transparent text-zinc-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                About
              </button>
              <button
                type="button"
                id="tab-view-contact"
                onClick={() => { setView('contact'); setSelectedPost(null); }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-sans font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                  view === 'contact'
                    ? 'bg-blue-600/15 border border-blue-500/30 text-cyan-400 shadow-sm'
                    : 'border border-transparent text-zinc-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                Contact
              </button>
            </div>

            {currentUser && (
              <button
                type="button"
                id="btn-open-admin-staff"
                onClick={() => { setView('admin'); setAdminSubView('dashboard'); setSelectedPost(null); }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-sans font-black tracking-widest uppercase transition-all border cursor-pointer ${
                  view === 'admin'
                    ? 'bg-emerald-600/15 border-emerald-500/30 text-emerald-400'
                    : 'bg-[#01040a] border-slate-900 text-emerald-500 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-emerald-950/20'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Console</span>
              </button>
            )}

            <button
              id="btn-cog-settings"
              onClick={() => setIsSettingsOpen(true)}
              aria-label="Database Settings"
              className="p-2 border border-slate-800 text-slate-400 rounded-full hover:bg-slate-900/80 hover:text-white transition-all cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </header>

      {/* Hero Issue Bar */}
      <div className="bg-[#01040a] border-b border-slate-900/80 py-2.5 px-4 text-[10px] font-mono text-cyan-500/60" id="issue-bar">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span><strong>ISSUE NO.</strong> 42</span>
            <span className="text-slate-850">|</span>
            <span><strong>VOL.</strong> VI (2026)</span>
            <span className="text-slate-850">|</span>
            <span><strong>GEOGRAPHY:</strong> SUEZ • AQABA • BAB-EL-MANDEB</span>
          </div>
          <div>
            <span><strong>REGISTRY DATE:</strong> {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-8" id="main-content-layout">
        
        {/* State 1: FEED VIEW */}
        {view === 'feed' && !selectedPost && (
          <div className="space-y-12" id="feed-container">
            
            {/* Search and Category Filter Section */}
            <div className="bg-[#020b1c]/80 border border-slate-900/80 p-4 md:p-5 rounded-2xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6" id="search-filter-hub">
              
              {/* Category Toggles (Substack / Editorial style horizontal picker) */}
              <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none" id="category-scroller">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    id={`cat-picker-${cat.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-sans font-bold whitespace-nowrap transition-all border ${
                      activeCategory === cat 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-950/40' 
                        : 'bg-[#01040a] border-slate-900 text-zinc-400 hover:text-white hover:border-blue-900/40 hover:bg-blue-950/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sophisticated Search box */}
              <div className="relative w-full lg:w-80" id="search-box-wrapper">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="h-3.5 w-3.5 text-cyan-500/80" />
                </span>
                <input
                  type="text"
                  id="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, tags or logs..."
                  className="w-full pl-9 pr-4 py-2 text-xs bg-[#01040a] border border-slate-900 rounded-full text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <X className="h-3.5 w-3.5 text-zinc-500 hover:text-zinc-300" />
                  </button>
                )}
              </div>

            </div>

            {/* Editorial Layout: Left Core Feed, Right Column Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="grid-layout">
              
              {/* Core Feed Column (Left 8 Units) */}
              <div className="lg:col-span-8 flex flex-col gap-8" id="main-feed-column">
                
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-20 border border-dashed border-slate-900/60 bg-[#01040a]/40 rounded-2xl" id="feed-loader">
                    <div className="w-10 h-10 border-2 border-slate-900 border-t-cyan-400 rounded-full animate-spin mb-4" />
                    <p className="text-xs font-mono text-cyan-500/80">Querying Red Sea archives...</p>
                  </div>
                ) : filteredPosts.length === 0 ? (
                  <div className="text-center py-20 bg-[#020b1c]/40 border border-slate-900/80 p-8 rounded-2xl" id="empty-state">
                    <BookOpen className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                    <h3 className="text-lg font-sans font-black text-zinc-100 mb-2 leading-tight">No Articles Available</h3>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto mb-6">
                      We couldn&apos;t find any published journals matching your search parameters or chosen category.
                    </p>
                    <button
                      onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                      className="px-4 py-2 border border-blue-600 text-blue-400 text-xs font-bold rounded-full hover:bg-blue-950/20 transition-all font-sans cursor-pointer"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-8" id="posts-list-grid">
                    
                    {/* Featured Post (first in filter list if no filters active) */}
                    {activeCategory === 'All' && searchQuery === '' && filteredPosts[0] && (
                      <div 
                        id={`featured-post-${filteredPosts[0].id}`}
                        className="bg-[#020b1c]/50 border border-slate-900 rounded-3xl shadow-xl overflow-hidden group cursor-pointer"
                        onClick={() => { setSelectedPost(filteredPosts[0]); setView('read'); }}
                      >
                        <div className="aspect-[21/9] w-full relative bg-[#01040a] overflow-hidden border-b border-slate-900">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img 
                            src={filteredPosts[0].image_url} 
                            alt={filteredPosts[0].title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-all duration-700 opacity-80"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-4 left-4 bg-blue-600 text-white font-extrabold px-3 py-1 text-[9px] tracking-widest uppercase font-mono rounded-full">
                            {filteredPosts[0].category.toUpperCase()}
                          </div>
                        </div>
                        <div className="p-6 md:p-8 space-y-4">
                          <div className="flex items-center gap-4 text-xs font-mono text-cyan-500/60">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-cyan-500/40" />
                              {new Date(filteredPosts[0].created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-cyan-500/40" />
                              {filteredPosts[0].read_time} min read
                            </span>
                          </div>

                          <h2 className="text-2xl md:text-3.5xl font-sans font-black text-white leading-tight tracking-tight group-hover:text-cyan-400 transition-colors">
                            {filteredPosts[0].title}
                          </h2>

                          <p className="text-sm text-zinc-400 font-sans leading-relaxed">
                            {filteredPosts[0].excerpt}
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/60 pt-4 mt-6">
                            <div className="flex flex-wrap gap-1.5">
                              {filteredPosts[0].tags.slice(0, 3).map(tag => (
                                <span key={tag} className="bg-[#01040a] border border-slate-900 text-cyan-500/75 px-2.5 py-0.5 rounded-full text-[9px] font-mono">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            <span className="text-xs font-sans font-bold text-cyan-400 group-hover:translate-x-1.5 transition-all inline-flex items-center gap-1.5">
                              READ FULL ANALYSIS →
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Sequential Post list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="suboptimal-grid">
                      {(activeCategory !== 'All' || searchQuery !== '' ? filteredPosts : filteredPosts.slice(1)).map((post) => (
                        <article 
                          key={post.id}
                          id={`post-card-${post.id}`}
                          onClick={() => { setSelectedPost(post); setView('read'); }}
                          className="bg-[#020b1c]/45 border border-slate-900/80 rounded-2xl shadow-md hover:shadow-2xl transition-all flex flex-col justify-between cursor-pointer group hover:border-blue-900/40 hover:bg-[#020d24]/60"
                        >
                          <div>
                            <div className="aspect-[16/10] w-full relative bg-[#01040a] overflow-hidden border-b border-slate-900 rounded-t-2xl">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img 
                                src={post.image_url} 
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-500 opacity-85"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-3 left-3 bg-[#01040a] border border-slate-950 text-cyan-450 px-2.5 py-0.5 text-[8px] tracking-widest uppercase font-mono rounded-full">
                                {post.category.toUpperCase()}
                              </div>
                            </div>
                            
                            <div className="p-5 space-y-3">
                              <div className="flex items-center gap-3 text-[10px] font-mono text-cyan-500/60">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3 text-cyan-500/40" />
                                  {new Date(post.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-cyan-500/40" />
                                  {post.read_time} min read
                                </span>
                              </div>

                              <h3 className="text-base font-sans font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2 leading-snug">
                                {post.title}
                              </h3>

                              <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed font-sans">
                                {post.excerpt}
                              </p>
                            </div>
                          </div>

                          <div className="px-5 pb-5 pt-3 border-t border-slate-900/60 mt-3 flex items-center justify-between">
                            <div className="flex gap-1 overflow-hidden">
                              {post.tags.slice(0, 2).map(tag => (
                                <span key={tag} className="bg-[#01040a] border border-slate-900 text-[9px] font-mono text-cyan-500/60 px-2.5 py-0.5 rounded-full truncate font-bold">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            <span className="text-[10px] font-sans font-bold text-cyan-400 inline-flex items-center gap-1">
                              READ →
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>

                  </div>
                )}

              </div>

               {/* Sidebar Column (Right 4 Units) */}
              <aside className="lg:col-span-4 space-y-6" id="feed-sidebar">
                
                {/* About Journal Card */}
                <div className="bg-[#020b1c]/50 border border-slate-900 p-6 rounded-2xl shadow-md space-y-4 animate-fade-in" id="sidebar-about">
                   <h3 className="text-[10px] uppercase tracking-[0.2em] font-mono text-cyan-400 font-bold border-b border-slate-900/60 pb-2">
                    Journal Statement
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    <strong>Red Sea Focus</strong> is an independent editorial registry reporting on scientific discoveries, maritime corridors (Suez-Aden), eco-tourism, and delicate marine biomes. Powered by actual cloud sync mechanisms.
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed italic font-serif border-l-2 border-cyan-500/40 pl-3">
                    &ldquo;Bridging regional research with actionable international ocean logging.&rdquo;
                  </p>
                </div>

                {/* LIVE METRICS WIDGET (from Bento Spec) - Logo matching oceanic overlay */}
                <div className="bg-gradient-to-br from-[#063172]/40 to-[#020b1d]/90 text-white border border-[#2582f3]/30 rounded-2xl p-6 flex flex-col justify-between h-44 shadow-lg shadow-blue-950/30" id="sidebar-metrics">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">CORRIDOR TRAFFIC INDEX</span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-cyan-300">18,442</span>
                    <span className="text-[10px] font-mono font-bold text-cyan-500/70">VESSELS / MO</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-cyan-400/85">
                      <span>AVERAGE DAILY FLOW</span>
                      <span>72% CAPACITY</span>
                    </div>
                    <div className="w-full h-1.5 bg-blue-950 rounded-full overflow-hidden border border-blue-900/30">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Popular Keywords Cloud */}
                <div className="bg-[#020b1c]/50 border border-slate-900 p-6 rounded-2xl shadow-md space-y-4" id="sidebar-keywords">
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-mono text-zinc-500 font-bold border-b border-slate-900/60 pb-2">
                    Research Tag Cloud
                  </h3>
                  <div className="flex flex-wrap gap-1.5" id="tag-cloud">
                    {Array.from(new Set(posts.flatMap(p => p.tags))).slice(0, 10).map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        id={`tag-button-${tag.toLowerCase()}`}
                        className="bg-[#01040a] hover:bg-blue-950/25 hover:border-cyan-500/35 border border-slate-900 text-zinc-400 hover:text-white px-2.5 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Dispatches Feed */}
                <div className="bg-[#020b1c]/50 border border-slate-900 p-6 rounded-2xl shadow-md space-y-4" id="sidebar-dispatches">
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-mono text-cyan-400 font-bold border-b border-slate-900/60 pb-2">
                    Recent Dispatches
                  </h3>
                  <div className="space-y-4">
                    {getRecentPosts().map(p => (
                      <div 
                        key={p.id} 
                        className="space-y-1 block hover:opacity-80 cursor-pointer border-b border-dashed border-slate-900/40 pb-3 last:border-0 last:pb-0 group"
                        onClick={() => { setSelectedPost(p); setView('read'); }}
                        id={`recent-dispatch-${p.id}`}
                      >
                        <p className="text-[9px] uppercase font-mono text-cyan-400 font-bold">{p.category.toUpperCase()}</p>
                        <h4 className="text-xs font-sans font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors leading-tight line-clamp-2">
                          {p.title}
                        </h4>
                        <p className="text-[9px] font-mono text-zinc-500">
                          {new Date(p.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Call for Papers / Submissions */}
                <div className="bg-gradient-to-br from-[#020b1c]/80 via-[#020b1c]/55 to-blue-950/30 border border-slate-900 p-6 rounded-2xl shadow-lg relative overflow-hidden" id="academic-promo-box">
                  <div className="absolute right-[-15px] bottom-[-15px] opacity-15 text-blue-500">
                    <PenTool className="w-24 h-24" />
                  </div>
                  <div className="relative space-y-3.5">
                    <div className="flex items-center gap-1 bg-cyan-400 text-black w-max px-2.5 py-0.5 rounded-full text-[8px] tracking-widest font-mono font-bold uppercase">
                      <Mail className="w-2.5 h-2.5" />
                      <span>CONTRIBUTE</span>
                    </div>
                    <h4 className="text-sm font-sans font-black tracking-tight text-white uppercase leading-snug">
                      CALL FOR PAPERS & RESEARCH
                    </h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                      Are you an oceanographer, maritime corridor transit registrar, or regional diplomat? Send your editorial manuscripts directly to our peer advisory council.
                    </p>
                    <button
                      onClick={() => { setView('contact'); setSelectedPost(null); }}
                      className="inline-flex items-center gap-1 bg-white hover:bg-zinc-250 text-black font-extrabold px-4 py-1.5 rounded-full text-[10px] transition-colors cursor-pointer font-sans"
                    >
                      <span>SUBMIT ARTICLE MANUSCRIPT</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

              </aside>

            </div>

          </div>
        )}

        {/* State 2: READER DETAIL VIEW */}
        {view === 'read' && selectedPost && (
          <div className="max-w-3xl mx-auto bg-[#020b1c]/60 border border-slate-900/80 rounded-3xl shadow-2xl overflow-hidden" id="reader-container">
            
            {/* Header Controls */}
            <div className="border-b border-slate-900 bg-[#01040a]/80 p-4 flex items-center justify-between" id="reader-controls">
              <button
                id="btn-reader-back"
                onClick={() => setView('feed')}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-zinc-400 hover:text-cyan-400 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-cyan-400" />
                <span>Return to Publications</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  id={`btn-edit-post-${selectedPost.id}`}
                  onClick={() => handleEditInit(selectedPost)}
                  className="p-1 px-3 border border-slate-900 hover:border-blue-550 hover:bg-blue-950/20 rounded-full text-xs font-sans font-medium text-zinc-400 hover:text-blue-400 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  id={`btn-delete-post-${selectedPost.id}`}
                  onClick={() => handleDelete(selectedPost.id)}
                  className="p-1 px-3 border border-slate-900 hover:border-red-500/50 hover:bg-red-950/20 rounded-full text-xs font-sans font-medium text-zinc-400 hover:text-red-400 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>

            {/* Immersive Cover Image */}
            <div className="aspect-[21/10] w-full relative bg-[#01040a] border-b border-slate-900" id="reader-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={selectedPost.image_url} 
                alt={selectedPost.title}
                className="w-full h-full object-cover opacity-85"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-blue-600 text-white px-3.5 py-1 text-xs tracking-wider uppercase font-mono font-bold rounded-full">
                {selectedPost.category.toUpperCase()}
              </div>
            </div>

            {/* Content Core Body */}
            <article className="p-6 md:p-12 space-y-8 font-sans" id="reader-text-body">
              
              {/* Date Metadata */}
              <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 border-b border-slate-900/60 pb-4" id="reader-metadata">
                <span className="flex items-center gap-1 bg-[#01040a]/70 px-2.5 py-1 rounded-full border border-slate-900/60">
                  <Calendar className="w-3.5 h-3.5 text-cyan-500/40" />
                  {new Date(selectedPost.created_at).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-slate-800">•</span>
                <span className="flex items-center gap-1 bg-[#01040a]/70 px-2.5 py-1 rounded-full border border-slate-900/60">
                  <Clock className="w-3.5 h-3.5 text-cyan-500/40" />
                  {selectedPost.read_time} minute read
                </span>
              </div>

              {/* Title & Introduction Excerpt */}
              <div className="space-y-4">
                <h1 className="text-2xl md:text-3.5xl font-sans font-black text-white leading-tight tracking-tight">
                  {selectedPost.title}
                </h1>
                <p className="text-sm md:text-base text-zinc-400 italic leading-relaxed pl-4 border-l-2 border-cyan-500">
                  {selectedPost.excerpt}
                </p>
              </div>

              {/* Rendered main text */}
              <div className="prose prose-invert max-w-none text-zinc-300" id="processed-content">
                {renderSimpleMarkdown(selectedPost.content)}
              </div>

              {/* Tag Footer */}
              <div className="border-t border-slate-900/60 pt-6 flex flex-wrap items-center gap-2" id="reader-tags">
                <span className="text-[10px] font-mono text-zinc-500 mr-2">INDEX TAGS:</span>
                {selectedPost.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="bg-[#01040a] border border-slate-900 text-zinc-400 px-3 py-1 rounded-full text-xs font-mono hover:text-cyan-400 hover:border-cyan-500/40 cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

            </article>

          </div>
        )}

        {/* State 3: ADMIN/WRITE COMPOSER PORTAL */}
        {view === 'admin' && (
          <div className="space-y-8 animate-fade-in" id="admin-wrapper-block">
            {!currentUser ? (
              /* Administrative Gateway Login/Registration Card */
              <div className="max-w-md mx-auto bg-[#020b1c]/80 border border-slate-900 p-8 rounded-3xl shadow-2xl space-y-6 animate-fade-in my-10" id="admin-auth-card">
                
                <div className="text-center space-y-2">
                  <div className="inline-flex p-3 bg-blue-600/10 border border-blue-500/20 rounded-full text-cyan-400 mb-2">
                    <Shield className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-sans font-black uppercase text-white tracking-tight">
                    STAFF PORTAL ACCESS
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    Please provide administrator authority keys or register a new staff credential to access composition desks.
                  </p>
                </div>

                {authSuccess && (
                  <div className="p-3.5 bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 rounded-xl text-xs text-center font-bold font-sans">
                    {authSuccess}
                  </div>
                )}
                {authError && (
                  <div className="p-3.5 bg-red-950/25 border border-red-900/40 text-red-400 rounded-xl text-xs text-center font-bold font-sans">
                    {authError}
                  </div>
                )}

                <form onSubmit={authMode === 'signin' ? handleAdminSignIn : handleAdminRegister} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">Staff Username</label>
                    <input 
                      type="text" 
                      required
                      value={authUsername}
                      onChange={(e) => setAuthUsername(e.target.value)}
                      placeholder="e.g. admin"
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">Access Key / Password</label>
                    <input 
                      type="password" 
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs"
                    />
                  </div>

                  {authMode === 'register' && (
                    <>
                      <div className="space-y-1.5">
                        <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          placeholder="e.g. marine@corridor.org"
                          className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">Confirm Password Key</label>
                        <input 
                          type="password" 
                          required
                          value={authConfirmPassword}
                          onChange={(e) => setAuthConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs"
                        />
                      </div>
                    </>
                  )}

                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-sans font-black tracking-wide shadow-md transition-all cursor-pointer flex items-center justify-center hover:scale-[1.01] active:scale-[0.99]"
                  >
                    {authMode === 'signin' ? (
                      <>
                        <LogIn className="w-3.5 h-3.5 mr-1.5 text-cyan-300" />
                        <span>Sign In to Portal</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-3.5 h-3.5 mr-1.5 text-cyan-300" />
                        <span>Create Staff Account</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="border-t border-slate-900/60 pt-4 text-center">
                  <button 
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === 'signin' ? 'register' : 'signin');
                      setAuthError('');
                      setAuthSuccess('');
                    }}
                    className="text-xs text-cyan-400 hover:underline cursor-pointer bg-transparent border-none outline-none font-sans"
                  >
                    {authMode === 'signin' ? "Need a staff account? Create admin user" : "Already registered? Sign in"}
                  </button>
                </div>

                <div className="text-[10px] text-zinc-500 text-center font-mono uppercase tracking-wider">
                  SECURITY CONTROL DIRECTIVE V4.2
                </div>

              </div>
            ) : (
              <>
                {adminSubView === 'dashboard' ? (
              <div className="space-y-6 animate-fade-in" id="admin-dashboard-view">
                {/* Admin Welcome & Header Panel */}
                <div className="bg-[#020b1c]/60 border border-slate-900 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-cyan-455" />
                      <h2 className="text-xl font-sans font-black text-white uppercase tracking-tight">Admin Control Center</h2>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      Configure, publish, write, or delete editorial dispatches synchronized with Supabase.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        handleResetForm();
                        setAdminSubView('compose');
                      }}
                      className="bg-blue-600 hover:bg-blue-500 hover:shadow-cyan-950/35 cursor-pointer text-white font-extrabold tracking-tight px-5 py-2.5 rounded-full text-xs transition-all flex items-center gap-2 hover:scale-[1.01] active:scale-[0.99] shadow-md"
                    >
                      <Plus className="w-4 h-4 text-cyan-200" />
                      <span>Write Brand New Article</span>
                    </button>
                  </div>
                </div>

                {/* Metrics Deck (3 Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Total Articles */}
                  <div className="bg-[#020b1c]/50 border border-slate-900 p-5 rounded-2xl flex items-center justify-between shadow-md">
                    <div className="space-y-1">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Total Publications</p>
                      <p className="text-3xl font-extrabold text-white">{posts.length}</p>
                    </div>
                    <div className="p-3.5 bg-[#01040a]/60 text-slate-400 rounded-xl border border-slate-900/60">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Published */}
                  <div className="bg-[#020b1c]/50 border border-slate-900 p-5 rounded-2xl flex items-center justify-between shadow-md">
                    <div className="space-y-1">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Live & Published</p>
                      <p className="text-3xl font-extrabold text-emerald-400">{posts.filter(p => p.published).length}</p>
                    </div>
                    <div className="p-3.5 bg-[#01040a]/60 text-emerald-400 rounded-xl border border-emerald-950/60">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Drafts */}
                  <div className="bg-[#020b1c]/50 border border-slate-900 p-5 rounded-2xl flex items-center justify-between shadow-md">
                    <div className="space-y-1">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Private Drafts</p>
                      <p className="text-3xl font-extrabold text-amber-500">{posts.filter(p => !p.published).length}</p>
                    </div>
                    <div className="p-3.5 bg-[#01040a]/60 text-amber-500 rounded-xl border border-amber-950/60">
                      <Archive className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Table / Datagrid */}
                <div className="bg-[#020b1c]/50 border border-slate-900 rounded-3xl shadow-xl overflow-hidden animate-fade-in">
                  {/* Table filters / Search in admin */}
                  <div className="p-5 border-b border-slate-900 bg-[#01040a]/30 flex flex-col md:flex-row items-center justify-between gap-4">
                    <h3 className="text-xs uppercase tracking-[0.15em] font-mono text-zinc-400 font-bold">Manage Editorial Registers</h3>
                    <span className="text-[10px] font-mono text-zinc-500 bg-[#01040a] border border-slate-900 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-cyan-450" />
                      <span>{dbConnected ? 'Supabase Synchronized' : 'Local Storage Sandbox'}</span>
                    </span>
                  </div>

                  <div className="overflow-x-auto text-zinc-350">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-900 text-[9px] font-mono tracking-wider text-zinc-500 uppercase bg-[#01040a]/80">
                          <th className="p-4 pl-6 font-bold">Cover</th>
                          <th className="p-4 font-bold">Article Details</th>
                          <th className="p-4 font-bold">Category</th>
                          <th className="p-4 font-bold text-center">Lifecycle Status</th>
                          <th className="p-4 font-bold">Registry Date</th>
                          <th className="p-4 pr-6 font-bold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-950">
                        {posts.map((post) => (
                          <tr key={post.id} className="hover:bg-[#020d24]/40 transition-all font-sans">
                            <td className="p-4 pl-6">
                              <div className="w-12 h-8 rounded-lg overflow-hidden border border-slate-900 bg-[#01040a] relative">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={post.image_url}
                                  alt={post.title}
                                  className="w-full h-full object-cover opacity-80"
                                  referrerPolicy="no-referrer"
                               />
                              </div>
                            </td>
                            <td className="p-4 max-w-xs md:max-w-md">
                              <div className="space-y-1">
                                <p className="font-bold text-white hover:text-cyan-400 cursor-pointer transition-all leading-tight" onClick={() => { setSelectedPost(post); setView('read'); }}>
                                  {post.title}
                                </p>
                                <p className="text-[10px] text-zinc-500 line-clamp-1">{post.excerpt}</p>
                                <div className="flex gap-1.5">
                                  {post.tags.slice(0, 3).map(tag => (
                                    <span key={tag} className="text-[8px] font-mono text-cyan-500 bg-[#01040a] px-1.5 py-0.5 rounded border border-slate-900">#{tag}</span>
                                  ))}
                                </div>
                              </div>
                            </td>
                            <td className="p-4 whitespace-nowrap">
                              <span className="p-1 px-2.5 bg-[#01040a] text-zinc-450 border border-slate-900 rounded-full text-[10px] font-medium tracking-wide">
                                {post.category}
                              </span>
                            </td>
                            <td className="p-4 whitespace-nowrap text-center">
                              <button
                                onClick={async (e) => {
                                  e.stopPropagation();
                                  setLoading(true);
                                  const updated = await updatePost(post.id, { published: !post.published });
                                  setPosts(prev => prev.map(p => p.id === post.id ? updated : p));
                                  setLoading(false);
                                }}
                                title="Click to toggle published status"
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-mono font-bold border transition-all cursor-pointer ${
                                  post.published
                                    ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/40 hover:bg-emerald-900/30 font-bold'
                                    : 'bg-amber-950/30 text-amber-500 border-amber-900/40 hover:bg-amber-900/30 font-bold'
                                }`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${post.published ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-500'}`} />
                                <span>{post.published ? 'Published' : 'Draft'}</span>
                              </button>
                            </td>
                            <td className="p-4 whitespace-nowrap text-zinc-500 font-mono">
                              {new Date(post.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                            </td>
                            <td className="p-4 pr-6 whitespace-nowrap text-right">
                              <div className="inline-flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => { setSelectedPost(post); setView('read'); }}
                                  title="Read Article"
                                  className="p-1.5 bg-[#01040a] hover:bg-slate-900 border border-slate-900 text-slate-400 hover:text-white rounded-lg cursor-pointer transition-colors"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleEditInit(post)}
                                  title="Edit Article"
                                  className="p-1.5 bg-[#01040a] hover:bg-slate-900 border border-slate-900 text-slate-400 hover:text-white rounded-lg cursor-pointer transition-colors"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDelete(post.id)}
                                  title="Delete Article"
                                  className="p-1.5 bg-[#01040a] hover:bg-slate-900 border border-slate-900 text-slate-400 hover:text-red-500 rounded-lg cursor-pointer transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in" id="admin-compose-grid">
            
            {/* Left side composing form (8 Units) */}
            <div className="lg:col-span-8 bg-[#020b1c]/50 border border-slate-900 p-6 md:p-8 rounded-3xl shadow-xl space-y-6" id="composing-form-container">
              
              <div className="flex items-center justify-between border-b border-slate-900 pb-4" id="composing-header">
                <div>
                  <h2 className="text-xl font-sans font-black text-white uppercase tracking-tight">
                    {editingPostId ? "Article Editor Suite" : "Write New Red Sea Journal"}
                  </h2>
                  <p className="text-xs text-zinc-500 font-sans mt-0.5">
                    {editingPostId ? "Updating existing live archive index." : "Draft, craft, and issue news reports to your Supabase core database."}
                  </p>
                </div>
                {editingPostId && (
                  <button
                    onClick={handleResetForm}
                    id="btn-abort-editing"
                    className="text-xs text-red-400 hover:text-red-300 transition-colors font-bold font-sans cursor-pointer"
                  >
                    Discard Changes
                  </button>
                )}
              </div>

              {/* Composition Workspace */}
              <form onSubmit={handleSavePost} className="space-y-5" id="admin-main-form">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label htmlFor="post-title-input" className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    id="post-title-input"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Enter the title reflecting your research or dispatch..."
                    required
                    className="w-full px-4 py-2.5 bg-[#01040a] border border-slate-900 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs font-sans placeholder-zinc-650 transition-colors"
                  />
                </div>

                {/* Excerpt Summary */}
                <div className="space-y-1.5">
                  <label htmlFor="post-excerpt-input" className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                    Short Excerpt / Hook
                  </label>
                  <input
                    type="text"
                    id="post-excerpt-input"
                    value={formExcerpt}
                    onChange={(e) => setFormExcerpt(e.target.value)}
                    placeholder="Brief 1-2 sentence hook designed for feed previews (optional - will auto-generate if empty)..."
                    className="w-full px-4 py-2.5 bg-[#01040a] border border-slate-900 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs font-sans placeholder-zinc-650 transition-colors"
                  />
                </div>

                {/* Content Area */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="post-content-input" className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                      Manuscript Content (Markdown supported) *
                    </label>
                    <span className="text-[9px] font-mono text-cyan-500/80">Headers like ## or ### work beautifully</span>
                  </div>
                  <textarea
                    id="post-content-input"
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder="Write your article body here. Markdown tags are supported (## Headings, > Quotes, - Bullets)..."
                    required
                    rows={12}
                    className="w-full px-4 py-3 bg-[#01040a] border border-slate-900 text-zinc-200 rounded-xl focus:outline-none focus:border-cyan-500 text-xs font-sans leading-relaxed placeholder-zinc-650 transition-colors"
                  />
                </div>

                {/* Grid Inputs: Category & Image, Read Time & Tags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Category Selector */}
                  <div className="space-y-1.5">
                    <label htmlFor="post-category-select" className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                      Category
                    </label>
                    <select
                      id="post-category-select"
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full p-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl focus:outline-none focus:border-red-500 text-zinc-400"
                    >
                      {CATEGORIES.slice(1).map(cat => (
                        <option key={cat} value={cat} className="bg-zinc-900 border-zinc-800 text-zinc-350">{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Read Time estimation */}
                  <div className="space-y-1.5">
                    <label htmlFor="post-readtime-input" className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                      Estimated Read time (Minutes)
                    </label>
                    <input
                      type="number"
                      id="post-readtime-input"
                      value={formReadTime}
                      onChange={(e) => setFormReadTime(Number(e.target.value) || 3)}
                      min={1}
                      max={60}
                      className="w-full p-2.5 bg-zinc-950 border border-zinc-800 text-zinc-200 rounded-xl focus:outline-none focus:border-red-500 text-xs"
                    />
                  </div>

                  {/* Cover Picture Uploader zone */}
                  <div className="space-y-3 p-4 bg-[#01040a]/40 border border-zinc-900 rounded-2xl">
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-zinc-550">
                      Cover Picture Upload or Link
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Left: Device File Upload */}
                      <div className="space-y-1.5">
                        <span className="block text-[9px] font-mono text-zinc-600">
                          Option A: PC or Phone Upload
                        </span>
                        
                        <div className="relative">
                          <input
                            type="file"
                            id="devices-img-uploader"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                          <label
                            htmlFor="devices-img-uploader"
                            className="flex flex-col items-center justify-center p-4 border border-dashed border-zinc-800 hover:border-cyan-500/40 hover:bg-zinc-900/10 rounded-xl cursor-pointer transition-all text-center gap-1.5 select-none"
                          >
                            <Upload className="w-4 h-4 text-cyan-400" />
                            <span className="text-[10px] text-zinc-350 font-bold">Choose Image File</span>
                            <span className="text-[8px] text-zinc-650 font-mono">Camera / Photos roll</span>
                          </label>
                        </div>
                      </div>

                      {/* Right: Cover URL & Template Seed */}
                      <div className="space-y-1.5">
                        <span className="block text-[9px] font-mono text-zinc-600">
                          Option B: Remote URL / Roll Seed
                        </span>
                        
                        <div className="relative">
                          <input
                            type="text"
                            id="post-imgurl-input"
                            value={formImageUrl && formImageUrl.startsWith('data:image') ? 'Uploaded Local Picture File' : formImageUrl}
                            disabled={!!formImageUrl && formImageUrl.startsWith('data:image')}
                            onChange={(e) => setFormImageUrl(e.target.value)}
                            placeholder="https://example.com/cover.jpg"
                            className="w-full pr-22 pl-3 py-2.5 bg-zinc-950 border border-zinc-900 text-zinc-150 rounded-xl focus:outline-none focus:border-red-500 text-[11px] font-sans disabled:opacity-50"
                          />
                          {(!formImageUrl || !formImageUrl.startsWith('data:image')) && (
                            <button
                              type="button"
                              id="btn-gen-unsplash"
                              onClick={() => {
                                const words = formTitle ? formTitle.split(' ').slice(0, 2).join('-') : 'ocean';
                                const seedStr = words ? encodeURIComponent(words) : Math.random().toString(36).substr(5);
                                setFormImageUrl(`https://picsum.photos/seed/${seedStr}/800/500`);
                              }}
                              className="absolute right-1.5 top-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] text-zinc-300 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                            >
                              Roll Seed
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Preview Area */}
                    {formImageUrl && (
                      <div className="flex items-center gap-3 bg-[#01040a]/80 border border-slate-900 p-2.5 rounded-xl">
                        <div className="w-16 h-10 rounded overflow-hidden bg-black shrink-0 relative border border-slate-950">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img 
                            src={formImageUrl} 
                            alt="Active Cover preview" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow space-y-0.5 min-w-0">
                          <p className="text-[9px] font-mono text-cyan-400 font-bold uppercase truncate">
                            {formImageUrl.startsWith('data:image') ? 'Uploaded local picture' : 'Active Remote URL'}
                          </p>
                          <p className="text-[8px] text-zinc-650 font-mono truncate">
                            {formImageUrl.startsWith('data:image') ? `${Math.round(formImageUrl.length / 1024)} KB encoded Base64` : formImageUrl}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormImageUrl('')}
                          className="p-1 border border-zinc-800 hover:border-red-500 hover:text-red-400 rounded-full text-zinc-400 transition-colors shrink-0 cursor-pointer"
                          title="Remove cover photo"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Tag builder */}
                  <div className="space-y-1.5">
                    <label htmlFor="post-tags-input" className="block text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                      Tags / Keywords (Comma separated)
                    </label>
                    <input
                      type="text"
                      id="post-tags-input"
                      value={formTags}
                      onChange={(e) => setFormTags(e.target.value)}
                      placeholder="Red Sea, Ecology, Freight, Shipping"
                      className="w-full px-4 py-2.5 bg-[#01040a] border border-slate-900 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs font-sans placeholder-zinc-650"
                    />
                    <p className="text-[10px] text-zinc-505 leading-relaxed font-sans mt-1">
                      Separated by comma. Useful for filtering in the directory.
                    </p>
                  </div>

                </div>

                {/* Draft vs publish state and buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-900 pt-5 mt-6 gap-4" id="composition-footer-row">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="draft-checkbox"
                      checked={isFormPublished}
                      onChange={(e) => setIsFormPublished(e.target.checked)}
                      className="w-4 h-4 text-cyan-500 border-slate-900 bg-[#01040a] rounded focus:ring-cyan-500 focus:ring-offset-[#020b1c]"
                    />
                    <label htmlFor="draft-checkbox" className="text-xs font-sans text-zinc-400 select-none">
                      Publish immediately (Otherwise store as Admin Draft)
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      id="btn-cancel-draft"
                      onClick={() => { handleResetForm(); setAdminSubView('dashboard'); }}
                      className="px-5 py-2 border border-slate-900 hover:border-slate-800 rounded-full text-xs font-sans font-bold text-zinc-400 hover:text-white hover:bg-slate-900 transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      id="btn-save-draft"
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-500 hover:shadow-cyan-950/35 text-white rounded-full text-xs font-sans font-black tracking-wide shadow-md transition-colors cursor-pointer"
                    >
                      {editingPostId ? "Sync Updates" : "Issue Publication"}
                    </button>
                  </div>
                </div>

              </form>

            </div>

            {/* Right side AI Copilot Workspace (4 Units) */}
            <div className="lg:col-span-4 bg-[#020b1c]/50 border border-slate-900 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl" id="ai-copilot-container">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-900 pb-3">
                  <Sparkles className="w-5 h-5 text-cyan-400" /> 
                  <h3 className="text-sm font-sans font-black tracking-wider uppercase text-white">
                    Gemini Editorial Copilot
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Use Google GenAI to brainstorm structural outlines, generate smart tags from text body, proofread style phrasing, or compose initial drafts in a click.
                </p>

                {/* Tool navigation Tab bar */}
                <div className="flex border-b border-slate-900 text-xs">
                  <button
                    type="button"
                    onClick={() => setSidebarTab('presets')}
                    id="tab-presets"
                    className={`flex-1 text-center py-2 font-mono transition-all border-b-2 font-medium cursor-pointer ${
                      sidebarTab === 'presets' 
                        ? 'border-cyan-500 text-cyan-400' 
                        : 'border-transparent text-zinc-500 hover:text-zinc-350'
                    }`}
                  >
                    COMPOSE
                  </button>
                  <button
                    type="button"
                    onClick={() => setSidebarTab('proofread')}
                    id="tab-proofread"
                    className={`flex-1 text-center py-2 font-mono transition-all border-b-2 font-medium relative cursor-pointer ${
                      sidebarTab === 'proofread' 
                        ? 'border-cyan-500 text-cyan-400' 
                        : 'border-transparent text-zinc-500 hover:text-zinc-355'
                    }`}
                  >
                    REFINE
                  </button>
                </div>

                {/* Tab content 1: AI Drafting / Outline Generator */}
                {sidebarTab === 'presets' && (
                  <div className="space-y-4 pt-1" id="presets-panel-view">
                    
                    <div className="space-y-1.5">
                      <label htmlFor="ai-prompt-editor" className="block text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                        AI Composition Topic / Theme
                      </label>
                      <input
                        type="text"
                        id="ai-prompt-editor"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g. Resilient corals in the Gulf of Aqaba"
                        className="w-full px-3 py-2 text-xs bg-[#01040a] border border-slate-900 text-zinc-100 rounded-xl focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1" id="tools-button-group">
                      <button
                        type="button"
                        id="btn-gemini-outline"
                        onClick={() => triggerGeminiTool('outline')}
                        disabled={aiLoading}
                        className="py-2 px-3 bg-[#01040a] hover:bg-slate-900 border border-slate-900 text-zinc-250 text-[10px] font-sans font-bold leading-normal rounded-full transition-all disabled:opacity-50 cursor-pointer"
                      >
                        Gen Outline
                      </button>
                      <button
                        type="button"
                        id="btn-gemini-draft"
                        onClick={() => triggerGeminiTool('ai_draft')}
                        disabled={aiLoading}
                        className="py-2 px-3 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-sans font-black leading-normal rounded-full transition-all disabled:opacity-50 cursor-pointer shadow-sm"
                      >
                        Draft Article
                      </button>
                    </div>

                    <div className="text-[10px] text-zinc-400 leading-relaxed italic bg-[#01040a]/70 p-3.5 border border-dashed border-slate-900 rounded-2xl">
                      🔍 Pro tip: Type a general topic like &ldquo;Suez Canal security shifts global shipping&rdquo; and click <strong>Draft Article</strong> to generate a template instantly!
                    </div>

                  </div>
                )}

                {/* Tab content 2: Proofreading and Tags Extraction */}
                {sidebarTab === 'proofread' && (
                  <div className="space-y-4 pt-1" id="proofread-panel-view">
                    
                    <div className="text-[11px] text-zinc-400 leading-relaxed font-sans bg-[#01040a]/70 p-3.5 border border-slate-900 rounded-2xl space-y-2">
                      <p className="text-zinc-300 font-bold">🚀 Copyeditor Operations:</p>
                      <ul className="list-disc pl-4 space-y-1 text-[10px] text-zinc-400">
                        <li>Make sure you have typed text in the main <strong>Manuscript Content</strong> input field first.</li>
                        <li>The Gemini copyeditor corrects wording, ensures formal prose, and polishes section flows.</li>
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-2" id="polish-button-group">
                      <button
                        type="button"
                        id="btn-gemini-proofread"
                        onClick={() => triggerGeminiTool('proofread')}
                        disabled={aiLoading}
                        className="py-2 px-2 bg-[#01040a] hover:bg-slate-900 border border-slate-900 text-zinc-300 font-bold text-[10px] rounded-full disabled:opacity-50 cursor-pointer"
                      >
                        Proofread Draft
                      </button>
                      <button
                        type="button"
                        id="btn-gemini-tags"
                        onClick={() => triggerGeminiTool('tag_generator')}
                        disabled={aiLoading}
                        className="py-2 px-2 border border-blue-900 hover:border-blue-700 text-cyan-400 font-bold text-[10px] rounded-full hover:bg-blue-950/20 disabled:opacity-50 cursor-pointer"
                      >
                        Inject Smart Tags
                      </button>
                    </div>

                  </div>
                )}

                {/* Live Output Log Area */}
                <div className="space-y-2 pt-2" id="ai-logs-terminal">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">AI Output Terminal</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>

                  <div className="w-full min-h-[160px] max-h-[300px] overflow-y-auto bg-[#01040a] border border-slate-900 p-4 rounded-2xl text-[11px] font-mono text-zinc-300 leading-relaxed space-y-2 select-text scrollbar-thin">
                    {aiLoading ? (
                      <div className="flex flex-col items-center justify-center h-full py-10 space-y-2">
                        <div className="w-5 h-5 border-2 border-slate-800 border-t-cyan-500 rounded-full animate-spin" />
                        <span className="text-[10px] text-zinc-500 animate-pulse">Consulting Google GenAI...</span>
                      </div>
                    ) : aiError ? (
                      <div className="text-red-400 text-[11px] leading-relaxed">
                        ⚠️ error: {aiError}
                      </div>
                    ) : aiOutput ? (
                      <div className="space-y-4">
                        <div className="whitespace-pre-wrap text-[11px]" id="ai-output-box-content">{aiOutput}</div>
                        
                        {sidebarTab === 'presets' && !aiOutput.startsWith('✨') && (
                          <div className="border-t border-slate-900 pt-2 flex justify-end">
                            <button
                              type="button"
                              id="btn-apply-ai-draft"
                              onClick={applyAiGeneratedDraft}
                              className="bg-emerald-450 hover:bg-emerald-500 text-zinc-950 text-[10px] font-sans font-extrabold py-1 px-3 rounded-full transition-colors cursor-pointer"
                            >
                              Apply Draft to Editor
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-zinc-650 italic text-[11px]">No active AI process. Choose a tool above to start generating.</span>
                    )}

                  </div>
                </div>

              </div>

              {/* Reset panel button */}
              <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>Model: gemini-3.5-flash</span>
                <span className="flex items-center gap-1">
                  <Database className="w-3 h-3 text-cyan-400" />
                  Local + Supabase Sandbox
                </span>
              </div>

            </div>
          </div>
          )}
          </>
          )}
        </div>
        )}

        {/* State 4: ABOUT JOURNAL VIEW */}
        {view === 'about' && (
          <div className="max-w-4xl mx-auto space-y-12 animate-fade-in py-6" id="about-container">
            {/* Hero Section */}
            <div className="text-center space-y-4 py-8 border-b border-slate-900/60">
              <div className="inline-flex p-3 bg-blue-600/10 border border-blue-500/20 rounded-full text-cyan-400 mb-2">
                <BookOpen className="w-8 h-8 animate-pulse" />
              </div>
              <h2 className="text-3xl md:text-5xl font-sans font-black uppercase text-white tracking-tight">
                ABOUT RED SEA <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">FOCUS</span>
              </h2>
              <p className="text-sm md:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                Red Sea Focus is an independent politics and diplomacy platform dedicated to analysis of geopolitical shifts, strategic maritime corridors, and the ecological dynamics of key Afro-Eurasian trade pathways.
              </p>
            </div>

            {/* Content Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="about-details">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-455" />
                  <h3 className="text-sm font-sans font-bold text-white uppercase tracking-wider pb-1">
                    Our Strategic Mission
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Red Sea Focus serves as a critical reporting node at the intersection of Europe, Asia, and Africa. We believe that global maritime corridors and coral reef ecostructure are intrinsically linked. The Red Sea handles over 10% of global seaborne Trade while supporting pioneering thermal-tolerant core biomes resistant to climate degradation.
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Through analytical reporting, satellite ocean logs, and co-authoring tools assisted by Google Gemini, we report on shipping bottleneck tolls, maritime risk registry indexes, and coral genomes with absolute academic independence.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-455" />
                  <h3 className="text-sm font-sans font-bold text-white uppercase tracking-wider pb-1">
                    Editorial Standpoints
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  This journal maintains objective, non-partisan reporting on shipping channels, naval coordinates, and marine sanctuary treaties. All articles are compiled with actual verified telemetry from AIS vessel registers, local research bureaus in Aqaba, Cairo, and London, and peer scientific advisory committees.
                </p>
                <div className="p-4 bg-[#01040a]/80 border border-slate-900 rounded-2xl flex items-center gap-4 shadow-md">
                  <Shield className="w-8 h-8 text-cyan-400 shrink-0" />
                  <div>
                    <h5 className="text-[10px] font-bold text-white uppercase tracking-wide">100% Peer Verified Standards</h5>
                    <p className="text-[9px] text-zinc-500 leading-relaxed font-mono">
                      Every geographical and bathymetric statistic published is calibrated by multiple international sensors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Advisory / Team */}
            <div className="space-y-6 pt-6 border-t border-slate-900" id="advisory-board">
              <h3 className="text-xs uppercase tracking-[0.2em] font-mono text-zinc-500 font-bold text-center">
                Scientific Advisory & Editorial Officers
              </h3>

              {/* CEO spotlight */}
              <div className="max-w-3xl mx-auto bg-gradient-to-r from-cyan-950/20 via-[#020b1c]/40 to-blue-950/10 border border-slate-900 p-6 rounded-3xl space-y-4 shadow-xl relative overflow-hidden" id="ceo-spotlight">
                <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xl select-none font-sans uppercase">
                    LM
                  </div>
                  <div className="space-y-0.5">
                    <span className="inline-block px-2 py-0.5 bg-cyan-500/15 border border-cyan-500/30 text-[8px] text-cyan-400 font-mono tracking-widest uppercase rounded mb-1">
                      EXECUTIVE OFFICE
                    </span>
                    <h4 className="text-lg font-sans font-black text-white uppercase tracking-tight">Dr. Layla Al-Masri</h4>
                    <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Chief Executive Officer (CEO) & Chief Biologist</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed italic">
                  &ldquo;At Red Sea Focus, we couple high-frequency satellite telemetry with secure, decentralized database records. Our custom-engineered architecture operates at lightning speed, allowing writers to publish ocean dispatches in real-time while safeguarding user privacy on the Supabase ledger.&rdquo;
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-[#020b1c]/30 border border-slate-900/80 p-5 rounded-2xl space-y-2 text-center shadow-md">
                  <p className="text-sm font-sans font-bold text-white">Dr. Layla Al-Masri</p>
                  <p className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Coral Biomics · Aqaba</p>
                  <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                    Lead scientist investigating thermal resistance gene expressions in the Gulf of Aqaba.
                  </p>
                </div>
                <div className="bg-[#020b1c]/30 border border-slate-900/80 p-5 rounded-2xl space-y-2 text-center shadow-md">
                  <p className="text-sm font-sans font-bold text-white">Prof. Marcus Sterling</p>
                  <p className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Maritime Logistics · Cairo</p>
                  <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                    Author of the Bab-el-Mandeb Transit Registry and canal congestion models.
                  </p>
                </div>
                <div className="bg-[#020b1c]/30 border border-slate-900/80 p-5 rounded-2xl space-y-2 text-center shadow-md">
                  <p className="text-sm font-sans font-bold text-white">Aditi Sen, FRGS</p>
                  <p className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Coastal Treaties · London</p>
                  <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                    Advising coastal sovereign committees on marine economic boundaries and protection zones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* State 5: CONTACT PAGE VIEW */}
        {view === 'contact' && (
          <div className="max-w-xl mx-auto space-y-8 animate-fade-in py-6 text-center" id="contact-container">
            {/* Header */}
            <div className="space-y-2.5 py-4 border-b border-slate-900/60">
              <h2 className="text-2xl md:text-3xl font-sans font-black uppercase text-white tracking-tight">
                EDITORIAL CONTACT INFO
              </h2>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                Send regional research transcripts, appeal corrections, or request geospatial ocean data indexes.
              </p>
            </div>

            {/* Core details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left" id="office-details">
              <div className="p-4 bg-[#020b1c]/30 border border-slate-900 rounded-2xl space-y-2">
                <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-xs uppercase font-sans">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Hargeisa Somaliland</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                 26 june   Street,  26 june District, Hargeisa, Somaliland.
                </p>
              </div>

              <div className="p-4 bg-[#020b1c]/30 border border-slate-900 rounded-2xl space-y-2">
                <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-xs uppercase font-sans">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Secure Communications</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                  AbadirHassan10@gmail.com<br/>
                  AbadirHassan10@gmail.com
                </p>
              </div>
            </div>

            {/* Submit dynamic contact form */}
            {contactSubmitted ? (
              <div className="bg-emerald-950/20 border border-emerald-900/40 p-8 rounded-3xl text-center space-y-3.5 animate-bounce">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-sans font-black text-white uppercase">Inquiry Transmitted</h3>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed font-sans">
                  Your research manuscript or inquiry has been safely queued as System Registry Sequence #{contactTicketNum || 4821}. Our regional offices in Zamalek or London will respond via encrypted mail soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 bg-[#020b1c]/50 border border-slate-900 p-6 md:p-8 rounded-3xl text-left shadow-xl">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-550">Inquirer Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Dr. Jordan"
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-550">Secure Email</label>
                    <input 
                      type="email" 
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. j.marine@corridor.org"
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-555">Inquiry Topic / Corridor Department</label>
                  <select 
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-400 rounded-xl focus:outline-none focus:border-cyan-500 text-xs font-sans"
                  >
                    <option value="Research Inquiry">Geology & Coral Ecology Research Submission</option>
                    <option value="Toll Registry">Suez- Bab Corridor Transportation Logging</option>
                    <option value="Press / Correction">Typographic Correction & Appeal</option>
                    <option value="Grants / Sponsorship">Institutional Grant Proposal</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-zinc-555">Manuscript Draft or Inquiry Scope</label>
                  <textarea 
                    required
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Enter details of shipping transponders, coral genetics, or draft credentials..."
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-150 rounded-xl focus:outline-none focus:border-cyan-500 text-xs font-sans placeholder-zinc-650"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={submittingContact}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-sans font-black tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {submittingContact ? (
                    <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <span>Transmit Secure Message</span>
                  )}
                </button>
              </form>
            )}
          </div>
        )}

      </main>

      {/* Settings Drawer / Modal overlay */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto" id="settings-overlay">
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              id="settings-modal"
              className="bg-[#020b1c] border border-slate-900 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden font-sans"
            >
              
              {/* Header */}
              <div className="bg-[#01040a]/90 border-b border-slate-950 text-white p-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Database className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-sm font-sans font-black uppercase tracking-wider">
                    REDSYNC DATABASE PANELS
                  </h3>
                </div>
                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  id="btn-close-settings-top"
                  className="p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-zinc-400 hover:text-white" />
                </button>
              </div>

              {/* Status Banner */}
              <div className="p-6 space-y-6">
                
                <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                  dbConnected 
                    ? 'bg-emerald-950/20 border-emerald-900/50 text-emerald-400' 
                    : 'bg-amber-950/20 border-amber-900/50 text-amber-400'
                }`} id="db-connection-status-block">
                  {dbConnected ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p className="font-bold text-sm tracking-tight text-white">
                      {dbConnected 
                        ? "SUPABASE CONNECTION ACTIVE" 
                        : "SHOWCASE LIVE PLAYGROUND MODE"}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {dbConnected 
                        ? "Success. All newly created, modified, and deleted posts synchronize immediately with your remote Supabase cloud table!"
                        : "No active database keys found. The blog currently reads and writes to your local browser storage. Changes will persist on your local machine, but won't be saved globally in the cloud."}
                    </p>
                  </div>
                </div>

                {/* Seed / Insert Actions always visible or prominent if connected */}
                {dbConnected && (
                  <div className="p-4 bg-[#01040a]/60 rounded-xl border border-slate-900/80 space-y-3" id="db-action-seed-container">
                    <div className="flex items-center gap-2">
                      <Newspaper className="w-4 h-4 text-cyan-450" />
                      <h4 className="text-[10px] uppercase tracking-widest font-mono text-zinc-400 font-bold">
                        Database Quick Actions
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      Click the button below to upload the preset core news dispatches (Red Sea Corals, Navigation Currents, Eco-Tourism) directly into your remote Supabase database table (<code className="font-mono text-cyan-400 text-[10px]">posts</code>).
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleUploadPresetNews}
                        disabled={seeding}
                        id="btn-seed-supabase-news"
                        className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-850 text-white text-xs font-sans font-bold py-2 px-4 rounded-lg tracking-wider transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-cyan-950/20"
                      >
                        {seeding ? (
                          <>
                            <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Inserting News...</span>
                          </>
                        ) : (
                          <>
                            <Database className="w-3.5 h-3.5" />
                            <span>Insert news to Supabase Table</span>
                          </>
                        )}
                      </button>
                    </div>

                    {seedSuccessMsg && (
                      <p className="text-xs font-semibold text-emerald-400 font-sans bg-emerald-950/20 border border-emerald-900/50 rounded-lg p-2.5 mt-2">
                        {seedSuccessMsg}
                      </p>
                    )}

                    {seedErrorMsg && (
                      <div className="text-xs text-red-400 font-sans leading-relaxed bg-red-950/20 border border-red-900/50 rounded-lg p-2.5 mt-2 space-y-1">
                        <p className="font-bold">Execution Error:</p>
                        <p>{seedErrorMsg}</p>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1 pt-1 border-t border-red-900/20">
                          Hint: Run the CREATE TABLE posts SQL statement in your Supabase SQL Editor.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Configuration Checklist */}
                {!dbConnected && (
                  <div className="space-y-3" id="db-config-help">
                    <h4 className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">
                      HOW TO ACTIVATE COMPATIBILITY SYNC
                    </h4>
                    
                    <div className="text-xs space-y-2 leading-relaxed text-zinc-400 font-sans">
                      <p>
                        1. Open the **Secrets** or **Settings** panel in Google AI Studio.
                      </p>
                      <p>
                        2. Define and verify the two environment variables listed below:
                      </p>
                      <div className="bg-[#01040a] border border-slate-950 p-3.5 rounded-xl font-mono text-[10px] text-zinc-300 space-y-1 shadow-inner select-all">
                        <p>NEXT_PUBLIC_SUPABASE_URL=&ldquo;https://your-project.supabase.co&rdquo;</p>
                        <p>NEXT_PUBLIC_SUPABASE_ANON_KEY=&ldquo;eyJhbGciOi...&rdquo;</p>
                      </div>
                      <p>
                        3. Click **Restart Dev Server** or refresh the preview to connect successfully!
                      </p>
                    </div>
                  </div>
                )}

                {/* Schema code segment */}
                <div className="space-y-2 border-t border-slate-900 pt-4" id="supabase-sql-block">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">
                      SQL SCHEMA SETUP MANUAL
                    </span>
                    <button
                      onClick={copySqlBlock}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-400 hover:underline cursor-pointer"
                    >
                      {copiedSql ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>Copied Schema!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy SQL block</span>
                        </>
                      )}
                    </button>
                  </div>
                   <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                    Make sure your active Supabase database template has the `posts` and `users` tables created in your **SQL Editor** with matching schema definitions:
                  </p>
                  <pre className="bg-[#01040a] text-zinc-300 p-4 rounded-xl text-[10px] font-mono select-all overflow-x-auto border-l-2 border-cyan-500 max-h-72 overflow-y-auto space-y-4">
{`-- 1. Create posts table
create table if not exists posts (
  id text primary key,
  title text not null,
  content text not null,
  excerpt text,
  category text,
  read_time integer default 3,
  published boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  image_url text,
  tags text[]
);

-- 2. Create users table
create table if not exists users (
  id text primary key,
  username text not null unique,
  email text not null unique,
  password_hash text not null,
  role text default 'reader',
  created_at timestamp with time zone default timezone('utc'::text, now())
);`}
                  </pre>
                  
                </div>

                {/* Controls */}
                <div className="border-t border-slate-900 pt-4 flex justify-end" id="settings-footer">
                  <button
                    onClick={() => setIsSettingsOpen(false)}
                    id="btn-dismiss-settings-bottom"
                    className="px-5 py-2 bg-[#01040a] border border-slate-900 text-zinc-300 text-xs font-bold font-sans rounded-full hover:bg-slate-900 hover:text-white transition-all cursor-pointer"
                  >
                    CLOSE CONNECTIONS PANEL
                  </button>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* Sophisticated Editorial Footer */}
      <footer className="border-t border-slate-950 bg-[#01040a]/90 py-16 px-6 mt-20" id="main-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              <h4 className="text-sm font-sans font-black tracking-widest text-white uppercase">
                RED SEA FOCUS
              </h4>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              An investigative publication dedicated to regional oceanography, maritime transport logs, and geopolitical bottlenecks at the heart of Afro-Eurasian trade routes.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 font-bold">
              Archived Volumes
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-zinc-400 font-sans">
              <a href="#" className="hover:text-cyan-400 transition-colors">Vol. I - Coral Breeding</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Vol. II - Suez Analytics</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Vol. III - Bab Logistics</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Vol. IV - Coastline Resorts</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 font-bold">
              Sync Stack
            </h4>
            <div className="text-xs space-y-1 font-mono text-zinc-500">
              <p>Platform: Next.js + Tailwind v4</p>
              <p>Database: Supabase Core Client</p>
              <p>AI Engine: @google/genai </p>
              <p>Host: Live Preview Runtime</p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-950 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-550 font-mono gap-4" id="footer-bottom">
          <p>© {new Date().getFullYear()} RED SEA FOCUS. MANUFACTURED WITH PRISTINE ENGINEERING STANDARDS.</p>
          <div className="flex gap-4 items-center">
            <a href="#" className="hover:underline">Editorial Policies</a>
            <span>•</span>
            <a href="#" className="hover:underline">Research Licensing</a>
            <span>•</span>
            <button
              type="button"
              onClick={() => { setView('admin'); setSelectedPost(null); }}
              className="hover:underline hover:text-cyan-400 flex items-center gap-1 cursor-pointer bg-transparent border-0 font-mono p-0 text-zinc-550"
              title="Editorial Staff Portal Access"
            >
              <Shield className="w-3 h-3 text-cyan-550" />
              <span>Staff Access</span>
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
