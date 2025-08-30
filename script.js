// Advanced AI Features Configuration
const AI_CONFIG = {
    // EmailJS Configuration (for real email sending)
    emailjs: {
        serviceId: 'service_your_service_id', // Replace with your EmailJS service ID
        templateId: 'template_your_template_id', // Replace with your EmailJS template ID
        userId: 'user_your_user_id' // Replace with your EmailJS user ID
    },
    
    // AI Chat Configuration
    aiChat: {
        apiKey: 'your_openai_api_key', // Replace with your OpenAI API key
        model: 'gpt-3.5-turbo',
        maxTokens: 150,
        temperature: 0.7
    },
    
    // Calendly Configuration
    calendly: {
    url: 'https://calendly.com/davidkinghub'
    }
};

// Payments configuration (payment links or hosted checkout URLs)
const PAYMENTS = {
    provider: 'stripe', // informational only; actual links below
    links: {
        '30min': 'https://buy.stripe.com/test_30min_placeholder',
        '60min': 'https://buy.stripe.com/test_60min_placeholder'
    },
    currency: 'USD'
};

// Stripe client configuration: replace publishableKey and price IDs with your live/test values.
const STRIPE = {
    publishableKey: 'pk_test_YOUR_PUBLISHABLE_KEY', // <-- replace with your Stripe publishable key
    // server endpoint that will create Checkout sessions (see server/create-checkout-session.js)
    sessionEndpoint: '/create-checkout-session',
    // Optionally map durations to Stripe Price IDs (use price_... values from Stripe Dashboard)
    priceMap: {
        '30min': 'price_30min_replace_me',
        '60min': 'price_60min_replace_me'
    }
};

// SoundCloud helper configuration: can be set via admin UI; fallback reads from localStorage
const SOUND_CLOUD = (function(){
    const stored = localStorage.getItem('SOUND_CLOUD_CLIENT_ID');
    return {
        clientId: stored || '',
        profileUrl: 'https://soundcloud.com/musicking_zaydaking'
    };
})();

// EmailJS initialization removed - using direct email solution

// Enhanced Service Information with AI Responses
const serviceInfo = {
    faith: {
        title: "Faith & Ministry",
        description: "Spiritual guidance, ministry support, and Kingdom-centered coaching.",
        icon: "fas fa-pray",
        color: "#7c3aed",
        aiResponses: [
            "I'd love to help you with your faith journey! What specific area of ministry or spiritual growth are you looking to develop?",
            "Kingdom-centered coaching can transform your life and ministry. Would you like to schedule a consultation to discuss your spiritual goals?",
            "Our faith services include personal coaching, ministry strategy, and spiritual development. What resonates with you most?"
        ]
    },
    music: {
        title: "Music & Content",
        description: "Professional music production, content creation, and creative services.",
        icon: "fas fa-music",
        color: "#00d4ff",
        aiResponses: [
            "Music has the power to transform hearts! Are you looking for production, songwriting, or performance coaching?",
            "Content creation is key in today's digital world. What type of content are you passionate about creating?",
            "I can help you develop your musical gifts and create impactful content. What's your current creative focus?"
        ]
    },
    insurance: {
        title: "Insurance & Protection",
        description: "Comprehensive insurance solutions for individuals and families.",
        icon: "fas fa-shield-alt",
        color: "#06b6d4",
        aiResponses: [
            "Protecting what matters most is crucial. What type of insurance coverage are you looking for?",
            "I can help you find the right protection for your family and assets. What's your current situation?",
            "Insurance planning is about peace of mind. Let's discuss your protection needs and find the perfect solution."
        ]
    },
    fitness: {
        title: "Fitness & Health",
        description: "Personal training, nutrition coaching, and wellness programs.",
        icon: "fas fa-dumbbell",
        color: "#10b981",
        aiResponses: [
            "Your health is your wealth! What fitness goals are you working towards?",
            "I can help you create a sustainable fitness and nutrition plan. What's your current fitness level?",
            "Wellness is about mind, body, and spirit. What area of health would you like to focus on?"
        ]
    },
    coaching: {
        title: "Coaching & Mentoring",
        description: "Personal development, business coaching, and life transformation.",
        icon: "fas fa-users",
        color: "#f59e0b",
        aiResponses: [
            "Transformation starts with the right guidance. What area of your life are you looking to improve?",
            "Coaching can accelerate your growth and help you reach your full potential. What's your biggest challenge right now?",
            "I specialize in helping people break through limitations and achieve their dreams. What's holding you back?"
        ]
    },
    web: {
        title: "Web Development",
        description: "Custom websites, web applications, and digital solutions.",
        icon: "fas fa-code",
        color: "#8b5cf6",
        aiResponses: [
            "Your online presence is crucial for success! What type of website or web application do you need?",
            "I can help you build a powerful digital presence. What's your vision for your online platform?",
            "Web development can transform your business. What functionality are you looking for in your website?"
        ]
    },
    speaking: {
        title: "Public Speaking",
        description: "Speaking engagements, presentations, and communication training.",
        icon: "fas fa-microphone",
        color: "#ef4444",
        aiResponses: [
            "Your voice has power to inspire! What type of speaking opportunities are you looking for?",
            "I can help you develop your speaking skills and find your authentic voice. What's your speaking goal?",
            "Public speaking can amplify your message and impact. What topics are you passionate about sharing?"
        ]
    },
    content: {
        title: "Content Creation",
        description: "Video production, social media content, and digital marketing.",
        icon: "fas fa-video",
        color: "#ec4899",
        aiResponses: [
            "Content is king in the digital age! What type of content are you looking to create?",
            "I can help you develop engaging content that connects with your audience. What's your content strategy?",
            "Quality content builds your brand and grows your influence. What platforms are you focusing on?"
        ]
    },
    support: {
        title: "Support Services",
        description: "Administrative support, virtual assistance, and business services.",
        icon: "fas fa-hands-helping",
        color: "#6b7280",
        aiResponses: [
            "Every successful person needs great support! What type of assistance do you need?",
            "I can help you streamline your operations and focus on what matters most. What's taking up too much of your time?",
            "Support services can free you up to focus on your core mission. What administrative tasks are overwhelming you?"
        ]
    }
};

// DOM Elements
let chatWidget, chatToggle, chatMessages, chatInput, contactForm;
let voiceAgent, voiceToggle, voiceMicBtn, voiceStatusText, voiceTranscript;

// AI Agents Configuration
const AI_AGENTS = {
    coach: {
        name: "Life Coach AI",
        icon: "🎯",
        description: "Personal development & goal setting",
        personality: "motivational, encouraging, goal-oriented",
        expertise: ["goal setting", "personal development", "motivation", "habits", "mindset"],
        responses: [
            "I'm here to help you unlock your full potential! What area of your life would you like to transform?",
            "Let's create a roadmap to your success. What's your biggest goal right now?",
            "I believe in your ability to achieve greatness. What's holding you back from your dreams?",
            "Every successful person started exactly where you are. What's your first step toward your goals?"
        ]
    },
    business: {
        name: "Business Strategist AI",
        icon: "💼",
        description: "Business planning & growth strategies",
        personality: "strategic, analytical, results-driven",
        expertise: ["business strategy", "marketing", "scaling", "operations", "growth"],
        responses: [
            "I'm here to help you build a thriving business! What's your current business situation?",
            "Let's analyze your business model and create a growth strategy. What's your biggest challenge?",
            "I can help you scale from where you are to where you want to be. What's your revenue goal?",
            "Business success is about strategy and execution. What area of your business needs attention?"
        ]
    },
    spiritual: {
        name: "Spiritual Guide AI",
        icon: "🙏",
        description: "Faith & ministry guidance",
        personality: "wise, compassionate, Kingdom-focused",
        expertise: ["faith", "ministry", "spiritual growth", "prayer", "biblical wisdom"],
        responses: [
            "I'm here to walk with you on your spiritual journey. What's on your heart today?",
            "Let's explore how to deepen your faith and ministry impact. What's your spiritual goal?",
            "God has a purpose for your life. What area of your faith would you like to strengthen?",
            "Ministry is about serving others with love. How can I help you grow in your calling?"
        ]
    },
    creative: {
        name: "Creative Assistant AI",
        icon: "🎨",
        description: "Music, content & creative projects",
        personality: "artistic, innovative, expressive",
        expertise: ["music", "content creation", "creativity", "art", "expression"],
        responses: [
            "I'm here to help you unleash your creative genius! What project are you working on?",
            "Let's bring your creative vision to life. What type of content are you passionate about?",
            "Creativity is a gift from God. How can I help you develop your artistic talents?",
            "Your voice matters in this world. What message do you want to share through your art?"
        ]
    },
    health: {
        name: "Health Coach AI",
        icon: "💪",
        description: "Fitness & wellness guidance",
        personality: "energetic, supportive, health-focused",
        expertise: ["fitness", "nutrition", "wellness", "health", "lifestyle"],
        responses: [
            "I'm here to help you achieve optimal health! What's your fitness goal?",
            "Let's create a sustainable wellness plan. What's your current health situation?",
            "Your body is a temple. How can I help you honor it through better health choices?",
            "Health is wealth! What area of your wellness would you like to improve?"
        ]
    },
    tech: {
        name: "Tech Advisor AI",
        icon: "💻",
        description: "Web development & digital solutions",
        personality: "technical, innovative, solution-oriented",
        expertise: ["web development", "technology", "digital solutions", "automation", "innovation"],
        responses: [
            "I'm here to help you leverage technology for success! What digital challenge are you facing?",
            "Let's build your digital presence. What type of website or app do you need?",
            "Technology can amplify your impact. How can I help you go digital?",
            "The future is digital. What technology solution would transform your business?"
        ]
    }
};

// Voice AI Configuration
const VOICE_CONFIG = {
    // Speech Recognition
    recognition: null,
    isListening: false,
    
    // Speech Synthesis
    synthesis: window.speechSynthesis,
    speaking: false,
    
    // Voice Settings
    voiceSettings: {
        rate: 1.0,
        pitch: 1.0,
        volume: 1.0
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements
    chatWidget = document.getElementById('chatWidget');
    chatToggle = document.getElementById('chatToggle');
    chatMessages = document.getElementById('chatMessages');
    chatInput = document.getElementById('chatInput');
    contactForm = document.getElementById('contactForm');
    
    // Initialize Voice AI elements
    voiceAgent = document.getElementById('voiceAgent');
    voiceToggle = document.getElementById('voiceToggle');
    voiceMicBtn = document.getElementById('voiceMicBtn');
    voiceStatusText = document.getElementById('voiceStatusText');
    voiceTranscript = document.getElementById('voiceTranscript');

    // Initialize all features
    initializeFormHandling();
    initializeSmoothScrolling();
    initializeMobileNavigation();
    initializeServiceCardInteractions();
    initializeScrollEffects();
    initializeIntersectionObserver();
    initializeStatisticsAnimation();
    initializeCalendlyWidget();
    initializeVoiceAI();
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Welcome to The Billion Dollar Hub! 👑 Start your journey with our AI assistant.', 'info');
    }, 2000);

    // Initialize live notification admin if requested via URL
    initializeLiveAdmin();
    // Initialize soundcloud admin wiring if present
    try { initializeSoundCloudAdmin(); } catch(e) { /* ignore */ }
});

// Admin wiring for saving/clearing SoundCloud client_id from the live admin panel
function initializeSoundCloudAdmin() {
    const input = document.getElementById('scClientIdInput');
    const saveBtn = document.getElementById('saveScClientBtn');
    const clearBtn = document.getElementById('clearScClientBtn');
    if (!input || !saveBtn || !clearBtn) return;

    // Pre-fill with existing value
    const existing = localStorage.getItem('SOUND_CLOUD_CLIENT_ID') || '';
    input.value = existing;

    saveBtn.addEventListener('click', () => {
        const v = input.value.trim();
        if (!v) { showNotification('Please enter a client_id first', 'error'); return; }
        localStorage.setItem('SOUND_CLOUD_CLIENT_ID', v);
        SOUND_CLOUD.clientId = v;
        showNotification('SoundCloud client_id saved. Fetching top tracks...', 'success');
        // Trigger a fetch of top tracks now that client_id is available
        try { fetchTopTracksWhenAvailable(); } catch(e) { console.warn(e); }
    });

    clearBtn.addEventListener('click', () => {
        localStorage.removeItem('SOUND_CLOUD_CLIENT_ID');
        input.value = '';
        SOUND_CLOUD.clientId = '';
        showNotification('SoundCloud client_id cleared', 'info');
    });
}

// Live notification functions
function showLiveNotification(platform, url, message) {
    try {
        const container = document.getElementById('liveNotificationContainer');
        if (!container) return;

        // Build the banner
        const banner = document.createElement('div');
        banner.className = 'live-banner';
        banner.innerHTML = `
            <div class="live-content">
                <strong class="live-badge">LIVE</strong>
                <span class="live-message">${message || (platform === 'youtube' ? 'DavidKing is live on YouTube!' : 'DavidKing is live on Twitch!')}</span>
                <a class="live-link btn btn-primary" href="${url}" target="_blank" rel="noopener noreferrer">Watch Now</a>
                <button class="live-close" aria-label="Close live notification">✕</button>
            </div>
        `;

        // Clear any existing banners
        container.innerHTML = '';
        container.appendChild(banner);

        // Wire close
        banner.querySelector('.live-close').addEventListener('click', () => {
            hideLiveNotification();
        });

        // Styling small entrance
        banner.style.opacity = '0';
        banner.style.transform = 'translateY(-8px)';
        setTimeout(() => {
            banner.style.transition = 'all 0.3s ease';
            banner.style.opacity = '1';
            banner.style.transform = 'translateY(0)';
        }, 50);

        // Persist live state
        localStorage.setItem('liveState', JSON.stringify({ platform, url, message, ts: Date.now() }));
    } catch (e) {
        console.error('showLiveNotification error', e);
    }
}

function hideLiveNotification() {
    const container = document.getElementById('liveNotificationContainer');
    if (!container) return;
    container.innerHTML = '';
    localStorage.removeItem('liveState');
}

// Admin helpers: simple UI shown when ?admin=1 is present
function initializeLiveAdmin() {
    const params = new URLSearchParams(window.location.search);
    if (!params.has('admin')) return;

    const adminFlag = params.get('admin');
    if (adminFlag !== '1') return;

    const admin = document.getElementById('liveAdmin');
    if (!admin) return;
    admin.style.display = 'block';

    const toggle = document.getElementById('liveAdminToggle');
    const panel = document.getElementById('liveAdminPanel');
    const platformInput = document.getElementById('livePlatform');
    const urlInput = document.getElementById('liveUrl');
    const msgInput = document.getElementById('liveMessage');
    const goLiveBtn = document.getElementById('goLiveBtn');
    const endLiveBtn = document.getElementById('endLiveBtn');

    toggle.addEventListener('click', () => {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    });

    goLiveBtn.addEventListener('click', () => {
        const platform = platformInput.value;
        const url = urlInput.value || (platform === 'youtube' ? 'https://www.youtube.com/@MusickingDavidKing' : 'https://www.twitch.tv/mkdavidking');
        const message = msgInput.value || null;
        showLiveNotification(platform, url, message);
    });

    endLiveBtn.addEventListener('click', () => {
        hideLiveNotification();
    });

    // If there's a persisted live state, show it on load
    const persisted = localStorage.getItem('liveState');
    if (persisted) {
        try {
            const state = JSON.parse(persisted);
            if (state && state.url) {
                showLiveNotification(state.platform, state.url, state.message);
            }
        } catch (e) { /* ignore parse errors */ }
    }
}

/*
  Future enhancement (optional): automatic live detection via platform APIs.
  - YouTube: use YouTube Data API v3 (requires API key) to check liveBroadcastContent or search for live streams.
  - Twitch: use Twitch Helix API (requires Client ID + OAuth token) to check streams endpoint for live status.
  When implementing server-side, call these APIs periodically and push updates to clients (webhooks or websockets).
*/

// Enhanced AI Chat Functions with Dynamic Conversations
let conversationContext = {
    lastService: null,
    userGoals: [],
    conversationStage: 'greeting',
    questionsAsked: 0,
    userPreferences: {}
};

function generateAIResponse(message) {
    if (!message || message.trim() === '') {
        return "I'd love to help you! Please tell me more about what you're looking for.";
    }

    const lowerMessage = message.toLowerCase();

    // Guided booking/contact flow: if we're already asking for contact details
    if (conversationContext.awaitingContact) {
        // Try to extract email and name from the user's reply
        const foundEmail = extractEmail(message);
        const foundName = extractName(message);
        if (foundName) conversationContext.name = foundName;
        if (foundEmail) conversationContext.email = foundEmail;

        if (!conversationContext.name) {
            return "Thanks — may I have your full name so we can send a confirmation?";
        }

        if (!conversationContext.email) {
            return `Thanks ${conversationContext.name}! What's the best email address to send your confirmation to?`;
        }

        // We have both name and email
        conversationContext.awaitingContact = false;
        conversationContext.collectedContact = true;
        conversationContext.awaitingBookingConfirmation = true;
        return `I can definitely help with that, ${conversationContext.name}. The best next step is to book a brief introductory call with DavidKing so he can hear more about your vision. Are you ready to book a time?`;
    }

    // If we've asked for booking confirmation
    if (conversationContext.awaitingBookingConfirmation) {
        if (lowerMessage.includes('yes') || lowerMessage === 'y' || lowerMessage.includes('sure') || lowerMessage.includes('ok') || lowerMessage.includes('ready')) {
            conversationContext.awaitingBookingConfirmation = false;
            // Open the calendar modal and also share the direct link
            setTimeout(() => {
                try { openCalendly(); } catch (e) { /* ignore */ }
            }, 300);
            const link = (typeof AI_CONFIG !== 'undefined' && AI_CONFIG.calendly && AI_CONFIG.calendly.url) ? AI_CONFIG.calendly.url : 'https://calendly.com/davidkinghub';
            const emailNote = conversationContext.email ? ` We'll send a confirmation to ${conversationContext.email}.` : '';
            return `Great — here's the booking link: ${link}${emailNote} I'll open the calendar now for you.`;
        }

        conversationContext.awaitingBookingConfirmation = false;
        return "No problem — would you like more details before booking or prefer I email you some options?";
    }

    // Update conversation context
    updateConversationContext(message);
    
    // Dynamic greeting responses
    if (isGreeting(lowerMessage)) {
        return getDynamicGreeting();
    }
    
    // Check for service-specific keywords with enhanced responses
    for (const [serviceKey, service] of Object.entries(serviceInfo)) {
        if (isServiceRelated(lowerMessage, serviceKey, service)) {
            conversationContext.lastService = serviceKey;
            return getServiceResponse(serviceKey, service, message);
        }
    }
    
    // Handle specific questions and requests
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('fee')) {
        return getPricingResponse();
    }
    
    if (lowerMessage.includes('schedule') || lowerMessage.includes('book') || lowerMessage.includes('appointment')) {
        return getSchedulingResponse();
    }
    
    if (lowerMessage.includes('experience') || lowerMessage.includes('background') || lowerMessage.includes('qualifications')) {
        return getExperienceResponse();
    }
    
    if (lowerMessage.includes('testimonial') || lowerMessage.includes('review') || lowerMessage.includes('success story')) {
        return getTestimonialResponse();
    }
    
    if (lowerMessage.includes('process') || lowerMessage.includes('how it works') || lowerMessage.includes('steps')) {
        return getProcessResponse();
    }
    
    if (lowerMessage.includes('time') || lowerMessage.includes('duration') || lowerMessage.includes('how long')) {
        return getTimelineResponse();
    }
    
    if (lowerMessage.includes('guarantee') || lowerMessage.includes('refund') || lowerMessage.includes('satisfaction')) {
        return getGuaranteeResponse();
    }
    
    // Handle follow-up questions based on context
    if (conversationContext.lastService) {
        return getFollowUpResponse(conversationContext.lastService, message);
    }
    
    // Default dynamic response
    return getDefaultResponse(message);
}

function updateConversationContext(message) {
    const lowerMessage = message.toLowerCase();
    
    // Track user goals
    if (lowerMessage.includes('goal') || lowerMessage.includes('want to') || lowerMessage.includes('looking to')) {
        conversationContext.userGoals.push(message);
    }
    
    // Track preferences
    if (lowerMessage.includes('prefer') || lowerMessage.includes('like') || lowerMessage.includes('favorite')) {
        conversationContext.userPreferences[conversationContext.lastService] = message;
    }
    
    // Update conversation stage
    if (conversationContext.questionsAsked < 3) {
        conversationContext.conversationStage = 'discovery';
    } else {
        conversationContext.conversationStage = 'solution';
    }
    
    conversationContext.questionsAsked++;
}

function isGreeting(message) {
    const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'what\'s up', 'howdy'];
    return greetings.some(greeting => message.includes(greeting));
}

function isServiceRelated(message, serviceKey, service) {
    const keywords = [
        serviceKey,
        service.title.toLowerCase(),
        ...service.description.toLowerCase().split(' '),
        ...getServiceKeywords(serviceKey)
    ];
    
    return keywords.some(keyword => message.includes(keyword));
}

function getServiceKeywords(serviceKey) {
    const keywordMap = {
        faith: ['spiritual', 'ministry', 'church', 'god', 'jesus', 'prayer', 'bible', 'faith', 'worship', 'discipleship'],
        music: ['music', 'song', 'mixing', 'collaboration', 'feature', 'recording', 'studio', 'production', 'artist', 'beat'],
        insurance: ['insurance', 'protection', 'life insurance', 'family', 'secure', 'coverage', 'policy', 'premium', 'claim'],
        fitness: ['fitness', 'workout', 'health', 'training', 'exercise', 'gym', 'weight', 'nutrition', 'wellness', 'diet'],
        coaching: ['coaching', 'mentoring', 'consulting', 'business', 'life coach', 'advice', 'strategy', 'development'],
        web: ['website', 'web', 'digital', 'online', 'presence', 'site', 'development', 'design', 'app', 'platform'],
        speaking: ['speaking', 'speech', 'event', 'presentation', 'talk', 'speaker', 'keynote', 'motivation', 'inspiration'],
        content: ['content', 'video', 'social media', 'editing', 'post', 'youtube', 'tiktok', 'instagram', 'marketing'],
        support: ['support', 'help', 'assistance', 'ticket to work', 'disability', 'aid', 'service', 'care']
    };
    
    return keywordMap[serviceKey] || [];
}

function getDynamicGreeting() {
    const greetings = [
        "Hello! 👋 Welcome to The Billion Dollar Hub! I'm excited to help you discover how we can serve you with excellence and Kingdom purpose. What brings you here today?",
        "Hi there! 🌟 Welcome to Davidking's Kingdom-centered ecosystem. I'm here to guide you through our services and help you find the perfect solution. What area interests you most?",
        "Hey! 👑 Welcome to The Billion Dollar Hub! I'm your AI assistant, ready to help you explore our services and connect you with Davidking's expertise. What can I help you with today?",
        "Greetings! ✨ Welcome to The Billion Dollar Hub! I'm here to serve you and help you discover how we can transform your life and business. What's on your mind?"
    ];
    
    return getRandomResponse(greetings);
}

function getServiceResponse(serviceKey, service, message) {
    const responses = {
        faith: [
            "Amazing! 🙏 Faith and ministry are at the heart of everything we do. Davidking specializes in Kingdom-centered coaching that transforms lives. What specific area of spiritual growth are you looking to develop?",
            "Wonderful! ✝️ Spiritual guidance is so important. Davidking has helped countless people deepen their faith and ministry impact. Are you looking for personal discipleship, ministry strategy, or spiritual development?",
            "Fantastic! 🌟 Faith is the foundation of everything. Davidking's ministry coaching combines biblical wisdom with practical strategies. What's your current spiritual journey like?"
        ],
        music: [
            "Excellent! 🎵 Music has the power to transform hearts and minds! Davidking is a talented musician and producer. Are you looking for collaboration, production, songwriting, or performance coaching?",
            "Awesome! 🎶 Music is such a powerful ministry tool! Davidking can help you develop your musical gifts and create impactful content. What type of music project are you working on?",
            "Perfect! 🎼 Music ministry is incredible! Davidking specializes in helping artists create Kingdom-focused content. Are you looking for production, features, or creative direction?"
        ],
        insurance: [
            "Great choice! 🛡️ Protecting what matters most is crucial. Davidking helps families secure their future with comprehensive insurance solutions. What type of protection are you looking for?",
            "Smart thinking! 💪 Insurance gives you peace of mind. Davidking specializes in finding the right coverage for your unique situation. What's your current insurance status?",
            "Excellent! 🏠 Protection planning is so important. Davidking can help you find the perfect insurance solution for your family. What specific coverage do you need?"
        ],
        fitness: [
            "Fantastic! 💪 Your health is your wealth! Davidking is passionate about helping people transform their lives through fitness and nutrition. What are your current fitness goals?",
            "Amazing! 🏃‍♂️ Physical wellness is crucial for overall success! Davidking creates personalized fitness and nutrition plans. What's your current fitness level and what do you want to achieve?",
            "Excellent! 🥗 Health and fitness are foundational! Davidking specializes in sustainable wellness programs. What area of health would you like to focus on?"
        ],
        coaching: [
            "Outstanding! 🚀 Coaching can accelerate your growth exponentially! Davidking is a master at helping people break through limitations. What area of your life are you looking to transform?",
            "Perfect! 💎 Coaching is the fastest path to success! Davidking has helped countless people achieve their dreams. What's your biggest challenge right now?",
            "Excellent! 🌟 Transformation starts with the right guidance! Davidking specializes in personal and business coaching. What's holding you back from your goals?"
        ],
        web: [
            "Brilliant! 💻 Your online presence is crucial for success! Davidking creates powerful websites that drive results. What type of website or web application do you need?",
            "Smart choice! 🌐 Digital presence is everything today! Davidking builds custom websites that capture your vision. What's your vision for your online platform?",
            "Perfect! 🚀 Web development can transform your business! Davidking specializes in creating impactful digital solutions. What functionality are you looking for?"
        ],
        speaking: [
            "Incredible! 🎤 Your voice has power to inspire! Davidking is a dynamic speaker who moves audiences. What type of speaking opportunity are you looking for?",
            "Amazing! 🗣️ Public speaking can amplify your message! Davidking delivers powerful, Kingdom-centered presentations. What's your speaking goal?",
            "Fantastic! 🎭 Speaking engagements create lasting impact! Davidking can help you develop your speaking skills. What topics are you passionate about sharing?"
        ],
        content: [
            "Excellent! 📱 Content is king in the digital age! Davidking creates engaging content that connects with audiences. What type of content are you looking to create?",
            "Perfect! 🎬 Quality content builds your brand! Davidking specializes in video production and social media content. What's your content strategy?",
            "Great choice! 📹 Content creation drives engagement! Davidking helps you develop compelling digital content. What platforms are you focusing on?"
        ],
        support: [
            "Wonderful! 🤝 Every successful person needs great support! Davidking provides comprehensive support services. What type of assistance do you need?",
            "Smart thinking! 💼 Support services free you up to focus on what matters! Davidking can help streamline your operations. What's taking up too much of your time?",
            "Excellent! 🎯 Support is the foundation of success! Davidking offers specialized assistance for various needs. What administrative tasks are overwhelming you?"
        ]
    };
    
    return getRandomResponse(responses[serviceKey] || service.aiResponses);
}

function getPricingResponse() {
    const responses = [
        "Great question! 💰 Our pricing is customized to your specific needs and goals. The best way to get accurate pricing is through a personalized consultation where we can tailor solutions just for you. Would you like to schedule a call to discuss your specific situation?",
        "Excellent question! 💎 We believe in value-based pricing that reflects the transformation you'll experience. Each service is priced according to the value and results you'll receive. Let's schedule a consultation to discuss your specific needs and investment options.",
        "Smart thinking! 🎯 Pricing varies based on your specific goals and the level of support you need. We offer different packages to fit various budgets and timelines. Would you like to book a consultation to explore your options?"
    ];
    
    return getRandomResponse(responses);
}

function getSchedulingResponse() {
    const responses = [
        "Perfect! 📅 I'd love to help you schedule a consultation with Davidking. You can use our booking system to pick a time that works for you, or I can connect you directly. What's your preferred way to schedule?",
        "Excellent! 🗓️ Scheduling is easy! You can book directly through our calendar system, or I can help you find a time that works. Davidking is flexible and can accommodate your schedule. When would you like to connect?",
        "Great! ⏰ Let's get you scheduled! You can choose from available time slots in our booking system, or I can help coordinate a time that works for both of you. What's your availability like?"
    ];
    
    return getRandomResponse(responses);
}

function getExperienceResponse() {
    const responses = [
        "Excellent question! 🌟 Davidking has over a decade of experience across multiple industries - from ministry and music to business and technology. He's helped hundreds of people achieve their goals and transform their lives. Would you like to hear some specific success stories?",
        "Great question! 💎 Davidking brings a unique combination of spiritual wisdom, business acumen, and technical expertise. He's successfully coached entrepreneurs, musicians, ministry leaders, and professionals across various fields. What specific area interests you most?",
        "Fantastic question! 🚀 Davidking's experience spans faith, music, business, technology, and personal development. He's a certified coach, successful entrepreneur, and Kingdom leader with proven results. Would you like to know more about his background in a specific area?"
    ];
    
    return getRandomResponse(responses);
}

function getTestimonialResponse() {
    const responses = [
        "Absolutely! 🌟 We have amazing success stories! One client went from struggling with their faith to leading a thriving ministry. Another transformed their music career and now reaches millions. Would you like to hear about a specific type of transformation?",
        "Of course! 💎 Our clients have incredible results! We've helped people launch successful businesses, transform their health, and deepen their spiritual lives. What type of success story would inspire you most?",
        "Definitely! 🚀 We love sharing success stories! From ministry growth to business breakthroughs, our clients achieve amazing results. Would you like to hear about someone in a similar situation to yours?"
    ];
    
    return getRandomResponse(responses);
}

function getProcessResponse() {
    const responses = [
        "Great question! 🔄 Our process is simple but powerful: We start with a discovery call to understand your goals, then create a customized plan, implement it together, and track your progress. What specific service are you interested in learning more about?",
        "Excellent question! 📋 Our approach is personalized and results-focused: Assessment → Strategy → Implementation → Support → Results. Each step is tailored to your unique situation. Which part of the process interests you most?",
        "Perfect question! 🎯 Our methodology is proven and adaptable: We begin with understanding your vision, develop a strategic plan, provide ongoing support, and celebrate your wins. What aspect of the process would you like me to explain further?"
    ];
    
    return getRandomResponse(responses);
}

function getTimelineResponse() {
    const responses = [
        "Great question! ⏱️ Timelines vary based on your goals and the service you choose. Some transformations happen quickly (weeks), while others are more comprehensive (months). What's your timeline for achieving your goals?",
        "Excellent question! 📅 Results typically start showing within the first few weeks, with full transformation taking 3-6 months depending on your commitment and goals. What's your ideal timeline?",
        "Perfect question! 🎯 We see initial results quickly, with complete transformation typically taking 3-12 months depending on your specific goals and the level of change you're seeking. What's your timeframe?"
    ];
    
    return getRandomResponse(responses);
}

function getGuaranteeResponse() {
    const responses = [
        "Absolutely! ✅ We stand behind our services 100%. If you're not completely satisfied with your results, we'll work with you until you are. Your success and satisfaction are our top priorities. What specific concerns do you have?",
        "Definitely! 🛡️ We offer satisfaction guarantees on all our services. We're committed to your success and will do whatever it takes to help you achieve your goals. What would make you feel confident about moving forward?",
        "Of course! 💯 We guarantee your satisfaction. If you're not happy with your results, we'll make it right. Your success is our success, and we're committed to delivering value that exceeds your expectations."
    ];
    
    return getRandomResponse(responses);
}

function getFollowUpResponse(serviceKey, message) {
    const followUps = {
        faith: [
            "That's a great question about faith and ministry! 🙏 What specific aspect of spiritual growth are you most interested in?",
            "Excellent follow-up! ✝️ How would you describe your current spiritual journey?",
            "Perfect! 🌟 What's your biggest challenge in your faith walk right now?"
        ],
        music: [
            "Great question about music! 🎵 What type of music do you create or want to create?",
            "Excellent! 🎶 What's your current level of musical experience?",
            "Perfect! 🎼 What's your biggest goal with your music?"
        ],
        insurance: [
            "That's an important question about protection! 🛡️ What's your current insurance situation?",
            "Great follow-up! 💪 What type of coverage are you most concerned about?",
            "Excellent! 🏠 What's your biggest worry about insurance?"
        ],
        fitness: [
            "That's a great fitness question! 💪 What's your current fitness level?",
            "Excellent! 🏃‍♂️ What are your biggest fitness goals?",
            "Perfect! 🥗 What's your biggest challenge with health and fitness?"
        ],
        coaching: [
            "That's a great coaching question! 🚀 What area of your life do you want to transform most?",
            "Excellent! 💎 What's your biggest obstacle right now?",
            "Perfect! 🌟 What would success look like for you?"
        ],
        web: [
            "That's a great web development question! 💻 What type of website do you need?",
            "Excellent! 🌐 What's your vision for your online presence?",
            "Perfect! 🚀 What functionality is most important to you?"
        ],
        speaking: [
            "That's a great speaking question! 🎤 What type of events do you want to speak at?",
            "Excellent! 🗣️ What topics are you passionate about sharing?",
            "Perfect! 🎭 What's your speaking experience level?"
        ],
        content: [
            "That's a great content question! 📱 What type of content do you want to create?",
            "Excellent! 🎬 What platforms are you focusing on?",
            "Perfect! 📹 What's your content creation experience?"
        ],
        support: [
            "That's a great support question! 🤝 What type of assistance do you need most?",
            "Excellent! 💼 What's taking up too much of your time?",
            "Perfect! 🎯 What would make your life easier?"
        ]
    };
    
    return getRandomResponse(followUps[serviceKey] || [
        "That's a great question! 🤔 Can you tell me more about what you're looking for?",
        "Excellent follow-up! 💡 What specific aspect interests you most?",
        "Perfect! 🌟 What would be most helpful for you to know?"
    ]);
}

function getDefaultResponse(message) {
    const responses = [
        `Thank you for sharing that! 🤔 I'd love to help you find the perfect solution. Could you tell me more about what you're looking to achieve?`,
        `That's interesting! 💡 I want to make sure I understand your needs perfectly. What's your biggest goal right now?`,
        `Great question! 🌟 Let me help you find the right path. What area of your life or business are you looking to improve?`,
        `I appreciate you sharing that! ✨ I'm here to help you discover the perfect solution. What's most important to you right now?`,
        `That's valuable information! 🎯 Let me guide you to the right service. What would success look like for you?`
    ];
    
    return getRandomResponse(responses);
}

// Enhanced Email Functions
function sendEmail() {
    const email = 'ldavid226@gmail.com';
    const subject = 'Inquiry from The Billion Dollar Hub';
    const body = 'Hello Davidking,\n\nI would like to learn more about your services.\n\nBest regards,\n[Your Name]';
    showEmailOptions(email, subject, body, () => {
        showNotification('✅ Email compose opened. Please review and send from your chosen provider.', 'success');
    });
}

// Show email options modal: Gmail, Outlook.com, Default mail app, Copy
function showEmailOptions(email, subject, body, onOpened) {
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const outlookLink = `https://outlook.live.com/owa/?path=/mail/action/compose&to=${encodeURIComponent(email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const modal = document.createElement('div');
    modal.className = 'email-options-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeEmailOptions()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Send Email</h3>
                <button class="modal-close" onclick="closeEmailOptions()"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <p>Choose how you'd like to compose this message:</p>
                <div class="email-actions">
                    <a class="btn btn-primary" id="gmailCompose" href="${gmailLink}" target="_blank" rel="noopener noreferrer">Open in Gmail</a>
                    <a class="btn btn-secondary" id="outlookCompose" href="${outlookLink}" target="_blank" rel="noopener noreferrer">Open in Outlook.com</a>
                    <button class="btn" id="defaultCompose">Open Default Mail App</button>
                    <button class="btn" id="copyEmail">Copy Email to Clipboard</button>
                </div>
                <p style="font-size:.85rem; color:var(--text-secondary); margin-top:8px">If your system mail client is configured, "Default Mail App" will open it. Otherwise use Gmail or Outlook web.</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    setTimeout(() => modal.classList.add('active'), 10);

    const defaultBtn = modal.querySelector('#defaultCompose');
    const copyBtn = modal.querySelector('#copyEmail');

    defaultBtn.addEventListener('click', () => {
        // Try to open default mail client via location.href which tends to work better than window.open
        window.location.href = mailtoLink;
        if (typeof onOpened === 'function') onOpened();
        closeEmailOptions();
    });

    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`);
            showNotification('📋 Email copied to clipboard. Paste into your email client to send.', 'info');
        } catch (e) {
            showNotification('Unable to copy. Please manually compose an email to ' + email, 'error');
        }
    });

    // If user clicks web provider links, we still show success and close modal
    const gmailAnchor = modal.querySelector('#gmailCompose');
    const outlookAnchor = modal.querySelector('#outlookCompose');

    gmailAnchor.addEventListener('click', () => {
        if (typeof onOpened === 'function') onOpened();
        setTimeout(closeEmailOptions, 700);
    });
    outlookAnchor.addEventListener('click', () => {
        if (typeof onOpened === 'function') onOpened();
        setTimeout(closeEmailOptions, 700);
    });
}

function closeEmailOptions() {
    const modal = document.querySelector('.email-options-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            if (modal.parentElement) document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Appointment Booking System
function openCalendly() {
    // Create a simple appointment modal
    const modal = document.createElement('div');
    modal.className = 'appointment-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeAppointmentModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Schedule Your Consultation</h3>
                <button class="modal-close" onclick="closeAppointmentModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>Ready to start your transformation journey? Here are your options:</p>
                
                <div class="appointment-options">
                    <div class="option-card" onclick="openCalendlyFor('15min')">
                        <h4>Quick Chat (15 min)</h4>
                        <p>Free consultation to discuss your goals</p>
                        <span class="option-badge">FREE</span>
                    </div>
                    
                    <div class="option-card" onclick="scheduleCall('30min')">
                        <h4>Strategy Session (30 min)</h4>
                        <p>Detailed planning and goal setting</p>
                        <span class="option-badge">$97</span>
                    </div>
                    
                    <div class="option-card" onclick="scheduleCall('60min')">
                        <h4>Deep Dive (60 min)</h4>
                        <p>Comprehensive consultation and action plan</p>
                        <span class="option-badge">$197</span>
                    </div>
                </div>
                
                <div class="contact-info">
                    <p><strong>Or contact us directly:</strong></p>
                    <p>📧 Email: ldavid226@gmail.com</p>
                    <p>📱 WhatsApp: +1 (803) 233-5655</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeAppointmentModal() {
    const modal = document.querySelector('.appointment-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

function scheduleCall(duration) {
    closeAppointmentModal();
    
    const messages = {
        '15min': 'Perfect! I\'ll send you a calendar link for a free 15-minute consultation. Check your email shortly!',
        '30min': 'Excellent choice! I\'ll send you details for your 30-minute strategy session. Look for an email from us!',
        '60min': 'Fantastic! I\'ll prepare a comprehensive consultation for you. You\'ll receive an email with all the details!'
    };
    
    // If this is a paid slot, require payment first
    if (duration === '30min' || duration === '60min') {
        const amount = duration === '30min' ? 97 : 197;
        showPaymentModal(amount, PAYMENTS.links[duration], function onPaid() {
            showNotification(messages[duration], 'success');
            setTimeout(() => {
                showNotification('📧 Calendar invitation sent to your email!', 'info');
            }, 2000);
        });
        return;
    }

    // Free slot: proceed as before
    showNotification(messages[duration], 'success');
    
    // Simulate sending email
    setTimeout(() => {
        showNotification('📧 Calendar invitation sent to your email!', 'info');
    }, 2000);
}

function initializeCalendlyWidget() {
    // This function is now handled by the appointment modal
    console.log('Appointment system initialized');
}

// Enhanced Form Handling with Working Email Solution
function initializeFormHandling() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const service = formData.get('service');
        const message = formData.get('message');

        // Validation (already done earlier, but double-check)
        if (!name || !email || !service) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }

        let originalText = 'Send Message';
        try {
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            originalText = submitBtn ? submitBtn.textContent : originalText;
            if (submitBtn) {
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
            }

            // Create email content
            const emailSubject = `New Inquiry from ${name} - ${serviceInfo[service]?.title || service}`;
            const emailBody = `\nHello Davidking,\n\nYou have received a new inquiry from your website:\n\nName: ${name}\nEmail: ${email}\nService: ${serviceInfo[service]?.title || service}\nMessage: ${message || 'No additional message provided'}\n\nPlease respond to ${email} as soon as possible.\n\nBest regards,\nThe Billion Dollar Hub Website`;

            // If EmailJS is configured, attempt to send via EmailJS
            if (isEmailJSConfigured()) {
                try {
                    if (typeof emailjs !== 'undefined' && emailjs && AI_CONFIG.emailjs.userId) {
                        try { emailjs.init(AI_CONFIG.emailjs.userId); } catch (e) { /* already initialized */ }
                        const templateParams = {
                            from_name: name,
                            from_email: email,
                            service_requested: serviceInfo[service]?.title || service,
                            message: message || '',
                            subject: emailSubject
                        };
                        await emailjs.send(AI_CONFIG.emailjs.serviceId, AI_CONFIG.emailjs.templateId, templateParams);
                        showNotification('✅ Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
                        contactForm.reset();
                    } else {
                        // fallback to options modal
                        showEmailOptions('ldavid226@gmail.com', emailSubject, emailBody, () => { contactForm.reset(); });
                    }
                } catch (err) {
                    console.error('EmailJS error', err);
                    showEmailOptions('ldavid226@gmail.com', emailSubject, emailBody, () => { contactForm.reset(); });
                }
            } else {
                // EmailJS not configured: show email options modal
                showEmailOptions('ldavid226@gmail.com', emailSubject, emailBody, () => { contactForm.reset(); });
            }
        } catch (error) {
            console.error('Email handling failed:', error);
            showNotification('📧 Please email ldavid226@gmail.com directly with your inquiry. Thank you!', 'info');
        } finally {
            // Reset button state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }
    });

    function isEmailJSConfigured() {
        const conf = AI_CONFIG && AI_CONFIG.emailjs;
        if (!conf) return false;
        if (!conf.userId || conf.userId.toLowerCase().includes('your') || !conf.serviceId || conf.serviceId.toLowerCase().includes('your') || !conf.templateId || conf.templateId.toLowerCase().includes('your')) {
            return false;
        }
        return true;
    }
}

// Enhanced Chat Functions
function toggleChat() {
    if (!chatWidget || !chatToggle) return;
    
    const isOpen = chatWidget.classList.contains('active');
    
    if (isOpen) {
        closeChat();
    } else {
        openChat();
    }
}

function openChat() {
    if (!chatWidget || !chatInput) return;
    
    chatWidget.classList.add('active');
    chatWidget.style.display = 'flex';
    chatInput.focus();
    
    // Add entrance animation
    chatWidget.style.animation = 'slideInUp 0.3s ease';
}

function closeChat() {
    if (!chatWidget) return;
    
    chatWidget.style.animation = 'slideDown 0.3s ease';
    setTimeout(() => {
        chatWidget.classList.remove('active');
        chatWidget.style.display = 'none';
    }, 300);
}

function sendChatMessage() {
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Show typing indicator
    simulateTyping();
    
    // Generate AI response
    setTimeout(() => {
        removeTyping();
        const aiResponse = generateAIResponse(message);
        addMessage(aiResponse, 'bot');
    }, 1500 + Math.random() * 1000);
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addMessage(content, type) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.innerHTML = `<p>${content}</p>`;
    
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    
    // Add entrance animation
    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        messageDiv.style.transition = 'all 0.3s ease';
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    }, 100);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function simulateTyping() {
    if (!chatMessages) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing';
    typingDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
    if (!chatMessages) return;
    
    const typingDiv = chatMessages.querySelector('.typing');
    if (typingDiv) {
        typingDiv.style.opacity = '0';
        typingDiv.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            if (typingDiv.parentElement) {
                typingDiv.parentElement.removeChild(typingDiv);
            }
        }, 300);
    }
}

// Utility Functions
function getRandomResponse(responses) {
    if (!responses || !Array.isArray(responses) || responses.length === 0) {
        return "I'd love to help you! Please tell me more about what you're looking for.";
    }
    return responses[Math.floor(Math.random() * responses.length)];
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simple extractor for email from arbitrary text
function extractEmail(text) {
    if (!text) return null;
    const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    return emailMatch ? emailMatch[0] : null;
}

// Very small heuristic to extract a name (first + last) from short phrases
function extractName(text) {
    if (!text) return null;
    // If the text contains an email, remove it first
    text = text.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/, '').trim();
    // If text is longer than 40 chars, don't treat as a name
    if (text.length === 0 || text.length > 40) return null;
    // If the text contains words like 'my name is', strip them
    text = text.replace(/my name is|i am|this is|it's|it is|i'm/gi, '').trim();
    // Keep only alphabetic chars, spaces, hyphens
    const cleaned = text.replace(/[^a-zA-Z\-\s\.]/g, '').trim();
    if (!cleaned) return null;
    // If there's at least one space, assume it's a first+last name
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length >= 1 && parts.length <= 4) {
        return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
    }
    return null;
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icon}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Add entrance animation
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        notification.style.transition = 'all 0.3s ease';
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.parentElement.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Navigation Functions
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function openCalendlyPrompt() {
    showNotification('To schedule a call, please use our booking system or contact us directly. Would you like to open our calendar?', 'info');
    setTimeout(() => {
        openCalendly();
    }, 2000);
}

// Service Selection
function selectService(serviceKey) {
    if (!serviceInfo[serviceKey]) return;
    
    const service = serviceInfo[serviceKey];
    const message = `I'm interested in ${service.title}. Can you tell me more about this service?`;
    
    // Open chat and send message
    openChat();
    setTimeout(() => {
        addMessage(message, 'user');
        simulateTyping();
        
        setTimeout(() => {
            removeTyping();
            const response = getRandomResponse(service.aiResponses);
            addMessage(response, 'bot');
            // Prompt for contact info to book a call
            conversationContext.awaitingContact = true;
            addMessage('If you\'d like to book a quick intro call, could you share your name and the best email to reach you?', 'bot');
        }, 1500);
    }, 500);
    
    // Add visual feedback
    const serviceCard = document.querySelector(`[data-service="${serviceKey}"]`);
    if (serviceCard) {
        serviceCard.style.transform = 'scale(0.95)';
        setTimeout(() => {
            serviceCard.style.transform = 'scale(1)';
        }, 150);
    }
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile Navigation
function initializeMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });
        
        // Close menu when clicking on links
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
            });
        });
    }
}

// Service Card Interactions
function initializeServiceCardInteractions() {
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Scroll Effects
function initializeScrollEffects() {
    let ticking = false;
    
    function handleScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                const navbar = document.querySelector('.navbar');
                if (navbar) {
                    if (window.scrollY > 100) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', handleScroll);
}

// Intersection Observer for Animations
function initializeIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.service-card, .feature, .step, .contact-method').forEach(el => {
        observer.observe(el);
    });
}

// Statistics Animation
function initializeStatisticsAnimation() {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
}

function animateStats() {
    document.querySelectorAll('.stat-number').forEach(stat => {
        const target = parseInt(stat.textContent);
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 30);
    });
}

// Enhanced Styles Injection
const enhancedStyles = `
    /* Notification System */
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--secondary-bg);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-md);
        padding: var(--spacing-md);
        box-shadow: var(--shadow-lg);
        backdrop-filter: blur(20px);
        z-index: 10000;
        max-width: 400px;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
    }
    
    .notification-icon {
        font-size: 1.2rem;
    }
    
    .notification-message {
        flex: 1;
        color: var(--text-primary);
        font-size: 0.9rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 50%;
        transition: var(--transition-fast);
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-primary);
    }
    
    .notification-success {
        border-color: #10b981;
        background: rgba(16, 185, 129, 0.1);
    }
    
    .notification-error {
        border-color: #ef4444;
        background: rgba(239, 68, 68, 0.1);
    }
    
    .notification-info {
        border-color: var(--accent-primary);
        background: rgba(0, 212, 255, 0.1);
    }
    
    /* Typing Indicator */
    .typing-indicator {
        display: flex;
        gap: 4px;
        padding: 8px 0;
    }
    
    .typing-indicator span {
        width: 8px;
        height: 8px;
        background: var(--accent-primary);
        border-radius: 50%;
        animation: typing 1.4s infinite ease-in-out;
    }
    
    .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
    .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes typing {
        0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
        40% { transform: scale(1); opacity: 1; }
    }
    
    /* Mobile Menu Active State */
    .nav-menu.active {
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
    }
    
    .nav-toggle.active .bar:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .nav-toggle.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active .bar:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    /* Animation Classes */
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    /* Navbar Scrolled State */
    .navbar.scrolled {
        background: rgba(10, 10, 15, 0.95);
        backdrop-filter: blur(20px);
        box-shadow: var(--shadow-md);
    }
    
    /* Body Scroll Prevention */
    body.nav-open {
        overflow: hidden;
    }

    /* Live banner */
    #liveNotificationContainer {
        position: fixed;
        left: 50%;
        transform: translateX(-50%);
        top: 16px;
        z-index: 12000;
        width: calc(100% - 32px);
        max-width: 1100px;
        pointer-events: auto;
    }
    .live-banner {
        background: linear-gradient(90deg,#ff4d4d,#ff7a7a);
        color: white;
        padding: 10px 14px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .live-banner .live-content { display:flex; gap:12px; align-items:center; }
    .live-badge { background: #fff; color: #d72626; padding:4px 8px; border-radius:4px; font-weight:700; }
    .live-message { font-weight:600; }
    .live-link { margin-left:8px; }
    .live-close { background:transparent; border:none; color:white; font-size:1rem; cursor:pointer; }

    /* Payment modal specific styles */
    .payment-modal .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 12010; }
    .payment-modal .modal-content { position: fixed; left:50%; top:50%; transform: translate(-50%,-50%); z-index:12011; background:var(--card-bg); padding:18px; border-radius:8px; width:min(520px, 92%); box-shadow:var(--shadow-xl); }
    .payment-modal .payment-actions { display:flex; gap:8px; margin-top:12px; }

    /* Email options modal */
    .email-options-modal .modal-overlay { position: fixed; inset:0; background: rgba(0,0,0,0.5); z-index:12010; }
    .email-options-modal .modal-content { position: fixed; left:50%; top:50%; transform: translate(-50%,-50%); z-index:12011; background:var(--card-bg); padding:18px; border-radius:8px; width:min(520px, 92%); box-shadow:var(--shadow-xl); }
    .email-options-modal .email-actions { display:flex; flex-direction:column; gap:8px; margin-top:8px; }
    .email-options-modal a.btn, .email-options-modal button.btn { padding:10px 12px; text-align:center; }
`;

// Inject enhanced styles
const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);

// Voice AI Functions
function initializeVoiceAI() {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        VOICE_CONFIG.recognition = new SpeechRecognition();
        
        // Configure recognition settings
        VOICE_CONFIG.recognition.continuous = false;
        VOICE_CONFIG.recognition.interimResults = false;
        VOICE_CONFIG.recognition.lang = 'en-US';
        
        // Set up event listeners
        VOICE_CONFIG.recognition.onstart = onVoiceStart;
        VOICE_CONFIG.recognition.onresult = onVoiceResult;
        VOICE_CONFIG.recognition.onerror = onVoiceError;
        VOICE_CONFIG.recognition.onend = onVoiceEnd;
        
        console.log('🎤 Voice AI initialized successfully!');
    } else {
        console.warn('Speech recognition not supported in this browser');
        showNotification('Voice AI is not supported in your browser. Please use Chrome or Edge.', 'error');
    }
}

/* Image Upscaler: simple, best-effort 8K (7680x4320) canvas upscale with optional tiling fallback
   - Provides `setupImageUpscaler()` to wire file input and button.
   - Uses high-quality drawImage with incremental upscales to preserve quality where possible.
   - Falls back to a lower-resolution upscale if the browser runs out of memory.
*/
function setupImageUpscaler() {
    const fileInput = document.getElementById('imageUploadInput');
    const upscaleBtn = document.getElementById('upscaleBtn');
    const profileImg = document.getElementById('profileImage');
    const progressEl = document.getElementById('upscaleProgress');
    const downloadLink = document.getElementById('downloadUpscaled');

    if (!fileInput || !upscaleBtn || !profileImg) return;

    let originalImage = null;
    let upscaledBlobUrl = null;

    fileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        profileImg.src = url;
        profileImg.style.display = 'block';
        upscaleBtn.disabled = false;
        originalImage = await loadImage(url);
        // revoke temporary object URL later when replaced
        if (upscaledBlobUrl) { URL.revokeObjectURL(upscaledBlobUrl); upscaledBlobUrl = null; }
    });

    upscaleBtn.addEventListener('click', async () => {
        if (!originalImage) return;
        upscaleBtn.disabled = true;
        progressEl.style.display = 'block';
        progressEl.textContent = 'Starting upscale...';

        try {
            // Target 8K size
            const targetWidth = 7680;
            const targetHeight = 4320;

            progressEl.textContent = 'Performing incremental upscale — this may take a while...';

            // Perform incremental upscale to reduce artifacts: double size steps until close to target
            let intermediate = originalImage;
            // compute an initial scale factor
            const scaleX = targetWidth / intermediate.width;
            const scaleY = targetHeight / intermediate.height;
            const scale = Math.min(scaleX, scaleY);

            // If original is larger than target, we'll downscale instead
            if (scale <= 1) {
                progressEl.textContent = 'Source is larger or equal to target — performing high-quality resize...';
                const blob = await resizeImageToCanvas(intermediate, targetWidth, targetHeight, progressEl);
                upscaledBlobUrl = URL.createObjectURL(blob);
                downloadLink.href = upscaledBlobUrl;
                downloadLink.download = 'profile-8k.jpg';
                downloadLink.style.display = 'inline-block';
                progressEl.textContent = 'Upscale complete.';
                upscaleBtn.disabled = false;
                return;
            }

            // If scale is moderate, do gradual doubling
            let current = intermediate;
            let currentW = current.width;
            let currentH = current.height;

            // While either dimension is less than target, upscale in steps (max x2 per step)
            while (currentW < targetWidth || currentH < targetHeight) {
                const nextW = Math.min(currentW * 2, targetWidth);
                const nextH = Math.min(currentH * 2, targetHeight);
                progressEl.textContent = `Upscaling to ${nextW}×${nextH}...`;
                const blob = await resizeImageToCanvas(current, nextW, nextH, progressEl);
                // load the blob back as image for next iteration
                const objUrl = URL.createObjectURL(blob);
                current = await loadImage(objUrl);
                URL.revokeObjectURL(objUrl);
                currentW = current.width;
                currentH = current.height;
                // yield to the event loop to keep UI responsive
                await new Promise(r => setTimeout(r, 40));
            }

            // Final pass to exact target (crop/letterbox centered)
            progressEl.textContent = `Finalizing to ${targetWidth}×${targetHeight}...`;
            const finalBlob = await resizeImageToCanvas(current, targetWidth, targetHeight, progressEl, true);
            upscaledBlobUrl = URL.createObjectURL(finalBlob);
            downloadLink.href = upscaledBlobUrl;
            downloadLink.download = 'profile-8k.jpg';
            downloadLink.style.display = 'inline-block';
            progressEl.textContent = 'Upscale complete. Click Download 8K to save the image.';
        } catch (err) {
            console.error('Upscale failed', err);
            progressEl.textContent = 'Upscale failed — your browser may be out of memory. Try a smaller source image or use a server-side tool.';
        } finally {
            upscaleBtn.disabled = false;
        }
    });

    // Helper: load image from URL into HTMLImageElement
    function loadImage(url) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = (e) => reject(e);
            img.src = url;
        });
    }

    // Helper: resize image to target using canvas; optional center-crop to exact dimensions
    async function resizeImageToCanvas(imageOrElement, targetW, targetH, progressEl, centerCrop = false) {
        // Create an offscreen canvas if supported for better performance
        const canvas = (typeof OffscreenCanvas !== 'undefined') ? new OffscreenCanvas(targetW, targetH) : document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;

        const ctx = canvas.getContext('2d');
        // High-quality settings
        try { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; } catch (e) { /* ignore */ }

        // Determine draw dimensions preserving aspect ratio
        const srcW = imageOrElement.width;
        const srcH = imageOrElement.height;
        const srcRatio = srcW / srcH;
        const tgtRatio = targetW / targetH;

        let drawW = targetW; let drawH = targetH; let offsetX = 0; let offsetY = 0;
        if (centerCrop) {
            // Fill and crop
            if (srcRatio > tgtRatio) {
                // source is wider: scale by height
                drawH = targetH;
                drawW = Math.round(targetH * srcRatio);
                offsetX = Math.round((targetW - drawW) / 2);
            } else {
                // source is taller: scale by width
                drawW = targetW;
                drawH = Math.round(targetW / srcRatio);
                offsetY = Math.round((targetH - drawH) / 2);
            }
        } else {
            // Fit inside
            if (srcRatio > tgtRatio) {
                drawW = targetW;
                drawH = Math.round(targetW / srcRatio);
                offsetY = Math.round((targetH - drawH) / 2);
            } else {
                drawH = targetH;
                drawW = Math.round(targetH * srcRatio);
                offsetX = Math.round((targetW - drawW) / 2);
            }
        }

        // Fill background with white to avoid transparency issues
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);

        // Draw the image
        try {
            ctx.drawImage(imageOrElement, offsetX, offsetY, drawW, drawH);
        } catch (e) {
            // If OffscreenCanvas was used, drawImage may not accept HTMLImageElement — fallback to a temporary canvas
            if (typeof OffscreenCanvas !== 'undefined') {
                const tmp = document.createElement('canvas'); tmp.width = imageOrElement.width; tmp.height = imageOrElement.height;
                const tctx = tmp.getContext('2d'); tctx.drawImage(imageOrElement, 0, 0);
                ctx.drawImage(tmp, 0, 0, imageOrElement.width, imageOrElement.height, offsetX, offsetY, drawW, drawH);
            } else {
                throw e;
            }
        }

        // Convert canvas to blob (JPEG, high quality)
        const blob = await new Promise((res) => {
            if (canvas instanceof OffscreenCanvas) {
                canvas.convertToBlob({ type: 'image/jpeg', quality: 0.92 }).then(res).catch(() => {
                    // Older browsers: draw to visible canvas
                    const g = document.createElement('canvas'); g.width = canvas.width; g.height = canvas.height;
                    const gctx = g.getContext('2d');
                    gctx.drawImage(canvas, 0, 0);
                    g.toBlob(res, 'image/jpeg', 0.92);
                });
            } else {
                canvas.toBlob(res, 'image/jpeg', 0.92);
            }
        });

        // Update preview if this is the final size
        if (targetW === 7680 || targetH === 4320) {
            try {
                const previewUrl = URL.createObjectURL(blob);
                profileImg.src = previewUrl;
                profileImg.style.maxWidth = '640px';
                // revoke after some time
                setTimeout(() => URL.revokeObjectURL(previewUrl), 120000);
            } catch (e) { /* ignore */ }
        }

        // Small pause
        await new Promise(r => setTimeout(r, 30));

        return blob;
    }
}

// Wire the upscaler after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    try { setupImageUpscaler(); } catch (e) { console.warn('Image upscaler init failed', e); }
});

// Floating music widget styles (appended to injected styles)
const floatingMusicStyles = `
    /* position the widget above the chat bubble (chat bubble is typically bottom-right) */
    .floating-music { position: fixed; right: 18px; bottom: 100px; z-index: 13000; }
    .fm-toggle { background:#111; color:#fff; border:none; width:56px; height:56px; border-radius:50%; font-size:22px; cursor:pointer; box-shadow:0 6px 18px rgba(0,0,0,0.35); transition: box-shadow 0.25s ease, transform 0.12s ease; }
    /* Continuous pulse + glow to attract attention */
    .fm-toggle.pulse { animation: fmPulse 1.8s infinite ease-in-out; }
    .fm-toggle.glow { box-shadow: 0 0 28px rgba(255,85,0,0.95), 0 8px 28px rgba(0,0,0,0.35); transform: translateY(-2px); }
    @keyframes fmPulse { 0% { transform: translateY(0) scale(1); box-shadow:0 6px 18px rgba(0,0,0,0.35);} 50% { transform: translateY(-3px) scale(1.04); box-shadow:0 0 40px rgba(255,120,40,0.95);} 100% { transform: translateY(0) scale(1); box-shadow:0 6px 18px rgba(0,0,0,0.35);} }
    .fm-panel { width:320px; max-width:calc(100vw - 40px); background:var(--card-bg); border-radius:12px; box-shadow:var(--shadow-xl); overflow:hidden; }
    .fm-header { display:flex; justify-content:space-between; align-items:center; padding:8px 10px; border-bottom:1px solid var(--border-color); }
    .fm-close { background:transparent; border:none; font-size:16px; cursor:pointer; }
    .fm-body { padding:10px; }
    .fm-btn { background: #ff5500; color: #fff; border: none; padding:8px 10px; border-radius:6px; cursor:pointer; font-weight:600; }
    .fm-btn:hover { filter:brightness(0.95); }
    .fm-link { color: var(--accent-primary); font-weight:600; text-decoration:none; }
    .fm-link:hover { text-decoration:underline; }
    @media (max-width:600px) { .fm-panel { width:92vw; right:4vw; bottom:80px; } }
`;

// Append floating music styles
const fmStyle = document.createElement('style'); fmStyle.textContent = floatingMusicStyles; document.head.appendChild(fmStyle);

// Floating music widget behavior
document.addEventListener('DOMContentLoaded', () => {
    const fmToggle = document.getElementById('fmToggle');
    const fmPanel = document.getElementById('fmPanel');
    const fmClose = document.getElementById('fmClose');
    const floating = document.getElementById('floatingMusic');
    if (!fmToggle || !fmPanel || !fmClose || !floating) return;

    fmToggle.addEventListener('click', () => {
        if (fmPanel.style.display === 'none' || fmPanel.style.display === '') {
            fmPanel.style.display = 'block';
            fmToggle.setAttribute('aria-label', 'Close music player');
            // when opened, un-pause or play SoundCloud via widget API
            try { if (scWidget) scWidget.play(); } catch(e){}
        } else {
            fmPanel.style.display = 'none';
            fmToggle.setAttribute('aria-label', 'Open music player');
        }
    });

    fmClose.addEventListener('click', () => {
        fmPanel.style.display = 'none';
        fmToggle.setAttribute('aria-label', 'Open music player');
    });

    // Make the floating widget draggable on desktop (simple implementation)
    let isDragging = false, startX = 0, startY = 0, origRight = 18, origBottom = 18;
    fmToggle.addEventListener('mousedown', (e) => {
        if (window.innerWidth < 600) return; // disable on small screens
        isDragging = true; startX = e.clientX; startY = e.clientY;
        const rect = floating.getBoundingClientRect();
        origRight = window.innerWidth - rect.right; origBottom = window.innerHeight - rect.bottom;
        document.body.style.userSelect = 'none';
    });
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = startX - e.clientX; const dy = e.clientY - startY;
        // update position
        floating.style.right = Math.max(8, origRight + dx) + 'px';
        floating.style.bottom = Math.max(8, origBottom + dy) + 'px';
    });
    window.addEventListener('mouseup', () => { isDragging = false; document.body.style.userSelect = 'auto'; });
});

// SoundCloud widget autoplay handling: create widget and try play; if blocked, show glow to prompt user
let scWidget = null;
// Ordered list of SoundCloud track IDs (or track URLs) to play, populated by fetchTopTracksWhenAvailable()
let scTopTracks = [];
let scCurrentIndex = 0;
document.addEventListener('DOMContentLoaded', () => {
    const scIframe = document.getElementById('scPlayer');
    const fmToggleEl = document.getElementById('fmToggle');
    if (!scIframe || !fmToggleEl) return;
    // Ensure the toggle pulses to attract attention continuously unless the user already interacted
    try {
        const interacted = localStorage.getItem('fmToggleInteracted') === '1';
        if (!interacted) fmToggleEl.classList.add('pulse');
    } catch(e){}
    try {
        scWidget = SC.Widget(scIframe);
        // Try to play automatically. Browsers likely block autoplay with sound; we attempt and if blocked, show glow.
        scWidget.bind(SC.Widget.Events.READY, function() {
            scWidget.play();
            // After ready, try to fetch and order top tracks if possible
            fetchTopTracksWhenAvailable().catch(err => console.warn('Top tracks fetch failed', err));
            // After short delay, check if playing
            setTimeout(async () => {
                try {
                    const state = await new Promise(res => scWidget.isPaused(function(paused){ res(!paused); }));
                    // If not playing, show glow to indicate user should interact
                    if (!state) fmToggleEl.classList.add('glow');
                } catch(e) {
                    fmToggleEl.classList.add('glow');
                }
            }, 800);
        });
    } catch (e) {
        // If widget API not available, fallback to showing glow
        fmToggleEl.classList.add('glow');
    }

    // When user interacts with toggle, remove glow
    fmToggleEl.addEventListener('click', () => {
        fmToggleEl.classList.remove('glow');
        fmToggleEl.classList.remove('pulse');
        try { localStorage.setItem('fmToggleInteracted', '1'); } catch(e){}
    });
    // Also treat keyboard Enter/Space as interaction for accessibility
    fmToggleEl.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
            fmToggleEl.classList.remove('glow');
            fmToggleEl.classList.remove('pulse');
            try { localStorage.setItem('fmToggleInteracted', '1'); } catch(e){}
        }
    });

        // Implement Play All and Skip
        const playAllBtn = document.getElementById('fmPlayAll');
        const skipBtn = document.getElementById('fmSkip');
        if (playAllBtn) {
            playAllBtn.addEventListener('click', async () => {
                try {
                    // If we have a top-tracks list, load the first track and play in order
                    if (scTopTracks && scTopTracks.length > 0) {
                        scCurrentIndex = 0;
                        loadAndPlaySCTrack(scTopTracks[scCurrentIndex]);
                    } else {
                        // Fallback: attempt to seek to 0 and play the embedded profile player
                        scWidget.seekTo(0);
                        scWidget.play();
                    }
                    // open the panel if closed
                    const panel = document.getElementById('fmPanel'); if (panel && panel.style.display === 'none') panel.style.display = 'block';
                } catch (e) { console.warn('Play All failed', e); }
            });
        }

        if (skipBtn) {
            skipBtn.addEventListener('click', async () => {
                try {
                    // If we have an ordered track list, advance to the next track and load it
                    if (scTopTracks && scTopTracks.length > 0) {
                        scCurrentIndex = (scCurrentIndex + 1) % scTopTracks.length;
                        loadAndPlaySCTrack(scTopTracks[scCurrentIndex]);
                    } else {
                        // Best-effort: advance by 30s in the current player
                        scWidget.getPosition(function(pos) {
                            scWidget.seekTo(pos + 30000);
                        });
                    }
                } catch (e) { console.warn('Skip failed', e); }
            });
        }
});

/**
 * Try to fetch the user's uploaded/tracks list from SoundCloud and build an array
 * ordered by playback_count (most popular first). Requires SOUND_CLOUD.clientId to be set.
 * If clientId is not set or the fetch fails, we silently skip and keep using the profile embed.
 */
async function fetchTopTracksWhenAvailable() {
    if (!SOUND_CLOUD.clientId) return;
    try {
        // Resolve the profile to user ID
        const resolveUrl = `https://api-v2.soundcloud.com/resolve?url=${encodeURIComponent(SOUND_CLOUD.profileUrl)}&client_id=${SOUND_CLOUD.clientId}`;
        const res = await fetch(resolveUrl);
        if (!res.ok) throw new Error('Profile resolve failed');
        const profile = await res.json();
        const userId = profile && profile.id;
        if (!userId) throw new Error('No user id');

        // Fetch tracks for the user (paginated). We'll fetch first 200 for practical purposes.
        const tracksUrl = `https://api-v2.soundcloud.com/users/${userId}/tracks?limit=200&client_id=${SOUND_CLOUD.clientId}`;
        const tRes = await fetch(tracksUrl);
        if (!tRes.ok) throw new Error('Tracks fetch failed');
        const tracks = await tRes.json();
        if (!Array.isArray(tracks) || tracks.length === 0) throw new Error('No tracks');

        // Sort by playback_count (most popular first). Some tracks have 'playback_count' or 'playback_count' nested
        scTopTracks = tracks.slice().sort((a,b) => (b.playback_count || b.playback_count || 0) - (a.playback_count || a.playback_count || 0)).map(t => t.permalink_url);

        // If we have tracks, wire the widget to advance to the next track when a track finishes
        if (scTopTracks.length > 0 && scWidget) {
            scWidget.bind(SC.Widget.Events.FINISH, function() {
                scCurrentIndex = (scCurrentIndex + 1) % scTopTracks.length;
                loadAndPlaySCTrack(scTopTracks[scCurrentIndex]);
            });

            // Choose which track to start with on this page load.
            // Prefer rotating through tracks using localStorage so visitors see different songs each load.
            try {
                const stored = localStorage.getItem('scLastIndex');
                let nextIndex = 0;
                if (stored !== null) {
                    const last = parseInt(stored, 10);
                    if (!isNaN(last) && last >= 0) {
                        nextIndex = (last + 1) % scTopTracks.length;
                    } else {
                        nextIndex = Math.floor(Math.random() * scTopTracks.length);
                    }
                } else {
                    // no stored index, pick a random one to start
                    nextIndex = Math.floor(Math.random() * scTopTracks.length);
                }
                scCurrentIndex = nextIndex;
                // persist the index so next load advances
                localStorage.setItem('scLastIndex', String(scCurrentIndex));
                // Load and play the selected track
                loadAndPlaySCTrack(scTopTracks[scCurrentIndex]);
            } catch (e) {
                console.warn('Error selecting initial SC track', e);
            }
        } else {
            // No track list available: attempt a random seek in the profile player to create variety
            if (scWidget) {
                try {
                    const randomMs = Math.floor(Math.random() * 120000); // random up to 2 minutes
                    scWidget.seekTo(randomMs);
                    scWidget.play();
                } catch (e) { /* ignore */ }
            }
        }
    } catch (e) {
        console.warn('fetchTopTracksWhenAvailable error', e);
    }
}

// Load a specific SoundCloud track URL into the widget (replace iframe src) and play
function loadAndPlaySCTrack(trackUrl) {
    if (!trackUrl) return;
    const scIframe = document.getElementById('scPlayer');
    if (!scIframe) return;
    try {
        // Use widget.load when available; this will replace the current track
        if (scWidget && typeof scWidget.load === 'function') {
            scWidget.load(trackUrl, { auto_play: true });
        } else {
            // Fallback: update iframe src directly with auto_play param
            const newSrc = `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%23ff5500&auto_play=true&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true`;
            scIframe.src = newSrc;
            // Recreate widget object after a short delay
            setTimeout(() => { try { scWidget = SC.Widget(scIframe); } catch(e){} }, 800);
        }
    } catch (e) { console.warn('loadAndPlaySCTrack error', e); }
}

function toggleVoiceAgent() {
    if (!voiceAgent) return;
    
    const isOpen = voiceAgent.style.display !== 'none';
    
    if (isOpen) {
        closeVoiceAgent();
    } else {
        openVoiceAgent();
    }
}

function openVoiceAgent() {
    if (!voiceAgent) return;
    
    voiceAgent.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    voiceAgent.style.animation = 'slideInUp 0.3s ease';
    
    // Update status
    updateVoiceStatus('Click the microphone to start talking');
}

function closeVoiceAgent() {
    if (!voiceAgent) return;
    
    // Stop any ongoing recording
    if (VOICE_CONFIG.isListening) {
        stopVoiceRecording();
    }
    
    // Stop any ongoing speech
    if (VOICE_CONFIG.speaking) {
        VOICE_CONFIG.synthesis.cancel();
    }
    
    voiceAgent.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function toggleVoiceRecording() {
    if (VOICE_CONFIG.isListening) {
        stopVoiceRecording();
    } else {
        startVoiceRecording();
    }
}

function startVoiceRecording() {
    if (!VOICE_CONFIG.recognition) {
        showNotification('Speech recognition not available', 'error');
        return;
    }
    
    try {
        VOICE_CONFIG.recognition.start();
        VOICE_CONFIG.isListening = true;
        
        // Update UI
        if (voiceMicBtn) {
            voiceMicBtn.classList.add('recording');
            voiceMicBtn.innerHTML = '<i class="fas fa-stop"></i>';
        }
        
        // Activate wave animation
        activateVoiceWaves();
        
        updateVoiceStatus('Listening... Speak now!');
        
    } catch (error) {
        console.error('Error starting voice recognition:', error);
        showNotification('Error starting voice recognition', 'error');
    }
}

function stopVoiceRecording() {
    if (VOICE_CONFIG.recognition && VOICE_CONFIG.isListening) {
        VOICE_CONFIG.recognition.stop();
    }
    
    VOICE_CONFIG.isListening = false;
    
    // Update UI
    if (voiceMicBtn) {
        voiceMicBtn.classList.remove('recording');
        voiceMicBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    }
    
    // Deactivate wave animation
    deactivateVoiceWaves();
    
    updateVoiceStatus('Processing your request...');
}

function onVoiceStart() {
    console.log('Voice recognition started');
    updateVoiceStatus('Listening... Speak now!');
}

function onVoiceResult(event) {
    const transcript = event.results[0][0].transcript;
    const confidence = event.results[0][0].confidence;
    
    console.log('Voice transcript:', transcript, 'Confidence:', confidence);
    
    // Add user transcript
    addVoiceTranscript('You: ' + transcript, 'user');
    
    // Generate AI response
    const aiResponse = generateAIResponse(transcript);
    
    // Add AI response to transcript
    addVoiceTranscript('AI: ' + aiResponse, 'ai');
    
    // Speak the response
    speakResponse(aiResponse);
    
    updateVoiceStatus('Response generated and spoken');
}

function onVoiceError(event) {
    console.error('Voice recognition error:', event.error);
    
    let errorMessage = 'Voice recognition error';
    switch (event.error) {
        case 'no-speech':
            errorMessage = 'No speech detected. Please try again.';
            break;
        case 'audio-capture':
            errorMessage = 'Microphone not found. Please check your microphone.';
            break;
        case 'not-allowed':
            errorMessage = 'Microphone access denied. Please allow microphone access.';
            break;
        default:
            errorMessage = 'Voice recognition error. Please try again.';
    }
    
    updateVoiceStatus(errorMessage);
    showNotification(errorMessage, 'error');
    
    // Reset UI
    if (voiceMicBtn) {
        voiceMicBtn.classList.remove('recording');
        voiceMicBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    }
    deactivateVoiceWaves();
}

function onVoiceEnd() {
    console.log('Voice recognition ended');
    VOICE_CONFIG.isListening = false;
    
    // Reset UI
    if (voiceMicBtn) {
        voiceMicBtn.classList.remove('recording');
        voiceMicBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    }
    deactivateVoiceWaves();
    
    updateVoiceStatus('Click the microphone to start talking');
}

function speakResponse(text) {
    if (!VOICE_CONFIG.synthesis) {
        console.warn('Speech synthesis not supported');
        return;
    }
    
    // Cancel any ongoing speech
    VOICE_CONFIG.synthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings
    utterance.rate = VOICE_CONFIG.voiceSettings.rate;
    utterance.pitch = VOICE_CONFIG.voiceSettings.pitch;
    utterance.volume = VOICE_CONFIG.voiceSettings.volume;
    
    // Try to use a good voice
    const voices = VOICE_CONFIG.synthesis.getVoices();
    const preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && 
        (voice.name.includes('Google') || voice.name.includes('Natural'))
    );
    
    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }
    
    // Set up event handlers
    utterance.onstart = () => {
        VOICE_CONFIG.speaking = true;
        updateVoiceStatus('Speaking response...');
    };
    
    utterance.onend = () => {
        VOICE_CONFIG.speaking = false;
        updateVoiceStatus('Click the microphone to start talking');
    };
    
    utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        VOICE_CONFIG.speaking = false;
        updateVoiceStatus('Error speaking response');
    };
    
    // Speak the response
    VOICE_CONFIG.synthesis.speak(utterance);
}

function addVoiceTranscript(text, type) {
    if (!voiceTranscript) return;
    
    const transcriptDiv = document.createElement('div');
    transcriptDiv.className = type;
    transcriptDiv.textContent = text;
    
    voiceTranscript.appendChild(transcriptDiv);
    
    // Scroll to bottom
    voiceTranscript.scrollTop = voiceTranscript.scrollHeight;
    
    // Auto-remove old transcripts (keep last 10)
    const transcripts = voiceTranscript.querySelectorAll('div');
    if (transcripts.length > 10) {
        transcripts[0].remove();
    }
}

function updateVoiceStatus(message) {
    if (voiceStatusText) {
        voiceStatusText.textContent = message;
    }
}

function activateVoiceWaves() {
    const waves = document.querySelectorAll('.wave');
    waves.forEach(wave => wave.classList.add('active'));
}

function deactivateVoiceWaves() {
    const waves = document.querySelectorAll('.wave');
    waves.forEach(wave => wave.classList.remove('active'));
}

// Loading animation
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);

// Phone Scheduling Function
function schedulePhoneCall() {
    const modal = document.createElement('div');
    modal.className = 'appointment-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeAppointmentModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Schedule a Phone Call</h3>
                <button class="modal-close" onclick="closeAppointmentModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>Let's connect over the phone! Choose your preferred option:</p>
                
                <div class="appointment-options">
                    <div class="option-card" onclick="openCalendlyFor('15min')">
                        <h4>Quick Chat (15 min)</h4>
                        <p>Free consultation to discuss your goals</p>
                        <span class="option-badge">FREE</span>
                    </div>
                    
                    <div class="option-card" onclick="confirmPhoneCall('30min')">
                        <h4>Strategy Session (30 min)</h4>
                        <p>Detailed planning and goal setting</p>
                        <span class="option-badge">$97</span>
                    </div>
                    
                    <div class="option-card" onclick="confirmPhoneCall('60min')">
                        <h4>Deep Dive (60 min)</h4>
                        <p>Comprehensive consultation and action plan</p>
                        <span class="option-badge">$197</span>
                    </div>
                </div>
                
                <div class="contact-info">
                    <p><strong>Or contact us directly:</strong></p>
                    <p>📧 Email: ldavid226@gmail.com</p>
                    <p>📱 WhatsApp: +1 (803) 233-5655</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function confirmPhoneCall(duration) {
    closeAppointmentModal();
    
    const messages = {
        '15min': 'Perfect! I\'ll open the calendar so you can book a free 15-minute consultation now.',
        '30min': 'Excellent choice! I\'ll send you details for your 30-minute phone strategy session. Look for an email from us!',
        '60min': 'Fantastic! I\'ll prepare a comprehensive phone consultation for you. You\'ll receive an email with all the details!'
    };
    
    if (duration === '15min') {
        // Open Calendly directly for free 15min option
        const url = (typeof AI_CONFIG !== 'undefined' && AI_CONFIG.calendly && AI_CONFIG.calendly.url) ? AI_CONFIG.calendly.url : 'https://calendly.com/davidkinghub';
        showNotification(messages[duration], 'success');
        setTimeout(() => { window.open(url, '_blank'); }, 400);
        return;
    }

    // Paid phone sessions: require payment via payment modal
    if (duration === '30min' || duration === '60min') {
        const amount = duration === '30min' ? 97 : 197;
        showPaymentModal(amount, PAYMENTS.links[duration], function onPaid() {
            showNotification(messages[duration], 'success');
            setTimeout(() => {
                showNotification('📧 Phone consultation invitation sent to your email!', 'info');
            }, 2000);
        });
        return;
    }

    showNotification(messages[duration], 'success');
    // Simulate sending email for paid sessions
    setTimeout(() => {
        showNotification('📧 Phone consultation invitation sent to your email!', 'info');
    }, 2000);
}

function openCalendlyFor(slot) {
    // For now, all slots open the same Calendly URL — Calendly page should present available event types
    const url = (typeof AI_CONFIG !== 'undefined' && AI_CONFIG.calendly && AI_CONFIG.calendly.url) ? AI_CONFIG.calendly.url : 'https://calendly.com/davidkinghub';
    openCalendly(); // show modal
    setTimeout(() => {
        // also open Calendly in new tab for direct booking
        window.open(url, '_blank');
    }, 400);
}

// Payment modal: opens a hosted payment link and calls onSuccess when user confirms payment
function showPaymentModal(amount, paymentLink, onSuccess) {
    // create modal
    const modal = document.createElement('div');
    modal.className = 'payment-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closePaymentModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Complete Payment</h3>
                <button class="modal-close" onclick="closePaymentModal()"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <p>Please complete your payment to confirm this consultation.</p>
                <p><strong>Amount:</strong> $${amount} USD</p>
                <div class="payment-actions">
                    <a class="btn btn-primary" href="${paymentLink}" target="_blank" rel="noopener noreferrer">Pay Now</a>
                    <button class="btn btn-secondary" id="paymentConfirmBtn">I've Paid</button>
                    <button class="btn" id="paymentCancelBtn">Cancel</button>
                </div>
                <p class="payment-note">After completing payment, click "I've Paid" to receive your booking confirmation.</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    setTimeout(() => modal.classList.add('active'), 10);

    // Wire buttons
    const confirmBtn = modal.querySelector('#paymentConfirmBtn');
    const cancelBtn = modal.querySelector('#paymentCancelBtn');

    const cleanup = () => {
        if (modal.parentElement) {
            modal.classList.remove('active');
            setTimeout(() => {
                if (modal.parentElement) document.body.removeChild(modal);
                document.body.style.overflow = 'auto';
            }, 300);
        }
    };

    confirmBtn.addEventListener('click', async () => {
        // If Stripe publishable key is configured, attempt to create a Checkout session via server
        if (STRIPE && STRIPE.publishableKey && !STRIPE.publishableKey.includes('YOUR_')) {
            try {
                // Show loader
                confirmBtn.disabled = true;
                confirmBtn.textContent = 'Processing...';

                // Determine price id from mapping (attempt to infer from paymentLink param)
                // Caller should pass proper mapping in STRIPE.priceMap
                let priceId = null;
                if (paymentLink && paymentLink.includes('30min')) priceId = STRIPE.priceMap['30min'];
                if (paymentLink && paymentLink.includes('60min')) priceId = STRIPE.priceMap['60min'];
                // fallback: try priceMap by amount
                if (!priceId) {
                    priceId = amount === 97 ? STRIPE.priceMap['30min'] : amount === 197 ? STRIPE.priceMap['60min'] : null;
                }

                if (!priceId) {
                    throw new Error('Stripe price ID not configured for this product. Set STRIPE.priceMap in script.js');
                }

                // Create checkout session via server
                const resp = await fetch(STRIPE.sessionEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ priceId })
                });

                const data = await resp.json();
                if (!data || !data.id) throw new Error(data && data.error ? data.error : 'No session id returned');

                // Redirect to Checkout
                const stripeClient = Stripe(STRIPE.publishableKey);
                const { error } = await stripeClient.redirectToCheckout({ sessionId: data.id });
                if (error) throw error;

                // If redirect doesn't happen immediately, fallback to onSuccess after a short delay
                setTimeout(() => {
                    cleanup();
                    if (typeof onSuccess === 'function') setTimeout(onSuccess, 700);
                }, 1500);
                return;
            } catch (err) {
                console.error('Stripe checkout error', err);
                showNotification('Stripe checkout failed: ' + (err.message || err), 'error');
                confirmBtn.disabled = false;
                confirmBtn.textContent = "I've Paid";
                return;
            }
        }

        // Legacy flow: user clicked "I've Paid" after using external hosted link
        cleanup();
        showNotification('Thanks — payment noted. Finalizing your booking...', 'success');
        if (typeof onSuccess === 'function') {
            // small delay to let UI settle
            setTimeout(onSuccess, 700);
        }
    });

    cancelBtn.addEventListener('click', () => {
        cleanup();
        showNotification('Payment cancelled. Your booking was not completed.', 'error');
    });
}

function closePaymentModal() {
    const modal = document.querySelector('.payment-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            if (modal.parentElement) document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Open WhatsApp Web on desktop or SMS on mobile to text the number; fallback copies number to clipboard
function textMe(event) {
    event.preventDefault();
    const phone = '+18032335655';
    const formatted = '(803) 233-5655';
    const isMobile = /Mobi|Android/i.test(navigator.userAgent);

    if (isMobile) {
        // Use sms: link on mobile
        window.location.href = `sms:${phone}`;
        return;
    }

    // Desktop: try WhatsApp Web
    const waUrl = `https://wa.me/${phone.replace(/[^0-9]/g, '')}`;
    try {
        window.open(waUrl, '_blank');
    } catch (e) {
        // fallback: copy to clipboard
        navigator.clipboard.writeText(formatted).then(() => {
            showNotification('Phone number copied to clipboard. You can paste it into WhatsApp or your messaging app.', 'info');
        }).catch(() => {
            showNotification('Please text: ' + formatted, 'info');
        });
    }
}

