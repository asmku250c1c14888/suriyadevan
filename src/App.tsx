import React, { useState, useEffect } from 'react';
import { 
  Search, Shield, Globe, Award, Briefcase, FileText, Sparkles, HelpCircle, 
  Mail, Phone, MapPin, ExternalLink, ArrowUpRight, CheckCircle2, ChevronDown, 
  ChevronUp, Instagram, Facebook, Linkedin, X, Eye, Send, Filter, Check, BookOpen, 
  Layers, Cpu, PlayCircle, MessageSquare
} from 'lucide-react';

export default function App() {
  const [portfolio, setPortfolio] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [creative, setCreative] = useState<any>(null);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters & State
  const [blogFilter, setBlogFilter] = useState('All');
  const [projectCategory, setProjectCategory] = useState('All');
  const [creativeTab, setCreativeTab] = useState('logosThumbnails');
  const [faqCategory, setFaqCategory] = useState('All');
  const [faqSearch, setFaqSearch] = useState('');
  const [expandedFaqs, setExpandedFaqs] = useState<Record<string, boolean>>({});

  // Lightbox Modal
  const [lightboxItem, setLightboxItem] = useState<any>(null);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    serviceFocus: 'SEO & AI Overview (AEO/GEO)',
    projectDetails: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success?: boolean; message?: string } | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [pRes, prRes, bRes, cRes, fRes] = await Promise.all([
          fetch('/api/portfolio'),
          fetch('/api/projects'),
          fetch('/api/blogs'),
          fetch('/api/creative'),
          fetch('/api/faqs')
        ]);
        const pData = await pRes.json();
        const prData = await prRes.json();
        const bData = await bRes.json();
        const cData = await cRes.json();
        const fData = await fRes.json();

        setPortfolio(pData);
        setProjects(prData);
        setBlogs(bData);
        setCreative(cData);
        setFaqs(fData);
      } catch (err) {
        console.error("Failed to load portfolio data", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitResult({ success: true, message: 'Consultation request submitted successfully! Suriyadevan will connect with you shortly.' });
        setContactForm({ name: '', email: '', serviceFocus: 'SEO & AI Overview (AEO/GEO)', projectDetails: '' });
      } else {
        setSubmitResult({ success: false, message: data.error || 'Submission failed. Please try again.' });
      }
    } catch (err) {
      setSubmitResult({ success: false, message: 'Network error. Please email directly at suriya2993@gmail.com' });
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFaq = (id: string) => {
    setExpandedFaqs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (loading || !portfolio) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#C84B31] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="font-syne text-lg text-[#141413]">Loading Suriyadevan S Portfolio...</p>
        </div>
      </div>
    );
  }

  const filteredBlogs = blogFilter === 'All' 
    ? blogs 
    : blogs.filter(b => b.client.toLowerCase() === blogFilter.toLowerCase());

  const filteredProjects = projectCategory === 'All'
    ? projects
    : projects.filter(p => p.category === projectCategory);

  const filteredFaqs = faqs.filter(f => {
    const matchesCat = faqCategory === 'All' || f.category === faqCategory;
    const matchesSearch = faqSearch === '' || 
      f.question.toLowerCase().includes(faqSearch.toLowerCase()) || 
      f.answer.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141413] selection:bg-[#C84B31] selection:text-white">
      
      {/* Sticky Glassmorphism Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF8F5]/80 border-b border-[#E8E4DD]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#141413] text-[#FAF8F5] flex items-center justify-center font-syne font-bold text-lg group-hover:bg-[#C84B31] transition-colors">
              SS
            </div>
            <div>
              <span className="font-syne font-bold text-lg tracking-tight block">SURIYADEVAN S</span>
              <span className="text-xs text-[#57544E] font-medium block">SEO, AEO & GEO Specialist</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-[#57544E]">
            <a href="#proofs" className="hover:text-[#141413] transition-colors">Verified Proofs</a>
            <a href="#clients" className="hover:text-[#141413] transition-colors">Client Portfolio</a>
            <a href="#blogs" className="hover:text-[#141413] transition-colors">Publications</a>
            <a href="#strategy" className="hover:text-[#141413] transition-colors">Strategy Decks</a>
            <a href="#creative" className="hover:text-[#141413] transition-colors">Creative Studio</a>
            <a href="#faq" className="hover:text-[#141413] transition-colors">Q&A Hub</a>
          </nav>

          <div className="flex items-center space-x-4">
            <a 
              href="#contact" 
              className="px-5 py-2.5 rounded-full bg-[#141413] text-[#FAF8F5] text-xs font-semibold hover:bg-[#C84B31] transition-all shadow-sm"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFECE6] border border-[#E2DDD5] text-xs font-semibold text-[#2D6A4F]">
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse"></span>
              <span>{portfolio.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-syne font-extrabold tracking-tight leading-[1.15] text-[#141413]">
              Search Intelligence, <br />
              <span className="font-editorial italic font-normal text-[#C84B31] text-5xl sm:text-6xl lg:text-7xl">AI Visibility</span> & Brand Craft.
            </h1>

            <p className="text-lg text-[#57544E] font-normal leading-relaxed max-w-2xl">
              {portfolio.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#proofs" 
                className="px-7 py-3.5 rounded-full bg-[#141413] text-[#FAF8F5] text-sm font-semibold hover:bg-[#C84B31] transition-all flex items-center space-x-2 shadow-sm"
              >
                <span>Explore AI & SEO Proof</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/in/suriyadevan/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full border border-[#0A66C2] text-[#0A66C2] bg-[#0A66C2]/5 text-sm font-semibold hover:bg-[#0A66C2] hover:text-white transition-all flex items-center space-x-2 shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
                <span>Connect on LinkedIn Profile</span>
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E8E4DD]">
              {portfolio.stats.map((stat: any, idx: number) => (
                <div key={idx} className="space-y-1">
                  <div className="text-3xl font-syne font-bold text-[#141413]">{stat.value}</div>
                  <div className="text-xs text-[#57544E] font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#C84B31]/10 to-[#2D6A4F]/10 blur-2xl -z-10"></div>
              <div className="rounded-3xl bg-white p-6 border border-[#E8E4DD] shadow-xl space-y-6">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF8F5] relative">
                  <img 
                    src="/assets/aistudio/image_cec296c2.png" 
                    alt="Suriyadevan S" 
                    className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-white/40 shadow-sm">
                    <div className="font-syne font-bold text-sm">Suriyadevan S</div>
                    <div className="text-xs text-[#57544E]">Digital Marketer & Creative Strategist</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#57544E] uppercase tracking-wider">
                    <span>Core Expertise</span>
                    <span>Tamil Nadu & Global</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['SEO', 'AEO / AI Overviews', 'GEO (ChatGPT/Gemini)', 'GMB 3-Pack', 'Meta & Google Ads', 'Content Strategy'].map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] text-xs font-medium text-[#141413]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified SEO, AEO, GEO & GMB Proof Showcase */}
      <section id="proofs" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#C84B31] uppercase tracking-widest">
            <Shield className="w-4 h-4" />
            <span>Verified Results</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-syne font-bold text-[#141413]">
            SEO, AEO, GEO & GMB Proof Showcase
          </h2>
          <p className="text-[#57544E] text-base leading-relaxed">
            Real search citations, zero-click answer dominance, and map ranking metrics achieved across live client campaigns. Click any proof card to inspect in high-resolution lightbox.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.proofs.map((proof: any) => (
            <div 
              key={proof.id}
              onClick={() => setLightboxItem(proof)}
              className="group bg-white rounded-2xl border border-[#E8E4DD] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#FAF8F5] relative">
                <img 
                  src={proof.image} 
                  alt={proof.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#141413]/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {proof.category}
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-md text-[#141413] px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-2 shadow-lg">
                    <Eye className="w-4 h-4" />
                    <span>Inspect Proof</span>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#57544E]">
                    <span>{proof.date}</span>
                    <span className="font-bold text-[#2D6A4F] px-2 py-0.5 rounded bg-[#2D6A4F]/10">{proof.metric}</span>
                  </div>
                  <h3 className="text-xl font-syne font-bold text-[#141413] group-hover:text-[#C84B31] transition-colors">
                    {proof.title}
                  </h3>
                  <p className="text-sm text-[#57544E] leading-relaxed">
                    {proof.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#F0ECE1] flex items-center justify-between text-xs font-semibold text-[#141413]">
                  <span>Click to view proof</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C84B31]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Client Portfolio (6 Active Accounts) */}
      <section id="clients" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#2D6A4F] uppercase tracking-widest">
            <Briefcase className="w-4 h-4" />
            <span>Active Enterprise & Brand Management</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-syne font-bold text-[#141413]">
            Live Client Portfolio
          </h2>
          <p className="text-[#57544E] text-base leading-relaxed">
            Direct marketing management, technical SEO, and social execution across 6 premier client accounts in Coimbatore, Palani, and Tamil Nadu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.clients.map((client: any, index: number) => (
            <div key={index} className="bg-white rounded-2xl border border-[#E8E4DD] p-6 space-y-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#FAF8F5] relative">
                  <img src={client.image} alt={client.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-xs font-bold text-[#141413]">
                    {client.location}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#C84B31] uppercase tracking-wider">{client.industry}</div>
                  <h3 className="text-2xl font-syne font-bold text-[#141413]">{client.name}</h3>
                </div>
                <p className="text-sm text-[#57544E] leading-relaxed">
                  {client.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F0ECE1]">
                <div className="bg-[#FAF8F5] p-3 rounded-xl space-y-1">
                  <div className="text-[11px] font-semibold text-[#57544E] uppercase">Scope of Work</div>
                  <div className="text-xs font-medium text-[#141413]">{client.scope}</div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#2D6A4F]">{client.metrics}</span>
                  <a 
                    href={client.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 font-semibold text-[#141413] hover:text-[#C84B31]"
                  >
                    <span>Visit Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Published Blogs Section */}
      <section id="blogs" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#C84B31] uppercase tracking-widest">
              <FileText className="w-4 h-4" />
              <span>Thought Leadership</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-syne font-bold text-[#141413]">
              Published Blogs & Articles
            </h2>
            <p className="text-[#57544E] text-base leading-relaxed">
              Authoritative technical guides and editorial brand articles written for Indtrax Industries and INSD Coimbatore.
            </p>
          </div>

          {/* Client Filter Tabs */}
          <div className="flex items-center space-x-2 bg-white p-1.5 rounded-full border border-[#E8E4DD] shadow-sm">
            {['All', 'Indtrax', 'INSD'].map((tab) => (
              <button
                key={tab}
                onClick={() => setBlogFilter(tab)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                  blogFilter === tab 
                    ? 'bg-[#141413] text-white shadow-sm' 
                    : 'text-[#57544E] hover:text-[#141413]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBlogs.map((blog: any) => (
            <a 
              key={blog.id}
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white p-8 rounded-2xl border border-[#E8E4DD] hover:border-[#141413] transition-all flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] text-xs font-bold text-[#C84B31]">
                    {blog.client}
                  </span>
                  <div className="flex items-center space-x-3 text-xs text-[#57544E]">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-syne font-bold text-[#141413] group-hover:text-[#C84B31] transition-colors leading-snug">
                  {blog.title}
                </h3>
                <p className="text-sm text-[#57544E] leading-relaxed">
                  {blog.snippet}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0ECE1] flex items-center justify-between text-xs font-semibold text-[#141413]">
                <span className="group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1">
                  <span>Read Full Publication</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C84B31]" />
                </span>
                <span className="text-[#57544E]">{blog.client === 'Indtrax' ? 'indtrax.com' : 'insd.edu.in'}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Strategy Decks & Audits Section */}
      <section id="strategy" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#2D6A4F] uppercase tracking-widest">
              <Layers className="w-4 h-4" />
              <span>Comprehensive Planning</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-syne font-bold text-[#141413]">
              Strategy Decks & Audits (25+)
            </h2>
            <p className="text-[#57544E] text-base leading-relaxed">
              Explore professional marketing plans, performance ad campaigns, and brand ecosystem analyses for leading enterprises.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Performance Ads', 'Growth & Ecommerce', 'Web & UX', 'Brand Strategy', 'Social & Influencer'].map((cat) => (
              <button
                key={cat}
                onClick={() => setProjectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  projectCategory === cat 
                    ? 'bg-[#141413] text-white shadow-sm' 
                    : 'bg-white border border-[#E8E4DD] text-[#57544E] hover:text-[#141413]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj: any) => (
            <div key={proj.id} className="bg-white rounded-2xl border border-[#E8E4DD] overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-[#FAF8F5] relative">
                <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-[#141413]/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {proj.category}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#C84B31]">{proj.client}</div>
                  <h3 className="text-xl font-syne font-bold text-[#141413] leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-[#57544E] leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#F0ECE1]">
                  <div className="flex items-center justify-between text-xs font-bold text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-2 rounded-lg">
                    <span>Impact: {proj.impact}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag: string, i: number) => (
                      <span key={i} className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] text-[11px] text-[#57544E]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Creative Studio Tabbed Gallery */}
      <section id="creative" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#C84B31] uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>Visual Craft & Design</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-syne font-bold text-[#141413]">
            Creative Studio Gallery
          </h2>
          <p className="text-[#57544E] text-base leading-relaxed">
            High-converting branding marks, YouTube thumbnails, podcast visual art, and social media carousel covers. Click to inspect in lightbox.
          </p>
        </div>

        {/* Studio Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#E8E4DD] shadow-sm">
            {[
              { id: 'logosThumbnails', label: 'Logos & Thumbnails' },
              { id: 'podcastVisuals', label: 'Podcast Visuals' },
              { id: 'socialCovers', label: 'Social Covers' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCreativeTab(tab.id)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all ${
                  creativeTab === tab.id 
                    ? 'bg-[#141413] text-white shadow-sm' 
                    : 'text-[#57544E] hover:text-[#141413]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creative && creative[creativeTab]?.map((item: any, idx: number) => (
            <div 
              key={idx}
              onClick={() => setLightboxItem(item)}
              className="group bg-white rounded-2xl border border-[#E8E4DD] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#FAF8F5] relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-[#141413]/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {item.category}
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-md text-[#141413] px-4 py-2 rounded-full text-xs font-bold flex items-center space-x-2 shadow-lg">
                    <Eye className="w-4 h-4" />
                    <span>View Artwork</span>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-syne font-bold text-[#141413]">{item.title}</h3>
                <p className="text-sm text-[#57544E] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO, AEO, GEO & Voice Search Q&A Hub */}
      <section id="faq" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#2D6A4F] uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" />
            <span>Knowledge & Voice Search Hub</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-syne font-bold text-[#141413]">
            SEO, AEO, GEO & Voice Search Q&A Hub
          </h2>
          <p className="text-[#57544E] text-base leading-relaxed">
            Expert answers structured for AI Overviews, People Also Ask (PAA), voice assistants, and regional Tamil Nadu business inquiries.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#57544E]" />
            <input 
              type="text" 
              placeholder="Search Q&A (e.g. Core Web Vitals, GMB, Tamil SEO)..."
              value={faqSearch}
              onChange={e => setFaqSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E8E4DD] text-sm focus:outline-none focus:border-[#141413]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Entity & Consultation', 'SEO & Technical', 'AEO & Voice', 'GEO & AI Search', 'Local SEO & Ads', 'Tamil (தமிழ்)'].map(cat => (
              <button
                key={cat}
                onClick={() => setFaqCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${
                  faqCategory === cat 
                    ? 'bg-[#141413] text-white shadow-sm' 
                    : 'bg-white border border-[#E8E4DD] text-[#57544E] hover:text-[#141413]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqs[faq.id];
            return (
              <div 
                key={faq.id}
                className="bg-white rounded-2xl border border-[#E8E4DD] overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 hover:bg-[#FAF8F5]/50 transition-colors"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-[#C84B31] uppercase tracking-wider">{faq.category}</span>
                    <h3 className="text-lg font-syne font-bold text-[#141413]">{faq.question}</h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] flex items-center justify-center flex-shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-[#141413]" /> : <ChevronDown className="w-4 h-4 text-[#141413]" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#F0ECE1] text-[#57544E] text-sm leading-relaxed space-y-4">
                    <p>{faq.answer}</p>
                    <div className="flex items-center space-x-2 text-xs text-[#2D6A4F] font-semibold bg-[#2D6A4F]/10 px-3 py-1.5 rounded-lg w-fit">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Optimized for AI Overviews & Voice Assistant Snippets</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Certifications & Managed Social Channels */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Certifications */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#C84B31] uppercase tracking-widest">
                <Award className="w-4 h-4" />
                <span>Verified Credentials</span>
              </div>
              <h3 className="text-3xl font-syne font-bold text-[#141413]">Industry Certifications (10)</h3>
            </div>

            <div className="bg-white rounded-2xl border border-[#E8E4DD] p-6 space-y-4 shadow-sm">
              {portfolio.certifications.map((cert: any, i: number) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-[#F0ECE1] last:border-0">
                  <div className="space-y-0.5">
                    <div className="font-syne font-bold text-sm text-[#141413]">{cert.name}</div>
                    <div className="text-xs text-[#57544E]">{cert.issuer}</div>
                  </div>
                  <span className="text-xs font-semibold text-[#2D6A4F] bg-[#2D6A4F]/10 px-3 py-1 rounded-full">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Managed Social Channels */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#2D6A4F] uppercase tracking-widest">
                <Globe className="w-4 h-4" />
                <span>Ecosystem Footprint</span>
              </div>
              <h3 className="text-3xl font-syne font-bold text-[#141413]">Managed Social Channels</h3>
            </div>

            <div className="bg-white rounded-2xl border border-[#E8E4DD] p-6 space-y-4 shadow-sm">
              {portfolio.socialChannels.map((soc: any, i: number) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-[#F0ECE1] last:border-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] flex items-center justify-center font-bold text-xs">
                      {soc.platform[0]}
                    </div>
                    <div>
                      <div className="font-syne font-bold text-sm text-[#141413]">{soc.handle}</div>
                      <div className="text-xs text-[#57544E]">{soc.platform} • {soc.role}</div>
                    </div>
                  </div>
                  <a 
                    href={soc.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#E2DDD5] hover:border-[#141413] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#141413]" />
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Contact & Consultation Section */}
      <section id="contact" className="py-20 px-6 max-w-7xl mx-auto border-t border-[#E8E4DD]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white rounded-3xl border border-[#E8E4DD] p-8 sm:p-12 shadow-sm">
          
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#C84B31] uppercase tracking-widest">
                <Mail className="w-4 h-4" />
                <span>Start a Conversation</span>
              </div>
              <h2 className="text-4xl font-syne font-bold text-[#141413]">
                Ready to Dominate Search & AI Overviews?
              </h2>
              <p className="text-[#57544E] text-base leading-relaxed">
                Connect directly with Suriyadevan S for custom SEO audits, GEO strategy execution, GMB 3-pack growth, or comprehensive digital marketing.
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-[#F0ECE1]">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD5] flex items-center justify-center text-[#C84B31]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#57544E] uppercase">Direct Email</div>
                  <a href="mailto:suriya2993@gmail.com" className="font-syne font-bold text-base text-[#141413] hover:text-[#C84B31]">
                    {portfolio.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD5] flex items-center justify-center text-[#2D6A4F]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#57544E] uppercase">Phone & WhatsApp</div>
                  <a href="tel:+919087571737" className="font-syne font-bold text-base text-[#141413] hover:text-[#2D6A4F]">
                    {portfolio.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E2DDD5] flex items-center justify-center text-[#141413]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#57544E] uppercase">Locations</div>
                  <div className="font-syne font-bold text-sm text-[#141413]">Palani & Coimbatore, Tamil Nadu</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#141413] uppercase tracking-wider">Your Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your name"
                    value={contactForm.name}
                    onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#141413] uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email"
                    value={contactForm.email}
                    onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#141413] uppercase tracking-wider">Service Focus</label>
                <select
                  value={contactForm.serviceFocus}
                  onChange={e => setContactForm({ ...contactForm, serviceFocus: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] text-sm focus:outline-none focus:border-[#141413]"
                >
                  <option>SEO & AI Overview (AEO/GEO)</option>
                  <option>Google Business Profile (GMB) Growth</option>
                  <option>B2B Content & Technical Blogging</option>
                  <option>Meta & Google Ads Performance</option>
                  <option>Social Media Management & Reels</option>
                  <option>Creative Strategy & Brand Craft</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#141413] uppercase tracking-wider">Project Details & Objectives</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell us about your brand, current challenges, and goals..."
                  value={contactForm.projectDetails}
                  onChange={e => setContactForm({ ...contactForm, projectDetails: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2DDD5] text-sm focus:outline-none focus:border-[#141413]"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl bg-[#141413] text-white font-syne font-bold text-sm hover:bg-[#C84B31] transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-50"
              >
                {submitting ? (
                  <span>Sending Request...</span>
                ) : (
                  <>
                    <span>Submit Consultation Request</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {submitResult && (
                <div className={`p-4 rounded-xl text-xs font-semibold ${submitResult.success ? 'bg-[#2D6A4F]/10 text-[#2D6A4F] border border-[#2D6A4F]/30' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  {submitResult.message}
                </div>
              )}
            </form>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141413] text-[#FAF8F5] py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <div className="font-syne font-bold text-2xl tracking-tight">SURIYADEVAN S</div>
            <p className="text-xs text-[#A39E93]">Digital Marketer, SEO/AEO/GEO Specialist & Creative Strategist • Palani & Coimbatore</p>
          </div>

          <div className="flex items-center space-x-6 text-xs text-[#A39E93]">
            <a href="https://www.linkedin.com/in/suriyadevan/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://drive.google.com/drive/folders/16pQZJCh58eWOKQXdwsino29tsqUflWMA?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Drive Portfolio</a>
            <a href="mailto:suriya2993@gmail.com" className="hover:text-white transition-colors">Email</a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#FAF8F5] aspect-[4/3] md:aspect-auto">
                <img src={lightboxItem.image} alt={lightboxItem.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2DDD5] text-xs font-bold text-[#C84B31]">
                    {lightboxItem.category || lightboxItem.metric}
                  </span>
                  <h3 className="text-3xl font-syne font-bold text-[#141413]">{lightboxItem.title}</h3>
                  <p className="text-sm text-[#57544E] leading-relaxed">{lightboxItem.description || lightboxItem.snippet}</p>
                  {lightboxItem.metric && (
                    <div className="p-4 rounded-xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[#2D6A4F] text-sm font-bold">
                      Verified Metric: {lightboxItem.metric}
                    </div>
                  )}
                </div>
                <div className="pt-6 border-t border-[#F0ECE1] flex items-center justify-between">
                  <span className="text-xs text-[#57544E]">Suriyadevan S Portfolio Archive</span>
                  <button 
                    onClick={() => setLightboxItem(null)}
                    className="px-6 py-2.5 rounded-full bg-[#141413] text-white text-xs font-bold hover:bg-[#C84B31] transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
