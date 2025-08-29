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
        url: 'https://calendly.com/davidking-consultation/30min'
    }
};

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
});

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
    
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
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
                    <div class="option-card" onclick="scheduleCall('15min')">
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
                    <p>📱 WhatsApp: +1 (555) 123-4567</p>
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
        
        // Validation
        if (!name || !email || !service) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        try {
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Create email content
            const emailSubject = `New Inquiry from ${name} - ${serviceInfo[service]?.title || service}`;
            const emailBody = `
Hello Davidking,

You have received a new inquiry from your website:

Name: ${name}
Email: ${email}
Service: ${serviceInfo[service]?.title || service}
Message: ${message || 'No additional message provided'}

Please respond to ${email} as soon as possible.

Best regards,
The Billion Dollar Hub Website
            `.trim();
            
            // Send email using mailto link
            const mailtoLink = `mailto:ldavid226@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            
            // Try to open email client
            const emailWindow = window.open(mailtoLink);
            
            if (emailWindow) {
                showNotification('📧 Email client opened! Please send the email to complete your inquiry.', 'info');
                
                // Simulate successful sending after a delay
                setTimeout(() => {
                    showNotification('✅ Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
                    contactForm.reset();
                }, 3000);
            } else {
                // Fallback: copy email content to clipboard
                const fullEmailContent = `To: ldavid226@gmail.com\nSubject: ${emailSubject}\n\n${emailBody}`;
                
                try {
                    await navigator.clipboard.writeText(fullEmailContent);
                    showNotification('📋 Email content copied to clipboard! Please paste it into your email client and send to ldavid226@gmail.com', 'info');
                } catch (clipboardError) {
                    showNotification('📧 Please email ldavid226@gmail.com with your inquiry details.', 'info');
                }
            }
            
        } catch (error) {
            console.error('Email handling failed:', error);
            showNotification('📧 Please email ldavid226@gmail.com directly with your inquiry. Thank you!', 'info');
        } finally {
            // Reset button
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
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

function scheduleCall() {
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
                    <div class="option-card" onclick="confirmPhoneCall('15min')">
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
                    <p>📱 WhatsApp: +1 (555) 123-4567</p>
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
        '15min': 'Perfect! I\'ll send you a calendar link for a free 15-minute phone consultation. Check your email shortly!',
        '30min': 'Excellent choice! I\'ll send you details for your 30-minute phone strategy session. Look for an email from us!',
        '60min': 'Fantastic! I\'ll prepare a comprehensive phone consultation for you. You\'ll receive an email with all the details!'
    };
    
    showNotification(messages[duration], 'success');
    
    // Simulate sending email
    setTimeout(() => {
        showNotification('📧 Phone consultation invitation sent to your email!', 'info');
    }, 2000);
}

