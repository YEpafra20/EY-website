import { useEffect, useMemo, useRef, useState } from 'react'
import DotWave from './DotWave'
import './App.css'

const baseUrl = import.meta.env.BASE_URL
const profileUrl = 'https://www.linkedin.com/in/epafra-yeddula/'
const currentYear = new Date().getFullYear()

const copy = {
  en: {
    home: 'Home',
    about: 'About',
    gallery: 'Gallery',
    freeCourses: 'Free Courses',
    pages: 'Pages',
    contact: 'Contact',
    search: 'Search',
    language: 'Language',
    country: 'Country or region',
    searchPlaceholder: 'Search the portfolio and learning links',
    close: 'Close',
    heroTitle: 'B.Tech Graduate | Aspiring Software Engineer',
    heroSubtitle: 'Turning Knowledge into Innovation',
    heroDescription:
      'A recent Bachelor of Technology graduate in Electronics & Communication Engineering, passionate about software development, cloud computing, and emerging technologies. I enjoy transforming ideas into practical solutions, continuously learning, and building meaningful digital experiences.',
    explore: 'Explore My Journey',
    viewWork: 'Explore My Journey',
    getInTouch: 'Get in touch',
    credentials: 'Certifications & focus',
    credentialsDescription:
      'A growing foundation across cloud, integration, data, and AI.',
    microsoft: 'Microsoft certified',
    aws: 'AWS certified',
    focus: 'Current focus',
    resourcesTitle: 'Learn something new',
    resourcesIntro:
      'A few useful starting points for anyone exploring cloud, data, integration, and technology.',
    browseResources: 'Browse learning resources',
    aboutTitle: 'A little about me',
    aboutMenuTitle: 'About Yeddula Epafra',
    aboutMenuLink: 'View full profile',
    aboutMenuBioLabel: 'About me',
    aboutMenuEducationLabel: 'Education',
    aboutMenuEducation: 'B.Tech in Electronics & Communication Engineering',
    aboutMenuLearningLabel: 'Current learning',
    aboutMenuConnectLabel: 'Connect',
    aboutMenuConnect: 'Open to connect on LinkedIn.',
    aboutIntro:
      'I’m Yeddula Epafra, a B.Tech graduate in Electronics & Communication Engineering with a growing interest in software engineering and connected technologies.',
    aboutMore:
      'My current learning path includes SAP BTP integration, Microsoft Fabric, and AI. I value practical learning, clear problem-solving, and sharing resources that can help others move forward.',
    profileLink: 'View my LinkedIn profile',
    strengthsTitle: 'Areas I’m exploring',
    strengthsIntro:
      'The topics below reflect my current interests and learning journey.',
    processTitle: 'How I approach learning',
    processIntro:
      'A simple, practical loop: learn the fundamentals, make something useful, and share what worked.',
    processSteps: ['Learn', 'Build', 'Share'],
    contactTitle: 'Let’s connect',
    contactIntro:
      'Interested in technology, learning resources, or a collaboration? Connect with me on LinkedIn. I’ll add direct email and phone details here later.',
    linkedin: 'Connect on LinkedIn',
    detailsSoon: 'Email, phone, and location details will be added later.',
    footer: 'Designed and built by Yeddula Epafra.',
    pageNotFound: 'This page could not be found.',
    goHome: 'Go to Home',
    noResults: 'No matching pages or resources found.',
    sectionAbout: 'About',
    sectionResources: 'Learning resources',
    sectionContact: 'Contact',
  },
  hi: {
    home: 'होम',
    about: 'परिचय',
    gallery: 'गैलरी',
    freeCourses: 'मुफ़्त कोर्स',
    pages: 'पेज',
    contact: 'संपर्क',
    search: 'खोजें',
    language: 'भाषा',
    country: 'देश या क्षेत्र',
    searchPlaceholder: 'पोर्टफोलियो और सीखने के लिंक खोजें',
    close: 'बंद करें',
    heroTitle: 'बी.टेक स्नातक | उभरते सॉफ्टवेयर इंजीनियर',
    heroSubtitle: 'ज्ञान को नवाचार में बदलना',
    heroDescription:
      'इलेक्ट्रॉनिक्स और कम्युनिकेशन इंजीनियरिंग स्नातक, सॉफ्टवेयर इंजीनियरिंग, SAP BTP इंटीग्रेशन, Microsoft Fabric और AI सीख रहा हूँ। मुझे बनाकर सीखना और उपयोगी संसाधन साझा करना पसंद है।',
    explore: 'मेरी यात्रा देखें',
    viewWork: 'काम देखें',
    getInTouch: 'संपर्क करें',
    credentials: 'प्रमाणपत्र और रुचियाँ',
    credentialsDescription: 'क्लाउड, इंटीग्रेशन, डेटा और AI में सीखने की यात्रा।',
    microsoft: 'Microsoft प्रमाणित',
    aws: 'AWS प्रमाणित',
    focus: 'वर्तमान रुचि',
    resourcesTitle: 'कुछ नया सीखें',
    resourcesIntro:
      'क्लाउड, डेटा, इंटीग्रेशन और तकनीक सीखने के लिए कुछ उपयोगी शुरुआती लिंक।',
    browseResources: 'सीखने के संसाधन देखें',
    aboutTitle: 'मेरे बारे में',
    aboutMenuTitle: 'येद्दुला एपाफ्रा के बारे में',
    aboutMenuLink: 'पूरी प्रोफ़ाइल देखें',
    aboutMenuBioLabel: 'परिचय',
    aboutMenuEducationLabel: 'शिक्षा',
    aboutMenuEducation: 'इलेक्ट्रॉनिक्स एवं कम्युनिकेशन इंजीनियरिंग में बी.टेक',
    aboutMenuLearningLabel: 'वर्तमान सीख',
    aboutMenuConnectLabel: 'संपर्क',
    aboutMenuConnect: 'LinkedIn पर जुड़ें।',
    aboutIntro:
      'मैं येद्दुला एपाफ्रा हूँ, इलेक्ट्रॉनिक्स और कम्युनिकेशन इंजीनियरिंग में बी.टेक स्नातक और सॉफ्टवेयर इंजीनियरिंग में रुचि रखता हूँ।',
    aboutMore:
      'मेरी वर्तमान सीखने की दिशा SAP BTP इंटीग्रेशन, Microsoft Fabric और AI है। मुझे व्यावहारिक सीखना, स्पष्ट समस्या-समाधान और उपयोगी संसाधन साझा करना पसंद है।',
    profileLink: 'LinkedIn प्रोफ़ाइल देखें',
    strengthsTitle: 'जिन क्षेत्रों को सीख रहा हूँ',
    strengthsIntro: 'ये विषय मेरी वर्तमान रुचियों और सीखने की यात्रा को दर्शाते हैं।',
    processTitle: 'सीखने का मेरा तरीका',
    processIntro: 'सीखें, उपयोगी चीज़ बनाएँ, और अपने अनुभव साझा करें।',
    processSteps: ['सीखें', 'बनाएँ', 'साझा करें'],
    contactTitle: 'जुड़ें',
    contactIntro:
      'तकनीक, सीखने के संसाधनों या सहयोग में रुचि है? LinkedIn पर जुड़ें। ईमेल और फोन की जानकारी बाद में यहाँ जोड़ूँगा।',
    linkedin: 'LinkedIn पर जुड़ें',
    detailsSoon: 'ईमेल, फोन और स्थान की जानकारी बाद में जोड़ी जाएगी।',
    footer: 'येद्दुला एपाफ्रा द्वारा डिज़ाइन और निर्मित।',
    pageNotFound: 'यह पेज नहीं मिला।',
    goHome: 'होम पर जाएँ',
    noResults: 'कोई मिलते-जुलते पेज या संसाधन नहीं मिले।',
    sectionAbout: 'परिचय',
    sectionResources: 'सीखने के संसाधन',
    sectionContact: 'संपर्क',
  },
  te: {
    home: 'హోమ్',
    about: 'నా గురించి',
    gallery: 'గ్యాలరీ',
    freeCourses: 'ఉచిత కోర్సులు',
    pages: 'పేజీలు',
    contact: 'సంప్రదించండి',
    search: 'వెతకండి',
    language: 'భాష',
    country: 'దేశం లేదా ప్రాంతం',
    searchPlaceholder: 'పోర్ట్‌ఫోలియో మరియు అభ్యాస లింక్‌లను వెతకండి',
    close: 'మూసివేయండి',
    heroTitle: 'బీ.టెక్ గ్రాడ్యుయేట్ | సాఫ్ట్‌వేర్ ఇంజనీర్‌గా ఎదుగుతున్నాను',
    heroSubtitle: 'జ్ఞానాన్ని ఆవిష్కరణగా మారుస్తూ',
    heroDescription:
      'ఎలక్ట్రానిక్స్ & కమ్యూనికేషన్ ఇంజనీరింగ్ గ్రాడ్యుయేట్‌గా, సాఫ్ట్‌వేర్ ఇంజనీరింగ్, SAP BTP ఇంటిగ్రేషన్, Microsoft Fabric మరియు AI నేర్చుకుంటున్నాను. నిర్మిస్తూ నేర్చుకోవడం, ఉపయోగకరమైన వనరులను పంచుకోవడం నాకు ఇష్టం.',
    explore: 'నా ప్రయాణాన్ని చూడండి',
    viewWork: 'పనిని చూడండి',
    getInTouch: 'సంప్రదించండి',
    credentials: 'ధృవపత్రాలు & ఆసక్తులు',
    credentialsDescription: 'క్లౌడ్, ఇంటిగ్రేషన్, డేటా మరియు AIలో అభ్యాస ప్రయాణం.',
    microsoft: 'Microsoft సర్టిఫైడ్',
    aws: 'AWS సర్టిఫైడ్',
    focus: 'ప్రస్తుత ఆసక్తి',
    resourcesTitle: 'కొత్తది నేర్చుకోండి',
    resourcesIntro:
      'క్లౌడ్, డేటా, ఇంటిగ్రేషన్ మరియు టెక్నాలజీని అన్వేషించడానికి ఉపయోగకరమైన ప్రారంభ లింకులు.',
    browseResources: 'అభ్యాస వనరులను చూడండి',
    aboutTitle: 'నా గురించి',
    aboutMenuTitle: 'యెద్దుల ఎపాఫ్రా గురించి',
    aboutMenuLink: 'పూర్తి ప్రొఫైల్ చూడండి',
    aboutMenuBioLabel: 'నా గురించి',
    aboutMenuEducationLabel: 'విద్య',
    aboutMenuEducation: 'ఎలక్ట్రానిక్స్ & కమ్యూనికేషన్ ఇంజనీరింగ్‌లో బీ.టెక్',
    aboutMenuLearningLabel: 'ప్రస్తుత అభ్యాసం',
    aboutMenuConnectLabel: 'సంప్రదించండి',
    aboutMenuConnect: 'LinkedInలో కనెక్ట్ అవ్వండి.',
    aboutIntro:
      'నేను యెద్దుల ఎపాఫ్రా, ఎలక్ట్రానిక్స్ & కమ్యూనికేషన్ ఇంజనీరింగ్‌లో బీ.టెక్ గ్రాడ్యుయేట్‌ను. సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌పై ఆసక్తి కలిగి ఉన్నాను.',
    aboutMore:
      'నా ప్రస్తుత అభ్యాసంలో SAP BTP ఇంటిగ్రేషన్, Microsoft Fabric మరియు AI ఉన్నాయి. ఆచరణాత్మకంగా నేర్చుకోవడం, సమస్యలను పరిష్కరించడం, ఉపయోగకరమైన వనరులను పంచుకోవడం నాకు ఇష్టం.',
    profileLink: 'నా LinkedIn ప్రొఫైల్ చూడండి',
    strengthsTitle: 'నేను అన్వేషిస్తున్న రంగాలు',
    strengthsIntro: 'ఈ అంశాలు నా ప్రస్తుత ఆసక్తులు మరియు అభ్యాస ప్రయాణాన్ని చూపుతాయి.',
    processTitle: 'నేను నేర్చుకునే విధానం',
    processIntro: 'ప్రాథమికాలను నేర్చుకోండి, ఉపయోగకరమైనదాన్ని నిర్మించండి, అనుభవాన్ని పంచుకోండి.',
    processSteps: ['నేర్చుకోండి', 'నిర్మించండి', 'పంచుకోండి'],
    contactTitle: 'కలుద్దాం',
    contactIntro:
      'టెక్నాలజీ, అభ్యాస వనరులు లేదా సహకారంపై ఆసక్తి ఉందా? LinkedInలో కనెక్ట్ అవ్వండి. ఇమెయిల్, ఫోన్ వివరాలను తర్వాత ఇక్కడ జోడిస్తాను.',
    linkedin: 'LinkedInలో కనెక్ట్ అవ్వండి',
    detailsSoon: 'ఇమెయిల్, ఫోన్, ప్రాంత వివరాలు తర్వాత జోడించబడతాయి.',
    footer: 'యెద్దుల ఎపాఫ్రా రూపొందించి నిర్మించారు.',
    pageNotFound: 'ఈ పేజీ కనుగొనబడలేదు.',
    goHome: 'హోమ్‌కు వెళ్లండి',
    noResults: 'సరిపోలే పేజీలు లేదా వనరులు కనుగొనబడలేదు.',
    sectionAbout: 'నా గురించి',
    sectionResources: 'అభ్యాస వనరులు',
    sectionContact: 'సంప్రదింపు',
  },
}

const resources = [
  {
    title: 'Microsoft Learn',
    description: 'Free, self-paced learning paths across Microsoft technologies.',
    category: 'Cloud & development',
    url: 'https://learn.microsoft.com/training/',
    number: '01',
  },
  {
    title: 'Microsoft Fabric learning',
    description: 'Guided modules for data analytics and Microsoft Fabric.',
    category: 'Data & analytics',
    url: 'https://learn.microsoft.com/training/fabric/',
    number: '02',
  },
  {
    title: 'SAP Learning',
    description: 'Explore SAP learning journeys, courses, and certifications.',
    category: 'SAP & integration',
    url: 'https://learning.sap.com/',
    number: '03',
  },
  {
    title: 'AWS Skill Builder',
    description: 'Find free digital training to build foundational AWS skills.',
    category: 'Cloud computing',
    url: 'https://skillbuilder.aws/',
    number: '04',
  },
]

const focusAreas = [
  { title: 'SAP BTP Integration', label: 'Integration' },
  { title: 'Microsoft Fabric', label: 'Data & analytics' },
  { title: 'Artificial Intelligence', label: 'Emerging technology' },
  { title: 'Software Engineering', label: 'Development' },
]

function getPageFromPath() {
  const path = window.location.pathname
    .replace(baseUrl, '')
    .replace(/^\/+|\/+$/g, '')
  return path || 'home'
}

function pageHref(page) {
  return `${baseUrl}${page === 'home' ? '' : `${page}/`}`
}

function BrandMark() {
  return (
    <a className="brand" href={pageHref('home')} aria-label="Yeddula Epafra home">
      <svg viewBox="0 0 56 48" aria-hidden="true">
        <defs>
          <linearGradient id="brand-shine" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#77777d" />
          </linearGradient>
        </defs>
        <path d="M6 22c9 1 19 7 24 15l1 8c-8-6-17-9-25-13z" fill="#45454b" />
        <path d="M6 17c10 2 20 8 25 16v9c-8-6-17-9-25-13z" fill="url(#brand-shine)" />
        <path d="M14 5c4 8 11 14 20 19 5 3 8 7 9 12-10-4-20-9-27-15-5-5-6-10-2-16z" fill="#9c1dde" />
        <path d="M22 4c8 6 17 8 26 9 5 1 7 4 7 9v9c-7-4-16-3-24-7-8-5-12-11-9-20z" fill="#dc29f5" />
      </svg>
    </a>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.4" />
      <path d="m15.6 15.6 4.1 4.1" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" />
      <path d="M1.8 10h16.4M10 1.5c2.4 2.3 3.5 5.1 3.5 8.5s-1.1 6.2-3.5 8.5C7.6 16.2 6.5 13.4 6.5 10S7.6 3.8 10 1.5Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h9M8 3l5 5-5 5" />
    </svg>
  )
}

function FocusCards() {
  return (
    <div className="focus-grid">
      {focusAreas.map((area, index) => (
        <article className="focus-card" key={area.title} data-reveal>
          <span className="focus-number">0{index + 1}</span>
          <span className="resource-category">{area.label}</span>
          <h3>{area.title}</h3>
          <span className="focus-orbit" aria-hidden="true" />
        </article>
      ))}
    </div>
  )
}

function ResourceCards() {
  return (
    <div className="resource-grid">
      {resources.map((resource) => (
        <a
          className="resource-card"
          href={resource.url}
          key={resource.title}
          target="_blank"
          rel="noreferrer"
          data-reveal
        >
          <div className="resource-card-top">
            <span className="resource-category">{resource.category}</span>
            <span className="resource-arrow"><ArrowIcon /></span>
          </div>
          <div>
            <span className="resource-number">{resource.number}</span>
            <h3>{resource.title}</h3>
            <p>{resource.description}</p>
          </div>
          <span className="resource-visit">Explore resource <ArrowIcon /></span>
        </a>
      ))}
    </div>
  )
}

function LearningStory() {
  const storyRef = useRef(null)

  useEffect(() => {
    const section = storyRef.current
    let frame = 0

    const updateProgress = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const distance = section.offsetHeight - window.innerHeight
        const progress = distance > 0
          ? Math.min(1, Math.max(0, (window.scrollY - section.offsetTop) / distance))
          : 0
        section.style.setProperty('--story-progress', String(progress))
        section.style.setProperty('--story-offset', `${progress * -66.6667}%`)
        frame = 0
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  const moveStory = (direction) => {
    const section = storyRef.current
    const progress = Number(section.style.getPropertyValue('--story-progress')) || 0
    const activeScene = Math.round(progress * 2)
    const nextScene = Math.min(2, Math.max(0, activeScene + direction))
    const scrollDistance = section.offsetHeight - window.innerHeight

    window.scrollTo({
      top: section.offsetTop + scrollDistance * (nextScene / 2),
      behavior: 'smooth',
    })
  }

  return (
    <section className="learning-story" ref={storyRef} aria-label="Learning journey">
      <div className="learning-story-stage">
        <div className="story-track">
          <article className="story-panel">
            <div className="story-copy experience-copy">
              <p className="section-kicker">03 | Experience</p>
              <h2>Accenture Solutions<br />Private Limited</h2>
              <p className="experience-label">Trained On</p>
              <h3 className="experience-stream">SAP BTP Integration Development</h3>
              <p className="experience-description">
                <span>Learning to connect applications using cloud integration concepts.</span>
                <span>Building a foundation in SAP BTP integration workflows.</span>
              </p>
            </div>
            <div className="story-visual story-steps" aria-hidden="true">
              <span className="story-step step-learn">01 <b>LEARN</b></span>
              <span className="story-step step-build">02 <b>BUILD</b></span>
              <span className="story-step step-share">03 <b>SHARE</b></span>
              <span className="step-connector" />
            </div>
          </article>
          <article className="story-panel">
            <div className="story-copy">
              <p className="section-kicker">02 / Data &amp; AI</p>
              <h2>Find the signal<br />in the data.</h2>
              <p>Learning Microsoft Fabric and AI through practical concepts, experiments, and steady progress.</p>
            </div>
            <div className="story-visual story-data" aria-hidden="true">
              <div className="data-grid">
                <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
              </div>
              <div className="data-orbit" />
              <div className="data-core">F</div>
              <span className="data-label">INSIGHT / 02</span>
            </div>
          </article>
          <article className="story-panel">
            <div className="story-copy">
              <p className="section-kicker">01 / Integration</p>
              <h2>Connect ideas.<br />Build what’s next.</h2>
              <p>Exploring SAP BTP integration and the ways connected systems can make useful work flow.</p>
            </div>
            <div className="story-visual story-orbit" aria-hidden="true">
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
              <span className="orbit orbit-three" />
              <i className="orbit-node node-one" />
              <i className="orbit-node node-two" />
              <i className="orbit-node node-three" />
              <span className="orbit-center">BTP</span>
            </div>
          </article>
        </div>
        <div className="story-controls">
          <div className="story-progress"><span /></div>
          <div className="story-buttons">
            <button type="button" aria-label="Previous scene" onClick={() => moveStory(-1)}>←</button>
            <button type="button" aria-label="Next scene" onClick={() => moveStory(1)}>→</button>
          </div>
        </div>
        <span className="story-counter" aria-hidden="true">SCROLL TO EXPLORE <b>03 — 01</b></span>
      </div>
    </section>
  )
}

function HomePage({ t, wavePaused, setWavePaused }) {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <DotWave paused={wavePaused} />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content hero-content-right">
          <div className="hero-portrait">
            <img src={`${baseUrl}epafra-profile.png`} alt="Yeddula Epafra" />
            <span className="portrait-accenture-mark" aria-hidden="true">
              <img src={`${baseUrl}accenture-logo-circle.png`} alt="" />
            </span>
          </div>
          <div className="hero-copy">
            <h1 id="hero-title">{t.heroTitle}</h1>
            <h2>{t.heroSubtitle}</h2>
            <p className="hero-description">{t.heroDescription}</p>
            <div className="hero-actions">
              <a className="journey-link" href="#gallery">
                {t.explore}<span className="journey-arrow"><ArrowIcon /></span>
              </a>
            </div>
          </div>
        </div>
        <button
          className="wave-toggle"
          type="button"
          aria-label={wavePaused ? 'Resume background animation' : 'Pause background animation'}
          aria-pressed={wavePaused}
          onClick={() => setWavePaused((paused) => !paused)}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {wavePaused ? (
              <path d="M6 3.5v13l10-6.5z" />
            ) : (
              <>
                <rect x="3" y="2" width="5" height="16" rx="0.5" />
                <rect x="12" y="2" width="5" height="16" rx="0.5" />
              </>
            )}
          </svg>
        </button>
      </section>

      <LearningStory />

      <section className="credential-strip" aria-label={t.credentials} data-reveal>
        <div className="section-kicker">{t.credentials}</div>
        <p>{t.credentialsDescription}</p>
        <div className="credential-items">
          <div className="credential-item"><strong>8×</strong><span>{t.microsoft}</span></div>
          <div className="credential-item"><strong>1×</strong><span>{t.aws}</span></div>
          <div className="credential-item"><strong>SAP</strong><span>{t.focus}: BTP Integration</span></div>
          <div className="credential-item"><strong>Fabric</strong><span>{t.focus}: Data &amp; AI</span></div>
        </div>
      </section>

      <section className="content-section gallery-section" id="gallery">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-kicker">{t.gallery} / 01</p>
            <h2>{t.strengthsTitle}</h2>
            <p className="section-intro">{t.strengthsIntro}</p>
          </div>
          <span className="section-index">01 — 04</span>
        </div>
        <FocusCards />
      </section>

      <section className="content-section resources-section" id="courses">
        <div className="section-heading">
          <div>
            <p className="section-kicker">{t.sectionResources}</p>
            <h2>{t.resourcesTitle}</h2>
            <p className="section-intro">{t.resourcesIntro}</p>
          </div>
          <span className="section-index">02 — 04</span>
        </div>
        <ResourceCards />
      </section>

    </main>
  )
}

function AboutPage({ t }) {
  return (
    <main className="inner-page">
      <section className="page-intro about-intro">
        <p className="section-kicker">{t.sectionAbout} / 01</p>
        <h1>{t.aboutTitle}<span className="heading-period">.</span></h1>
        <p className="page-lede">{t.aboutIntro}</p>
        <p className="page-body">{t.aboutMore}</p>
        <a className="text-link" href={profileUrl} target="_blank" rel="noreferrer">
          {t.profileLink}<ArrowIcon />
        </a>
      </section>

      <section className="content-section focus-section" id="focus">
        <div className="section-heading">
          <div>
            <p className="section-kicker">01 / 02</p>
            <h2>{t.strengthsTitle}</h2>
            <p className="section-intro">{t.strengthsIntro}</p>
          </div>
        </div>
        <FocusCards />
      </section>

      <section className="process-section">
        <div>
          <p className="section-kicker">02 / 02</p>
          <h2>{t.processTitle}</h2>
          <p className="section-intro">{t.processIntro}</p>
        </div>
        <div className="process-steps">
          {t.processSteps.map((step, index) => (
            <div className="process-step" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

function ContactPage({ t }) {
  return (
    <main className="inner-page contact-page">
      <section className="contact-intro">
        <p className="section-kicker">{t.sectionContact} / 01</p>
        <h1>{t.contactTitle}<span className="heading-period">.</span></h1>
        <p className="page-lede">{t.contactIntro}</p>
        <a className="contact-linkedin" href={profileUrl} target="_blank" rel="noreferrer">
          <span>{t.linkedin}</span><ArrowIcon />
        </a>
        <p className="details-soon">{t.detailsSoon}</p>
      </section>
      <aside className="contact-aside">
        <span className="contact-aside-number">Let’s make something meaningful.</span>
        <div className="contact-aside-decoration" aria-hidden="true">YE</div>
        <p>India <span>·</span> Open to connect</p>
      </aside>
    </main>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false)
  const [wavePaused, setWavePaused] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const aboutMenuRef = useRef(null)
  const [page, setPage] = useState(getPageFromPath)
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem('portfolio-language')
    return Object.hasOwn(copy, savedLanguage) ? savedLanguage : 'en'
  })
  const [country, setCountry] = useState(() => {
    const savedCountry = window.localStorage.getItem('portfolio-country')
    return ['India', 'United States', 'United Kingdom', 'Canada', 'Australia'].includes(savedCountry)
      ? savedCountry
      : 'India'
  })
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const t = copy[language]

  useEffect(() => {
    const handlePopState = () => {
      setPage(getPageFromPath())
      setMenuOpen(false)
      setPagesOpen(false)
      setAboutMenuOpen(false)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem('portfolio-language', language)
  }, [language])

  useEffect(() => {
    window.localStorage.setItem('portfolio-country', country)
  }, [country])

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' })

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [page])

  useEffect(() => {
    let frame = 0
    const updateHeaderVisibility = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const isScrolled = window.scrollY > 3
        setHeaderHidden(isScrolled)
        if (isScrolled) setAboutMenuOpen(false)
      })
    }
    updateHeaderVisibility()
    window.addEventListener('scroll', updateHeaderVisibility, { passive: true })
    window.addEventListener('resize', updateHeaderVisibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateHeaderVisibility)
      window.removeEventListener('resize', updateHeaderVisibility)
    }
  }, [page])

  useEffect(() => {
    if (!searchOpen) return undefined
    const handleEscape = (event) => {
      if (event.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [searchOpen])

  useEffect(() => {
    if (!aboutMenuOpen) return undefined
    const handlePointerDown = (event) => {
      if (!aboutMenuRef.current?.contains(event.target)) setAboutMenuOpen(false)
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setAboutMenuOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [aboutMenuOpen])

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return []
    const items = [
      { title: t.sectionAbout, description: t.aboutIntro, href: pageHref('about') },
      { title: t.sectionContact, description: t.contactIntro, href: pageHref('contact') },
      ...resources.map((item) => ({
        title: item.title,
        description: `${item.category} ${item.description}`,
        href: item.url,
        external: true,
      })),
    ]
    return items.filter((item) => `${item.title} ${item.description}`.toLowerCase().includes(query))
  }, [searchQuery, t])

  const navigate = (event, destination) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.history.pushState({}, '', pageHref(destination))
    setPage(destination)
    setMenuOpen(false)
    setPagesOpen(false)
    setAboutMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const sectionLink = (sectionId, label) => (
    <a
      href={`${pageHref('home')}#${sectionId}`}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        window.history.pushState({}, '', `${pageHref('home')}#${sectionId}`)
        setPage('home')
        setMenuOpen(false)
        setPagesOpen(false)
        setAboutMenuOpen(false)
        window.requestAnimationFrame(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
        })
      }}
    >
      {label}
    </a>
  )

  const pageLink = (destination, label) => (
    <a
      href={pageHref(destination)}
      className={page === destination ? 'is-current' : ''}
      aria-current={page === destination ? 'page' : undefined}
      onClick={(event) => {
        navigate(event, destination)
        setPagesOpen(false)
      }}
    >
      {label}
    </a>
  )

  const knownPage = ['home', 'about', 'contact'].includes(page)

  return (
    <div className="site-shell">
      <header
        className={`site-header${headerHidden ? ' is-hidden' : ''}`}
        onFocusCapture={() => setHeaderHidden(false)}
      >
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => {
            setAboutMenuOpen(false)
            setMenuOpen((open) => !open)
          }}
        >
          <span /><span /><span />
        </button>
        <nav className={`primary-navigation${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Primary navigation">
          {pageLink('home', t.home)}
          <div
            className={`pages-menu about-menu${aboutMenuOpen ? ' is-open' : ''}`}
            ref={aboutMenuRef}
          >
            <button
              type="button"
              aria-expanded={aboutMenuOpen}
              aria-controls="about-mega-menu"
              onClick={() => {
                setPagesOpen(false)
                setAboutMenuOpen((open) => !open)
              }}
            >
              {t.about}<span className="nav-chevron" aria-hidden="true" />
            </button>
            <div
              className={`about-mega-menu${aboutMenuOpen ? ' is-open' : ''}`}
              id="about-mega-menu"
              aria-hidden={!aboutMenuOpen}
            >
              <div className="about-mega-heading">
                <h2>{t.aboutMenuTitle}</h2>
                <a className="about-mega-link" href={pageHref('about')} onClick={(event) => navigate(event, 'about')}>
                  {t.aboutMenuLink}<ArrowIcon />
                </a>
              </div>
              <div className="about-mega-columns">
                <section>
                  <h3>{t.aboutMenuBioLabel}</h3>
                  <p>{t.aboutIntro}</p>
                </section>
                <section>
                  <h3>{t.aboutMenuEducationLabel}</h3>
                  <p>{t.aboutMenuEducation}</p>
                </section>
                <section>
                  <h3>{t.aboutMenuLearningLabel}</h3>
                  <p>{t.aboutMore}</p>
                </section>
                <section>
                  <h3>{t.aboutMenuConnectLabel}</h3>
                  <p>{t.aboutMenuConnect}</p>
                  <a href={profileUrl} target="_blank" rel="noreferrer">
                    {t.linkedin}<ArrowIcon />
                  </a>
                </section>
              </div>
            </div>
          </div>
          {sectionLink('courses', t.freeCourses)}
          <div className={`pages-menu${pagesOpen ? ' is-open' : ''}`}>
            <button type="button" aria-expanded={pagesOpen} onClick={() => {
              setAboutMenuOpen(false)
              setPagesOpen((open) => !open)
            }}>
              {t.pages}<span className="nav-chevron" aria-hidden="true" />
            </button>
            <div className="pages-submenu">
              {pageLink('about', t.about)}
              {pageLink('contact', t.contact)}
              <label className="menu-language">
                <span>{t.language}</span>
                <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={t.language}>
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="te">తెలుగు</option>
                </select>
              </label>
            </div>
          </div>
          {pageLink('contact', t.contact)}
        </nav>
        <div className="header-tools">
          <button className="search-button" type="button" aria-label={t.search} onClick={() => setSearchOpen(true)}>
            <SearchIcon />
          </button>
          <label className="region-picker">
            <span className="globe"><GlobeIcon /></span>
            <span className="visually-hidden">{t.country}</span>
            <select value={country} onChange={(event) => setCountry(event.target.value)} aria-label={t.country}>
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
            </select>
          </label>
        </div>
      </header>

      {page === 'home' && <div className="accent-divider" aria-hidden="true" />}
      {knownPage ? (
        page === 'home' ? <HomePage t={t} wavePaused={wavePaused} setWavePaused={setWavePaused} /> :
          page === 'about' ? <AboutPage t={t} /> : <ContactPage t={t} />
      ) : (
        <main className="not-found"><h1>{t.pageNotFound}</h1>{pageLink('home', t.goHome)}</main>
      )}

      <footer className="site-footer">
        <a className="footer-brand" href={pageHref('home')} onClick={(event) => navigate(event, 'home')}>YE<span>.</span></a>
        <p>© {currentYear} {t.footer}</p>
        <div className="footer-links">
          {pageLink('about', t.about)}
          {pageLink('contact', t.contact)}
          <a href={profileUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
        </div>
      </footer>

      {searchOpen && (
        <div className="search-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSearchOpen(false)
        }}>
          <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
            <div className="search-dialog-heading">
              <h2 id="search-title">{t.search}</h2>
              <button type="button" className="search-close" onClick={() => setSearchOpen(false)} aria-label={t.close}>×</button>
            </div>
            <label className="search-field">
              <SearchIcon />
              <input
                autoFocus
                type="search"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </label>
            {searchQuery.trim() && (
              <div className="search-results" aria-live="polite">
                {searchResults.length ? searchResults.map((item) => (
                  <a
                    href={item.href}
                    key={item.title}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    onClick={() => setSearchOpen(false)}
                  >
                    <span><strong>{item.title}</strong><small>{item.description}</small></span><ArrowIcon />
                  </a>
                )) : <p>{t.noResults}</p>}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
