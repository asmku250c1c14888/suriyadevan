import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // Data store for contact form submissions
  const contactsFile = path.resolve(process.cwd(), 'data_contacts.json');

  const getContacts = () => {
    try {
      if (fs.existsSync(contactsFile)) {
        return JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
      }
    } catch (e) {
      console.error("Error reading contacts", e);
    }
    return [];
  };

  const saveContact = (contact: any) => {
    const contacts = getContacts();
    const newContact = {
      id: Date.now().toString(),
      ...contact,
      createdAt: new Date().toISOString()
    };
    contacts.unshift(newContact);
    try {
      fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));
    } catch (e) {
      console.error("Error saving contact", e);
    }
    return newContact;
  };

  // Portfolio general data
  const portfolioData = {
    name: "SURIYADEVAN S",
    title: "Suriya Devan",
    location: "Palani & Coimbatore, Tamil Nadu, India (Available Worldwide Remote)",
    headline: "Search Intelligence, AI Visibility & Brand Craft.",
    subheadline: "Full-stack Digital Marketer & Creative Strategist specializing in SEO, AEO, GEO, Google AI Overview optimization, Google Business Profile (GMB) growth, Meta/Google Ads, social media management, and visual storytelling.",
    linkedinUrl: "https://www.linkedin.com/in/suriyadevan/",
    driveUrl: "https://drive.google.com/drive/folders/16pQZJCh58eWOKQXdwsino29tsqUflWMA?usp=sharing",
    email: "suriya2993@gmail.com",
    phone: "+91 9087571737",
    stats: [
      { label: "Live Client Brands", value: "6+" },
      { label: "Strategy Case Decks", value: "25+" },
      { label: "Published Articles", value: "8+" },
      { label: "Industry Certifications", value: "10" }
    ],
    proofs: [
      {
        id: "proof-1",
        title: "Google AI Overview Citations",
        category: "AEO / AI Overview",
        description: "Achieved top-tier brand placement inside Google Search Generative Experience (SGE) / AI Overviews for high-intent B2B industrial queries.",
        metric: "1st Position AI Citation",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        date: "Q4 2025"
      },
      {
        id: "proof-2",
        title: "Zero-Click AI Snapshot Visibility",
        category: "AEO / GEO",
        description: "Optimized structured data and entity relationships capturing direct answer boxes and zero-click answer snippets on Google Search.",
        metric: "84% Zero-Click Share",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
        date: "Q1 2026"
      },
      {
        id: "proof-3",
        title: "ChatGPT Search Recommendation",
        category: "GEO - ChatGPT",
        description: "Engineered entity authority and contextual corpus footprint ensuring brand recommendation when users query AI assistants for regional design & engineering.",
        metric: "Featured in AI Prompt Results",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
        date: "Q1 2026"
      },
      {
        id: "proof-4",
        title: "Google Gemini Answer Visibility",
        category: "GEO - Gemini",
        description: "Successfully trained semantic indexation for multi-modal brand discovery inside Google Gemini and knowledge graph assistant queries.",
        metric: "Top 3 Knowledge Graph",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
        date: "Ongoing"
      },
      {
        id: "proof-5",
        title: "Google Business Profile (GMB) Growth",
        category: "Local SEO / GMB",
        description: "Scaled local discovery pack rankings, driving 3.2x more map views and direct WhatsApp inquiries for regional retail and travel clients.",
        metric: "+320% Local Map Reach",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
        date: "2025 - 2026"
      },
      {
        id: "proof-6",
        title: "Organic Search & SERP Dominance",
        category: "Technical & On-Page SEO",
        description: "Executed rigorous technical audits, Core Web Vitals optimization, and pillar-cluster content hubs for sustained first-page rankings.",
        metric: "45K+ Monthly Organic Visits",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800",
        date: "2025 - 2026"
      }
    ],
    clients: [
      {
        name: "Indtrax Industries",
        location: "Coimbatore",
        industry: "Transformer & Electrical Steel Manufacturing",
        scope: "Technical SEO, B2B Content & Blogs, Instagram & Facebook",
        description: "Leading manufacturer of CRGO electrical steel cores and transformer laminations. Scaled organic B2B leads and industrial authority through rigorous technical blogs and precision GEO.",
        metrics: "Ranked #1 for Toroidal Transformer Guides",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600",
        socials: { instagram: "@indtrax_industries", facebook: "Indtrax" },
        website: "https://indtrax.com"
      },
      {
        name: "INSD Coimbatore",
        location: "Coimbatore",
        industry: "Design & Fashion Education",
        scope: "SEO & GEO, Editorial Blogs, Brand Positioning",
        description: "Premier international school of design in Coimbatore. Crafted thought-leadership content on quiet luxury, AI generative design, and sustainable couture.",
        metrics: "3.5x Organic Student Inquiries",
        image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=600",
        socials: { instagram: "@insd_coimbatore", facebook: "INSD Coimbatore" },
        website: "https://insd.edu.in"
      },
      {
        name: "Triaz Travel & Tours",
        location: "Coimbatore",
        industry: "International Travel Agency",
        scope: "Local SEO & GMB, AI Overview, Instagram & Facebook",
        description: "Curated luxury holiday packages and corporate travel management. Optimized GMB 3-pack presence and high-engagement social reels.",
        metrics: "+280% Map Direction Requests",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=600",
        socials: { instagram: "@triaz_travel_and_tours", facebook: "Triaz Travel & Tours" },
        website: "https://triaztravel.com"
      },
      {
        name: "Dream Sketch Interiors",
        location: "Tamil Nadu",
        industry: "Interior & Spatial Design",
        scope: "SEO / AEO / GEO, Local Discovery, Content Strategy",
        description: "High-end residential and commercial interior designers. Built hyper-local authority for modern spatial design and minimalist architectural aesthetics.",
        metrics: "Top 3 Local Organic Ranking across TN",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600",
        socials: { instagram: "@dreamsketch_interiors", facebook: "Dream Sketch Interiors" },
        website: "https://dreamsketchinteriors.com"
      },
      {
        name: "Best Precision Tools",
        location: "Coimbatore",
        industry: "Industrial Precision Engineering",
        scope: "B2B SEO, GMB Optimization, GEO",
        description: "Manufacturers of high-tolerance CNC tooling and machining accessories. Established global buyer reach through technical specifications and structured indexing.",
        metrics: "International Inquiries from 12 Countries",
        image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=600",
        socials: { instagram: "@bestprecisiontools", facebook: "Best Precision Tools" },
        website: "https://bestprecisiontools.com"
      },
      {
        name: "Ilan Home Store",
        location: "Palani",
        industry: "Home Appliances & Retail",
        scope: "GMB & Local SEO, Video Reels, Meta Ads & Social",
        description: "Trusted destination for branded home appliances and kitchen essentials in Palani. Boosted festive footfall through hyper-targeted Meta ad campaigns and reels.",
        metrics: "4x Festive Footfall Conversion",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600",
        socials: { instagram: "@ilanhomestore", facebook: "இளன் ஹோம் ஸ்டோர்" },
        website: "https://ilanhomestore.com"
      }
    ],
    certifications: [
      { name: "Google Digital Marketing & E-commerce", issuer: "Google / Coursera", year: "2025" },
      { name: "Meta Certified Digital Marketing Associate", issuer: "Meta Blueprint", year: "2025" },
      { name: "Semrush SEO Toolkit & Technical Auditing", issuer: "Semrush Academy", year: "2025" },
      { name: "HubSpot Inbound Marketing & Content Strategy", issuer: "HubSpot Academy", year: "2024" },
      { name: "IBM Artificial Intelligence Fundamentals", issuer: "IBM", year: "2025" },
      { name: "Adobe Creative Content Creator", issuer: "Adobe", year: "2024" },
      { name: "Simplilearn Digital Marketing & Business Analytics", issuer: "Simplilearn", year: "2024" },
      { name: "Advanced Email Marketing & Automation", issuer: "HubSpot", year: "2024" },
      { name: "Professional Graphic Design & UI Craft", issuer: "Coursera", year: "2024" },
      { name: "Shopify E-commerce Expert & Video Editing", issuer: "Shopify", year: "2025" }
    ],
    socialChannels: [
      { platform: "Instagram", handle: "@indtrax_industries", role: "Client Brand", link: "https://instagram.com" },
      { platform: "Instagram", handle: "@triaz_travel_and_tours", role: "Client Brand", link: "https://instagram.com" },
      { platform: "Instagram", handle: "@ilanhomestore", role: "Client Brand", link: "https://instagram.com" },
      { platform: "Instagram", handle: "@fivefingersexports", role: "Client Brand", link: "https://instagram.com" },
      { platform: "Facebook", handle: "Indtrax Industries", role: "Client Brand", link: "https://facebook.com" },
      { platform: "Facebook", handle: "Triaz Travel & Tours", role: "Client Brand", link: "https://facebook.com" },
      { platform: "Facebook", handle: "இளன் ஹோம் ஸ்டோர்", role: "Client Brand", link: "https://facebook.com" },
      { platform: "LinkedIn", handle: "Five Fingers Exports India Pvt. Ltd", role: "Managed Entity", link: "https://linkedin.com" },
      { platform: "LinkedIn", handle: "Suriyadevan S (Personal)", role: "Thought Leader", link: "https://www.linkedin.com/in/suriyadevan/" }
    ]
  };

  // Published Blogs Data
  const blogsData = [
    {
      id: "blog-1",
      client: "Indtrax",
      title: "Common Issues with Electrical Steel Cores and Easy Fixes",
      url: "https://indtrax.com/common-issues-with-electrical-steel-cores-and-easy-fixes-2/",
      snippet: "An in-depth engineering breakdown of core loss, interlaminar insulation breakdown, and practical remediation methods for CRGO laminations.",
      date: "Nov 2025",
      readTime: "6 min read"
    },
    {
      id: "blog-2",
      client: "Indtrax",
      title: "Electrical Steel Core Troubleshooting & Optimization Guide",
      url: "https://indtrax.com/common-issues-with-electrical-steel-cores-and-easy-fixes/",
      snippet: "Comprehensive guide for transformer manufacturers to diagnose magnetic flux leakage and enhance operational efficiency.",
      date: "Oct 2025",
      readTime: "8 min read"
    },
    {
      id: "blog-3",
      client: "Indtrax",
      title: "Transformer Integration in Electric Vehicles: What You Need to Know",
      url: "https://indtrax.com/common-issues-with-electrical-steel-cores-and-easy-fixes-2/",
      snippet: "Exploring how high-frequency toroidal and laminated transformers drive EV powertrain efficiency and thermal management.",
      date: "Dec 2025",
      readTime: "7 min read"
    },
    {
      id: "blog-4",
      client: "Indtrax",
      title: "How to Wind a Toroidal Transformer: Practical Guide",
      url: "https://indtrax.com/common-issues-with-electrical-steel-cores-and-easy-fixes-2/",
      snippet: "Step-by-step technical tutorial covering wire gauge selection, core insulation, and uniform winding techniques for low magnetic interference.",
      date: "Jan 2026",
      readTime: "10 min read"
    },
    {
      id: "blog-5",
      client: "INSD",
      title: "Future of Interior & Spatial Design",
      url: "https://insd.edu.in/blog/future-of-interior-spatial-design",
      snippet: "Analyzing biophilic integration, adaptive spatial partitioning, and immersive digital rendering in modern interior architecture.",
      date: "Nov 2025",
      readTime: "5 min read"
    },
    {
      id: "blog-6",
      client: "INSD",
      title: "Quiet Luxury Branding Strategies for the New Era",
      url: "https://insd.edu.in/blog/quiet-luxury-branding-strategies-for-the-new-era",
      snippet: "How understated elegance, minimalist typography, and sensory storytelling dominate high-end fashion and interior brand positioning.",
      date: "Dec 2025",
      readTime: "6 min read"
    },
    {
      id: "blog-7",
      client: "INSD",
      title: "Typography and AI Generative Design in Branding",
      url: "https://insd.edu.in/blog/typography-and-ai-generative-design-in-branding",
      snippet: "The intersection of algorithmic typography generation and human art direction in cutting-edge brand identity creation.",
      date: "Jan 2026",
      readTime: "7 min read"
    },
    {
      id: "blog-8",
      client: "INSD",
      title: "Sustainable Couture: The Future of Fashion in 2026",
      url: "https://insd.edu.in/blog/sustainable-couture-the-future-of-fashion-in-2026",
      snippet: "Examining zero-waste pattern making, bio-fabricated textiles, and circular fashion ecosystems reshaping global couture.",
      date: "Feb 2026",
      readTime: "6 min read"
    }
  ];

  // Strategy Decks & Audits Data
  const projectsData = [
    {
      id: "proj-1",
      title: "Google Ads Campaign for Tata Motors' EV",
      category: "Performance Ads",
      client: "Tata Motors (Case Study Deck)",
      description: "Performance marketing architecture designed to capture high-intent electric vehicle search queries, driving test drive bookings and showroom walk-ins with optimized CPA.",
      impact: "34% Lower CPA & 4.2x ROAS",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
      tags: ["Google Ads", "EV Marketing", "Conversion Rate Optimization"]
    },
    {
      id: "proj-2",
      title: "Google Ads Strategy for SpeedDrive Motors",
      category: "Performance Ads",
      client: "SpeedDrive Motors",
      description: "Multi-tier search and display campaign restructure focusing on high-margin automotive accessories and dealer network lead generation across South India.",
      impact: "+210% Qualified Lead Volume",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
      tags: ["PPC", "Lead Gen", "Geo-Targeting"]
    },
    {
      id: "proj-3",
      title: "Campaign Strategies for Jio Fiber",
      category: "Growth & Ecommerce",
      client: "Jio Fiber",
      description: "Regional digital acquisition strategy targeting fiber broadband expansion in Tier-2 and Tier-3 urban clusters through vernacular video ads and performance funnels.",
      impact: "50,000+ New Connections in Quarter",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800",
      tags: ["Telecom Growth", "Vernacular Ads", "Scale Acquisition"]
    },
    {
      id: "proj-4",
      title: "Digital Marketing Strategy for FirstCry",
      category: "Growth & Ecommerce",
      client: "FirstCry",
      description: "Omnichannel lifecycle retention and performance retargeting strategy leveraging personalized parent segmentation and seasonal festival campaigns.",
      impact: "28% Increase in LTV",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
      tags: ["E-commerce", "Lifecycle Marketing", "Retention"]
    },
    {
      id: "proj-5",
      title: "Website Redesign for Amul",
      category: "Web & UX",
      client: "Amul (Concept Audit)",
      description: "UI/UX overhaul focused on heritage storytelling, lightning-fast Core Web Vitals, and frictionless product catalog exploration for global cooperative consumers.",
      impact: "99/100 Mobile Performance Score",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
      tags: ["UI/UX Redesign", "Core Web Vitals", "Brand Heritage"]
    },
    {
      id: "proj-6",
      title: "Swiggy Growth & Positioning Study",
      category: "Growth & Ecommerce",
      client: "Swiggy (Strategy Audit)",
      description: "Comprehensive competitive positioning study exploring quick-commerce (Instamart) user retention mechanics and localized push notification triggers.",
      impact: "Actionable Retention Roadmap",
      image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=800",
      tags: ["Quick-Commerce", "Product Growth", "UX Audit"]
    },
    {
      id: "proj-7",
      title: "Nike Brand & Digital Ecosystem Analysis",
      category: "Brand Strategy",
      client: "Nike (Ecosystem Study)",
      description: "Deep-dive audit of Nike's SNKRS app gamification, community engagement loops, and editorial content marketing synergy.",
      impact: "Comprehensive Brand Playbook",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
      tags: ["Brand Ecosystem", "Community Strategy", "App Engagement"]
    },
    {
      id: "proj-8",
      title: "Digital Brand Project for Bata",
      category: "Brand Strategy",
      client: "Bata",
      description: "Modern retail repositioning strategy blending traditional footwear trust with contemporary Gen-Z digital aesthetic across Instagram and experiential web lookbooks.",
      impact: "+45% Younger Demographic Engagement",
      image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800",
      tags: ["Retail Repositioning", "Gen-Z Marketing", "Visual Identity"]
    },
    {
      id: "proj-9",
      title: "Influencer & Podcast Marketing Strategy for EcoGrove",
      category: "Social & Influencer",
      client: "EcoGrove",
      description: "Curated micro-influencer partnership framework and sustainable living podcast sponsorship campaign to drive organic brand affinity.",
      impact: "3.8M Impressions & High Organic Trust",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800",
      tags: ["Podcast Marketing", "Influencer Strategy", "Sustainability"]
    },
    {
      id: "proj-10",
      title: "Influencer Selection & Vetting Framework (Tamil Nadu)",
      category: "Social & Influencer",
      client: "Regional Brands Portfolio",
      description: "Data-driven framework for evaluating regional Tamil creators based on audience authenticity, engagement quality, and cultural resonance.",
      impact: "Eliminated Fake Engagement Losses",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
      tags: ["Creator Economy", "Vetting Protocol", "Tamil Nadu Focus"]
    },
    {
      id: "proj-11",
      title: "Instagram Marketing Campaign for Brew & Bliss Café",
      category: "Social & Influencer",
      client: "Brew & Bliss Café",
      description: "Aesthetic reel production, user-generated content prompts, and local geo-tagged promotional campaigns that turned a specialty cafe into an Instagram hotspot.",
      impact: "2.4x Weekend Footfall Increase",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
      tags: ["Instagram Reels", "Local Hospitality", "Visual Storytelling"]
    },
    {
      id: "proj-12",
      title: "Digital Marketing Plan for FuelMatrix.in",
      category: "Growth & Ecommerce",
      client: "FuelMatrix.in",
      description: "End-to-end B2B fuel logistics and fleet management digital roadmap incorporating programmatic SEO, whitepapers, and LinkedIn executive branding.",
      impact: "6 Enterprise Contracts Secured",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800",
      tags: ["B2B SaaS", "Programmatic SEO", "Fleet Tech"]
    }
  ];

  // Creative Studio Gallery Data
  const creativeGallery = {
    logosThumbnails: [
      {
        title: "EcoGrove Brand Mark & Identity",
        category: "Logos & Brand Marks",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
        description: "Minimalist sustainable identity featuring organic leaf geometry and warm earth tones."
      },
      {
        title: "Earth Power Industrial Emblem",
        category: "Logos & Brand Marks",
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
        description: "Robust geometric emblem crafted for renewable energy and heavy engineering."
      },
      {
        title: "Pixe Digital Studio Logo",
        category: "Logos & Brand Marks",
        image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800",
        description: "Sleek typography and pixel-precise ligature for creative tech."
      },
      {
        title: "Advanced Digital Marketing Masterclass Thumbnail",
        category: "YouTube Thumbnails",
        image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
        description: "High-CTR editorial thumbnail design emphasizing clarity and professional depth."
      },
      {
        title: "SEO & AI Overview Strategy Masterclass",
        category: "YouTube Thumbnails",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=800",
        description: "Contrasting typographic hierarchy designed for maximum click-through on technical tutorials."
      },
      {
        title: "Future of E-Commerce Growth Cover",
        category: "Brand Marks",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
        description: "Sophisticated brand touchpoint combining editorial imagery and clean iconography."
      }
    ],
    podcastVisuals: [
      {
        title: "The Search Intelligence Podcast - Episode 12",
        category: "Podcast Visuals",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800",
        description: "Episodic cover art optimized for Spotify and Apple Podcasts with clean typography."
      },
      {
        title: "Digital Strategy & GEO Masterclass Audio Art",
        category: "Podcast Visuals",
        image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=800",
        description: "Warm editorial aesthetic for audio interviews with industry marketing leaders."
      },
      {
        title: "Tamil Nadu Business Growth Audio Series",
        category: "Podcast Visuals",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
        description: "Engaging cover graphic tailored for regional business discussions and case breakdowns."
      }
    ],
    socialCovers: [
      {
        title: "LinkedIn Executive Brand Header - B2B Growth",
        category: "Social Covers",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
        description: "Professional banner design highlighting search intelligence and digital authority."
      },
      {
        title: "Facebook & Instagram Carousel Cover Set",
        category: "Social Covers",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
        description: "Cohesive multi-slide carousel templates reflecting warm editorial color palette."
      },
      {
        title: "Twitter / X Professional Banner",
        category: "Social Covers",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
        description: "Clean typographic header for tech and marketing insights."
      }
    ]
  };

  // SEO, AEO, GEO & Voice Search Q&A Hub Data
  const faqsData = [
    {
      id: "faq-1",
      category: "Entity & Consultation",
      question: "Who is Suriyadevan S and what are his core specializations?",
      answer: "Suriyadevan S (Suriya Devan) is a full-scale Digital Marketer, SEO/AEO/GEO Specialist, and Creative Strategist based in Palani & Coimbatore, Tamil Nadu, India. He specializes in advanced search engine optimization, AI Overview / Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), Google Business Profile (GMB) growth, B2B marketing, and high-converting visual storytelling."
    },
    {
      id: "faq-2",
      category: "SEO & Technical",
      question: "What is your white-hat SEO and technical optimization methodology?",
      answer: "Our methodology is rooted in rigorous technical health, semantic HTML architecture, entity-first content hubs, and stringent Core Web Vitals compliance. We ensure zero render-blocking scripts, fast server response times, and bulletproof internal linking structures that search engines crawl and index effortlessly."
    },
    {
      id: "faq-3",
      category: "SEO & Technical",
      question: "How do you optimize for Core Web Vitals (LCP, INP, CLS)?",
      answer: "We guarantee exceptional performance metrics: Largest Contentful Paint (LCP) <= 2.5s through optimized hero asset delivery and server-side rendering; Interaction to Next Paint (INP) <= 200ms by minimizing main-thread JavaScript execution; and Cumulative Layout Shift (CLS) <= 0.1 by reserving precise aspect-ratio bounding boxes for all dynamic media."
    },
    {
      id: "faq-4",
      category: "AEO & Voice",
      question: "What is Answer Engine Optimization (AEO) and how do you structure PAA answers?",
      answer: "AEO focuses on securing direct answer boxes, voice assistant snippets, and Google's People Also Ask (PAA) carousels. We format concise 40-60 word authoritative definitions immediately following H2/H3 queries, reinforced by clean FAQ schema markup and tabular data."
    },
    {
      id: "faq-5",
      category: "GEO & AI Search",
      question: "What is Generative Engine Optimization (GEO) and why is an llms.txt file important?",
      answer: "GEO is the discipline of optimizing brand visibility within AI-generated search experiences like ChatGPT Search, Google Gemini, and Perplexity. By implementing an llms.txt file, structured knowledge graphs, and authoritative entity citations, we ensure AI models accurately reference your brand when users request expert recommendations."
    },
    {
      id: "faq-6",
      category: "AEO & Voice",
      question: "How do you optimize websites for Voice Search and SpeakableSpecification?",
      answer: "We integrate natural conversational long-tail queries (e.g., 'Best electrical steel manufacturer in Coimbatore') and apply Schema.org SpeakableSpecification markup so smart speakers and mobile assistants can cleanly read key summaries aloud."
    },
    {
      id: "faq-7",
      category: "Local SEO & Ads",
      question: "How do you drive Local SEO and Google Business Profile (GMB) 3-Pack dominance?",
      answer: "We enforce rigorous NAP (Name, Address, Phone) consistency across regional directories, optimize geo-tagged high-resolution imagery, orchestrate steady review acquisition workflows, and publish location-specific service updates to secure top positions in the coveted Local 3-Pack."
    },
    {
      id: "faq-8",
      category: "Local SEO & Ads",
      question: "What is your approach to balancing Meta Ads and Google Ads for ROI?",
      answer: "We deploy a dual-funnel ecosystem: Google Ads capture high-intent bottom-of-funnel search demand for immediate conversion, while Meta Ads (Instagram/Facebook) build top-of-funnel brand desire and retarget website visitors through stunning visual carousels and reels."
    },
    {
      id: "faq-9",
      category: "Tamil (தமிழ்)",
      question: "நீங்கள் வழங்கும் டிஜிட்டல் மார்க்கெட்டிங் சேவைகள் என்ன? (What digital marketing services do you offer in Tamil)",
      answer: "நாங்கள் SEO (தேடுபொறி உகப்பாக்கம்), AEO & GEO (செயற்கை நுண்ணறிவு தேடல் உகப்பாக்கம்), Google Business Profile வளர்ச்சி, B2B வலைப்பக்க உருவாக்கம், மற்றும் சமூக ஊடக மார்க்கெட்டிங் (Instagram & Facebook Ads) ஆகியவற்றை கோயம்புத்தூர் மற்றும் பழனி பகுதியில் வழங்குகிறோம்."
    },
    {
      id: "faq-10",
      category: "Tamil (தமிழ்)",
      question: "உள்ளூர் வணிகங்களுக்கு GMB மற்றும் Local SEO எதற்காக முக்கியம்? (Why are GMB and Local SEO crucial for local businesses)",
      answer: "உள்ளூர் வாடிக்கையாளர்கள் Google-ல் 'Best store near me' அல்லது அருகிலுள்ள சேவைகளை தேடும்போது உங்கள் வணிகம் முதலிடத்தில் (Local 3-Pack) வர GMB உகப்பாக்கம் மிகவும் அவசியமானது. இது நேரடி கால் நடைகளையும் (Footfall), வாட்ஸ்அப் விசாரணைகளையும் பலமடங்கு பெருக்குகிறது."
    }
  ];

  // API Endpoints
  app.get('/api/portfolio', (req: Request, res: Response) => {
    res.json(portfolioData);
  });

  app.get('/api/projects', (req: Request, res: Response) => {
    res.json(projectsData);
  });

  app.get('/api/blogs', (req: Request, res: Response) => {
    res.json(blogsData);
  });

  app.get('/api/creative', (req: Request, res: Response) => {
    res.json(creativeGallery);
  });

  app.get('/api/faqs', (req: Request, res: Response) => {
    res.json(faqsData);
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const { name, email, serviceFocus, projectDetails } = req.body;
    
    if (!name || !email || !projectDetails) {
      return res.status(400).json({ error: 'Please provide name, email, and project details.' });
    }

    const saved = saveContact({ name, email, serviceFocus: serviceFocus || 'General Inquiry', projectDetails });
    res.status(201).json({ success: true, message: 'Consultation request received successfully!', data: saved });
  });

  app.get('/api/contacts', (req: Request, res: Response) => {
    res.json(getContacts());
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
