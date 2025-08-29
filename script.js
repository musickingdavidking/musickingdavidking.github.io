// Billion Dollar Hub - Interactive JavaScript

// DOM Elements
const chatWidget = document.getElementById('chatWidget');
const chatToggle = document.getElementById('chatToggle');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const contactForm = document.getElementById('contactForm');

// Chat State
let isChatOpen = false;
let selectedService = null;

// Service Information Database
const serviceInfo = {
    faith: {
        name: "Faith & Ministry",
        description: "Spiritual guidance and Kingdom-centered coaching",
        responses: [
            "I'd love to help you on your faith journey! What specific area of spiritual growth are you looking to explore?",
            "Whether you're seeking discipleship, prayer guidance, or Kingdom-centered coaching, I'm here to serve you.",
            "Let me connect you with Davidking for personalized spiritual guidance and ministry support."
        ]
    },
    music: {
        name: "Music & Content",
        description: "Collaboration, mixing, and content creation",
        responses: [
            "Music is such a powerful way to share your message! What type of collaboration are you looking for?",
            "From mixing and mastering to features and content creation, we can help elevate your sound.",
            "I'll connect you with Davidking to discuss your music project and creative vision."
        ]
    },
    insurance: {
        name: "Insurance & Protection",
        description: "Life insurance and family protection",
        responses: [
            "Protecting your family's future is so important! What type of coverage are you looking for?",
            "We offer life insurance, mortgage protection, and home security solutions.",
            "Let me schedule a consultation with Davidking to review your protection needs."
        ]
    },
    fitness: {
        name: "Fitness & Health",
        description: "Online training and wellness programs",
        responses: [
            "Transform your body, mind, and spirit! What are your fitness goals?",
            "Our online training programs are designed to fit your lifestyle and schedule.",
            "I'll connect you with Davidking to create a personalized fitness plan."
        ]
    },
    coaching: {
        name: "Coaching & Mentoring",
        description: "Life coaching and business consulting",
        responses: [
            "Ready to accelerate your growth? What area of life or business do you want to focus on?",
            "From life coaching to business consulting, we help you unlock your potential.",
            "Let me schedule a discovery call with Davidking to explore your goals."
        ]
    },
    web: {
        name: "Web Development",
        description: "Custom websites and digital presence",
        responses: [
            "Your digital presence matters! What type of website do you need?",
            "We create custom websites that capture your vision and drive results.",
            "I'll connect you with Davidking to discuss your web development project."
        ]
    },
    speaking: {
        name: "Public Speaking",
        description: "Inspirational speaking engagements",
        responses: [
            "Ready to inspire and move audiences? What type of event are you planning?",
            "Davidking delivers powerful, Kingdom-centered messages that create lasting impact.",
            "Let me help you book Davidking for your next speaking engagement."
        ]
    },
    content: {
        name: "Content Creation",
        description: "AI-powered content and social media",
        responses: [
            "Let's amplify your message! What type of content do you need help with?",
            "Our AI-powered content creation includes editing, captions, and social media management.",
            "I'll connect you with Davidking to discuss your content strategy."
        ]
    },
    support: {
        name: "Support Services",
        description: "Ticket to Work and specialized assistance",
        responses: [
            "Everyone deserves support! How can we help you or someone you know?",
            "We provide specialized assistance including Ticket to Work support.",
            "Let me connect you with the right resources and support services."
        ]
    }
};

// AI Chat Responses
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

// Utility Functions
function getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.innerHTML = `<p>${content}</p>`;
    
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Add typing indicator for bot messages
    if (!isUser) {
        setTimeout(() => {
            messageDiv.style.opacity = '1';
        }, 100);
    }
}

function simulateTyping() {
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
    if (typingDiv) {
        typingDiv.remove();
    }
}

// Chat Functions
function toggleChat() {
    isChatOpen = !isChatOpen;
    if (isChatOpen) {
        chatWidget.classList.add('active');
        chatToggle.style.display = 'none';
    } else {
        chatWidget.classList.remove('active');
        chatToggle.style.display = 'block';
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
        addMessage(response);
    }, 1500 + Math.random() * 1000);
}

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for service-specific keywords
    for (const [serviceKey, service] of Object.entries(serviceInfo)) {
        const keywords = serviceKey === 'faith' ? ['faith', 'spiritual', 'ministry', 'church', 'god', 'jesus', 'prayer'] :
                        serviceKey === 'music' ? ['music', 'song', 'mixing', 'collaboration', 'feature'] :
                        serviceKey === 'insurance' ? ['insurance', 'protection', 'life insurance', 'family', 'secure'] :
                        serviceKey === 'fitness' ? ['fitness', 'workout', 'health', 'training', 'exercise'] :
                        serviceKey === 'coaching' ? ['coaching', 'mentoring', 'consulting', 'business', 'life coach'] :
                        serviceKey === 'web' ? ['website', 'web', 'digital', 'online', 'presence'] :
                        serviceKey === 'speaking' ? ['speaking', 'speech', 'event', 'presentation', 'talk'] :
                        serviceKey === 'content' ? ['content', 'video', 'social media', 'editing', 'post'] :
                        serviceKey === 'support' ? ['support', 'help', 'assistance', 'ticket to work', 'disability'] : [];
        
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

// Service Selection
function selectService(serviceKey) {
    selectedService = serviceKey;
    const service = serviceInfo[serviceKey];
    
    // Open chat if not already open
    if (!isChatOpen) {
        openChat();
    }
    
    // Add service selection message
    setTimeout(() => {
        addMessage(`I'm interested in ${service.name} - ${service.description}.`);
    }, 500);
    
    // Generate AI response
    setTimeout(() => {
        const typingDiv = simulateTyping();
        setTimeout(() => {
            removeTyping(typingDiv);
            addMessage(getRandomResponse(service.responses));
        }, 1500);
    }, 1000);
}

// Navigation Functions
function scrollToServices() {
    document.getElementById('services').scrollIntoView({
        behavior: 'smooth'
    });
}

function sendEmail() {
    const subject = encodeURIComponent('Inquiry from The Billion Dollar Hub');
    const body = encodeURIComponent('Hello Davidking,\n\nI found you through The Billion Dollar Hub and would like to learn more about your services.\n\nBest regards,');
    window.open(`mailto:davidking@billiondollarhub.com?subject=${subject}&body=${body}`);
}

function scheduleCall() {
    // This would typically integrate with a calendar booking system
    alert('Thank you for your interest! Davidking will contact you within 24 hours to schedule your consultation call.');
}

// Form Handling
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!data.name || !data.email || !data.service) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! Davidking will get back to you within 24 hours.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    // Animate service cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Animate steps
    document.querySelectorAll('.step').forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-30px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(step);
    });
    
    // Animate stats
    document.querySelectorAll('.stat').forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'scale(0.8)';
        stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(stat);
    });
});

// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add CSS for typing indicator
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 The Billion Dollar Hub is ready to serve!');
    
    // Add some personality to the console
    console.log('%c👑 Welcome to The Billion Dollar Hub!', 'color: #ffd700; font-size: 20px; font-weight: bold;');
    console.log('%cWhere technology meets Kingdom purpose.', 'color: #b8b8b8; font-size: 14px;');
    
    // Auto-open chat after 10 seconds if user hasn't interacted
    setTimeout(() => {
        if (!isChatOpen && !document.querySelector('.chat-widget.active')) {
            // Show a subtle notification instead of auto-opening
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                bottom: 100px;
                right: 20px;
                background: var(--accent-gradient);
                color: var(--text-dark);
                padding: 1rem;
                border-radius: var(--border-radius);
                box-shadow: var(--shadow-lg);
                z-index: 1001;
                animation: slideIn 0.3s ease;
                max-width: 300px;
            `;
            notification.innerHTML = `
                <p style="margin: 0; font-weight: 600;">Need help? I'm here to serve! 👋</p>
                <button onclick="this.parentElement.remove(); openChat();" style="margin-top: 0.5rem; padding: 0.5rem 1rem; background: var(--text-dark); color: var(--accent-color); border: none; border-radius: 6px; cursor: pointer;">Chat Now</button>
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
});

// Add slide-in animation for notifications
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(notificationStyle);
