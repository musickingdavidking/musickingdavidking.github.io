// Billion Dollar Hub - Enhanced Interactive JavaScript

// DOM Elements with error handling
let chatWidget, chatToggle, chatMessages, chatInput, contactForm;

// Enhanced State Management
let isChatOpen = false;
let selectedService = null;
let isScrolling = false;
let lastScrollTop = 0;

// Enhanced Service Information Database
const serviceInfo = {
    faith: {
        name: "Faith & Ministry",
        description: "Spiritual guidance and Kingdom-centered coaching",
        icon: "fas fa-dove",
        color: "#10b981",
        responses: [
            "I'd love to help you on your faith journey! What specific area of spiritual growth are you looking to explore?",
            "Whether you're seeking discipleship, prayer guidance, or Kingdom-centered coaching, I'm here to serve you.",
            "Let me connect you with Davidking for personalized spiritual guidance and ministry support."
        ]
    },
    music: {
        name: "Music & Content",
        description: "Collaboration, mixing, and content creation",
        icon: "fas fa-music",
        color: "#8b5cf6",
        responses: [
            "Music is such a powerful way to share your message! What type of collaboration are you looking for?",
            "From mixing and mastering to features and content creation, we can help elevate your sound.",
            "I'll connect you with Davidking to discuss your music project and creative vision."
        ]
    },
    insurance: {
        name: "Insurance & Protection",
        description: "Life insurance and family protection",
        icon: "fas fa-shield-alt",
        color: "#3b82f6",
        responses: [
            "Protecting your family's future is so important! What type of coverage are you looking for?",
            "We offer life insurance, mortgage protection, and home security solutions.",
            "Let me schedule a consultation with Davidking to review your protection needs."
        ]
    },
    fitness: {
        name: "Fitness & Health",
        description: "Online training and wellness programs",
        icon: "fas fa-dumbbell",
        color: "#f59e0b",
        responses: [
            "Transform your body, mind, and spirit! What are your fitness goals?",
            "Our online training programs are designed to fit your lifestyle and schedule.",
            "I'll connect you with Davidking to create a personalized fitness plan."
        ]
    },
    coaching: {
        name: "Coaching & Mentoring",
        description: "Life coaching and business consulting",
        icon: "fas fa-users",
        color: "#ec4899",
        responses: [
            "Ready to accelerate your growth? What area of life or business do you want to focus on?",
            "From life coaching to business consulting, we help you unlock your potential.",
            "Let me schedule a discovery call with Davidking to explore your goals."
        ]
    },
    web: {
        name: "Web Development",
        description: "Custom websites and digital presence",
        icon: "fas fa-globe",
        color: "#06b6d4",
        responses: [
            "Your digital presence matters! What type of website do you need?",
            "We create custom websites that capture your vision and drive results.",
            "I'll connect you with Davidking to discuss your web development project."
        ]
    },
    speaking: {
        name: "Public Speaking",
        description: "Inspirational speaking engagements",
        icon: "fas fa-microphone",
        color: "#ef4444",
        responses: [
            "Ready to inspire and move audiences? What type of event are you planning?",
            "Davidking delivers powerful, Kingdom-centered messages that create lasting impact.",
            "Let me help you book Davidking for your next speaking engagement."
        ]
    },
    content: {
        name: "Content Creation",
        description: "AI-powered content and social media",
        icon: "fas fa-video",
        color: "#84cc16",
        responses: [
            "Let's amplify your message! What type of content do you need help with?",
            "Our AI-powered content creation includes editing, captions, and social media management.",
            "I'll connect you with Davidking to discuss your content strategy."
        ]
    },
    support: {
        name: "Support Services",
        description: "Ticket to Work and specialized assistance",
        icon: "fas fa-hands-helping",
        color: "#6366f1",
        responses: [
            "Everyone deserves support! How can we help you or someone you know?",
            "We provide specialized assistance including Ticket to Work support.",
            "Let me connect you with the right resources and support services."
        ]
    }
};

// Enhanced AI Chat Responses
const aiResponses = {
    greetings: [
        "Hello! I'm your AI assistant from The Billion Dollar Hub. How can I serve you today?",
        "Welcome to The Billion Dollar Hub! I'm here to help you find the perfect service. What brings you here?",
        "Hi there! I'm excited to help you explore our Kingdom-centered services. What can I assist you with?"
    ],
    general: [
        "That's a great question! Let me help you find the right service for your needs.",
        "I'd be happy to guide you through our services. What specific area are you interested in?",
        "Wonderful! Let me connect you with the perfect solution for your situation."
    ],
    followUp: [
        "Is there anything specific about this service you'd like to know more about?",
        "Would you like me to connect you with Davidking for a personalized consultation?",
        "I can help you get started right away. What's the best way to reach you?"
    ]
};

// Enhanced Utility Functions
function getRandomResponse(responses) {
    if (!responses || !Array.isArray(responses) || responses.length === 0) {
        return "I'd be happy to help you! How can I serve you today?";
    }
    return responses[Math.floor(Math.random() * responses.length)];
}

function addMessage(content, isUser = false, serviceType = null) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    if (serviceType && serviceInfo[serviceType]) {
        messageContent.style.borderLeft = `4px solid ${serviceInfo[serviceType].color}`;
    }
    
    messageContent.innerHTML = `<p>${content}</p>`;
    
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    
    // Enhanced scroll behavior
    setTimeout(() => {
        if (chatMessages) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }, 100);
    
    // Add typing indicator for bot messages
    if (!isUser) {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(10px)';
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 100);
    }
}

function simulateTyping() {
    if (!chatMessages) return null;
    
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
    return typingDiv;
}

function removeTyping(typingDiv) {
    if (typingDiv && typingDiv.parentElement) {
        typingDiv.style.opacity = '0';
        typingDiv.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            if (typingDiv.parentElement) {
                typingDiv.remove();
            }
        }, 300);
    }
}

// Enhanced Chat Functions
function toggleChat() {
    if (!chatWidget || !chatToggle) return;
    
    isChatOpen = !isChatOpen;
    if (isChatOpen) {
        chatWidget.classList.add('active');
        chatToggle.style.display = 'none';
        if (chatInput) {
            chatInput.focus();
        }
        
        // Add entrance animation
        chatWidget.style.transform = 'translateY(20px) scale(0.95)';
        setTimeout(() => {
            chatWidget.style.transition = 'all 0.3s ease';
            chatWidget.style.transform = 'translateY(0) scale(1)';
        }, 50);
    } else {
        chatWidget.style.transform = 'translateY(20px) scale(0.95)';
        setTimeout(() => {
            chatWidget.classList.remove('active');
            chatToggle.style.display = 'block';
        }, 300);
    }
}

function openChat() {
    if (!isChatOpen) {
        toggleChat();
    }
}

function closeChat() {
    if (isChatOpen) {
        toggleChat();
    }
}

function sendChatMessage() {
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, true);
    chatInput.value = '';
    
    // Simulate AI thinking
    const typingDiv = simulateTyping();
    
    setTimeout(() => {
        removeTyping(typingDiv);
        
        // Generate AI response
        const response = generateAIResponse(message);
        addMessage(response, false, selectedService);
    }, 1500 + Math.random() * 1000);
}

function generateAIResponse(message) {
    if (!message) return "I'd be happy to help you! How can I serve you today?";
    
    const lowerMessage = message.toLowerCase();
    
    // Check for service-specific keywords
    for (const [serviceKey, service] of Object.entries(serviceInfo)) {
        const keywords = serviceKey === 'faith' ? ['faith', 'spiritual', 'ministry', 'church', 'god', 'jesus', 'prayer', 'bible'] :
                        serviceKey === 'music' ? ['music', 'song', 'mixing', 'collaboration', 'feature', 'recording', 'studio'] :
                        serviceKey === 'insurance' ? ['insurance', 'protection', 'life insurance', 'family', 'secure', 'coverage'] :
                        serviceKey === 'fitness' ? ['fitness', 'workout', 'health', 'training', 'exercise', 'gym', 'weight'] :
                        serviceKey === 'coaching' ? ['coaching', 'mentoring', 'consulting', 'business', 'life coach', 'advice'] :
                        serviceKey === 'web' ? ['website', 'web', 'digital', 'online', 'presence', 'site', 'development'] :
                        serviceKey === 'speaking' ? ['speaking', 'speech', 'event', 'presentation', 'talk', 'speaker'] :
                        serviceKey === 'content' ? ['content', 'video', 'social media', 'editing', 'post', 'youtube', 'tiktok'] :
                        serviceKey === 'support' ? ['support', 'help', 'assistance', 'ticket to work', 'disability', 'aid'] : [];
        
        if (keywords.some(keyword => lowerMessage.includes(keyword))) {
            selectedService = serviceKey;
            return getRandomResponse(service.responses);
        }
    }
    
    // Check for greetings
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return getRandomResponse(aiResponses.greetings);
    }
    
    // Check for general questions
    if (lowerMessage.includes('what') || lowerMessage.includes('how') || lowerMessage.includes('can you')) {
        return getRandomResponse(aiResponses.general);
    }
    
    // Default response
    return "I'd love to help you! Could you tell me more about what you're looking for? I can assist with faith & ministry, music & content, insurance & protection, fitness & health, coaching & mentoring, web development, public speaking, content creation, or support services.";
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// Enhanced Service Selection
function selectService(serviceKey) {
    if (!serviceInfo[serviceKey]) return;
    
    selectedService = serviceKey;
    const service = serviceInfo[serviceKey];
    
    // Add visual feedback
    const serviceCard = document.querySelector(`[data-service="${serviceKey}"]`);
    if (serviceCard) {
        serviceCard.style.transform = 'scale(0.95)';
        setTimeout(() => {
            serviceCard.style.transform = 'scale(1)';
        }, 150);
    }
    
    // Open chat if not already open
    if (!isChatOpen) {
        openChat();
    }
    
    // Add service selection message
    setTimeout(() => {
        addMessage(`I'm interested in ${service.name} - ${service.description}.`, true);
    }, 500);
    
    // Generate AI response
    setTimeout(() => {
        const typingDiv = simulateTyping();
        setTimeout(() => {
            removeTyping(typingDiv);
            addMessage(getRandomResponse(service.responses), false, serviceKey);
        }, 1500);
    }, 1000);
}

// Enhanced Navigation Functions
function scrollToServices() {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        servicesSection.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

function sendEmail() {
    const subject = encodeURIComponent('Inquiry from The Billion Dollar Hub');
    const body = encodeURIComponent('Hello Davidking,\n\nI found you through The Billion Dollar Hub and would like to learn more about your services.\n\nBest regards,');
    window.open(`mailto:davidking@billiondollarhub.com?subject=${subject}&body=${body}`);
}

function scheduleCall() {
    // Enhanced scheduling function
    const modal = document.createElement('div');
    modal.className = 'schedule-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Schedule Your Consultation</h3>
                <button class="modal-close" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="modal-body">
                <p>Thank you for your interest! Davidking will contact you within 24 hours to schedule your consultation call.</p>
                <div class="contact-info">
                    <p><strong>Email:</strong> davidking@billiondollarhub.com</p>
                    <p><strong>Response Time:</strong> Within 24 hours</p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (modal.parentElement) {
            modal.remove();
        }
    }, 5000);
}

// Enhanced Form Handling
function initializeFormHandling() {
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Enhanced validation
            if (!data.name || !data.email || !data.service) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Thank you for your message! Davidking will get back to you within 24 hours.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Enhanced Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Enhanced Smooth Scrolling
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Enhanced Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Enhanced Scroll Effects
function handleScroll() {
    const scrolled = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        // Navbar background effect
        if (scrolled > 100) {
            navbar.style.background = 'rgba(15, 15, 35, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 15, 35, 0.95)';
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
        }
    }
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    // Service nodes parallax
    const serviceNodes = document.querySelectorAll('.service-node');
    serviceNodes.forEach((node, index) => {
        const rate = scrolled * (0.1 + index * 0.02);
        node.style.transform = `translateY(${rate}px)`;
    });
    
    lastScrollTop = scrolled;
}

// Enhanced Mobile Navigation
function initializeMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// Enhanced Service Card Interactions
function initializeServiceCardInteractions() {
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Enhanced Statistics Animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const text = stat.textContent;
        const target = parseInt(text.replace(/[^\d]/g, ''));
        if (isNaN(target)) return;
        
        const increment = target / 50;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = text.includes('$') ? 
                `$${Math.floor(current)}K+` : 
                text.includes('∞') ? '∞' : 
                `${Math.floor(current)}%`;
        }, 30);
    });
}

// Enhanced CSS Injections
const enhancedStyles = `
    .schedule-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
    }
    
    .modal-content {
        background: var(--primary-color);
        border-radius: var(--border-radius);
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: var(--shadow-xl);
        animation: slideInUp 0.3s ease;
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    }
    
    .modal-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: var(--transition);
    }
    
    .modal-close:hover {
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-primary);
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-color);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: var(--border-radius);
        padding: 1rem 1.5rem;
        display: flex;
        align-items: center;
        gap: 1rem;
        box-shadow: var(--shadow-lg);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    }
    
    .notification-success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification-error {
        border-left: 4px solid var(--error-color);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex: 1;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
    
    .notification-success .notification-content i {
        color: var(--success-color);
    }
    
    .notification-error .notification-content i {
        color: var(--error-color);
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        font-size: 1.2rem;
        padding: 0.25rem;
        border-radius: 50%;
        transition: var(--transition);
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-primary);
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .service-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .service-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .step {
        opacity: 0;
        transform: translateX(-30px);
        transition: all 0.6s ease;
    }
    
    .step.animate-in {
        opacity: 1;
        transform: translateX(0);
    }
    
    .stat {
        opacity: 0;
        transform: scale(0.8);
        transition: all 0.6s ease;
    }
    
    .stat.animate-in {
        opacity: 1;
        transform: scale(1);
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .typing-indicator {
        display: flex;
        gap: 4px;
        padding: 8px 12px;
    }
    
    .typing-indicator span {
        width: 8px;
        height: 8px;
        background: var(--accent-color);
        border-radius: 50%;
        animation: typing 1.4s infinite ease-in-out;
    }
    
    .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
    .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
    
    @keyframes typing {
        0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
        }
        40% {
            transform: scale(1);
            opacity: 1;
        }
    }
    
    .nav-menu.active {
        display: flex;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--primary-color);
        flex-direction: column;
        padding: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        animation: slideDown 0.3s ease;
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
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements with error handling
    chatWidget = document.getElementById('chatWidget');
    chatToggle = document.getElementById('chatToggle');
    chatMessages = document.getElementById('chatMessages');
    chatInput = document.getElementById('chatInput');
    contactForm = document.getElementById('contactForm');
    
    console.log('🚀 The Billion Dollar Hub is ready to serve!');
    
    // Add enhanced styles
    const style = document.createElement('style');
    style.textContent = enhancedStyles;
    document.head.appendChild(style);
    
    // Add some personality to the console
    console.log('%c👑 Welcome to The Billion Dollar Hub!', 'color: #ffd700; font-size: 20px; font-weight: bold;');
    console.log('%cWhere technology meets Kingdom purpose.', 'color: #b8b8b8; font-size: 14px;');
    
    // Initialize all features
    initializeFormHandling();
    initializeSmoothScrolling();
    initializeMobileNavigation();
    initializeServiceCardInteractions();
    
    // Observe elements for animation
    document.querySelectorAll('.service-card, .step, .stat').forEach(el => {
        observer.observe(el);
    });
    
    // Add scroll event listener with throttling
    let ticking = false;
    function updateScroll() {
        handleScroll();
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScroll);
            ticking = true;
        }
    });
    
    // Animate stats when they come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Enhanced auto-chat notification
    setTimeout(() => {
        if (!isChatOpen && !document.querySelector('.chat-widget.active')) {
            const notification = document.createElement('div');
            notification.className = 'notification notification-info';
            notification.innerHTML = `
                <div class="notification-content">
                    <i class="fas fa-comments"></i>
                    <span>Need help? I'm here to serve! 👋</span>
                </div>
                <button class="notification-close" onclick="this.parentElement.remove()">×</button>
                <button onclick="this.parentElement.remove(); openChat();" style="margin-left: 1rem; padding: 0.5rem 1rem; background: var(--accent-color); color: var(--text-dark); border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">Chat Now</button>
            `;
            document.body.appendChild(notification);
            
            // Auto-remove after 8 seconds
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 8000);
        }
    }, 10000);
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

