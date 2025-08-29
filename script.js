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

// Initialize EmailJS
(function() {
    emailjs.init(AI_CONFIG.emailjs.userId);
})();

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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements
    chatWidget = document.getElementById('chatWidget');
    chatToggle = document.getElementById('chatToggle');
    chatMessages = document.getElementById('chatMessages');
    chatInput = document.getElementById('chatInput');
    contactForm = document.getElementById('contactForm');

    // Initialize all features
    initializeFormHandling();
    initializeSmoothScrolling();
    initializeMobileNavigation();
    initializeServiceCardInteractions();
    initializeScrollEffects();
    initializeIntersectionObserver();
    initializeStatisticsAnimation();
    initializeCalendlyWidget();
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Welcome to The Billion Dollar Hub! 👑 Start your journey with our AI assistant.', 'info');
    }, 2000);
});

// Enhanced AI Chat Functions
function generateAIResponse(message) {
    if (!message || message.trim() === '') {
        return "I'd love to help you! Please tell me more about what you're looking for.";
    }

    const lowerMessage = message.toLowerCase();
    
    // Check for service-specific keywords
    for (const [serviceKey, service] of Object.entries(serviceInfo)) {
        const keywords = [
            serviceKey,
            service.title.toLowerCase(),
            ...service.description.toLowerCase().split(' ')
        ];
        
        if (keywords.some(keyword => lowerMessage.includes(keyword))) {
            return getRandomResponse(service.aiResponses);
        }
    }

    // General responses based on message content
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! Welcome to The Billion Dollar Hub. I'm here to help you discover how we can serve you with excellence and Kingdom purpose. What area interests you most?";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
        return "I'm here to help! I can assist you with information about our services, schedule consultations, or answer any questions. What would you like to know?";
    }
    
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('fee')) {
        return "I'd be happy to discuss pricing for our services! The best way is to schedule a consultation where we can tailor solutions to your specific needs. Would you like to book a call?";
    }
    
    if (lowerMessage.includes('schedule') || lowerMessage.includes('book') || lowerMessage.includes('appointment')) {
        return "Perfect! I can help you schedule a consultation. You can either use our booking system or I can connect you directly. Would you like to open our calendar?";
    }

    // Default response
    return "Thank you for your message! I'd love to help you find the perfect service for your needs. Could you tell me more about what you're looking to achieve?";
}

// Enhanced Email Functions
function sendEmail() {
    const email = 'davidking@billiondollarhub.com';
    const subject = 'Inquiry from The Billion Dollar Hub';
    const body = 'Hello Davidking,\n\nI would like to learn more about your services.\n\nBest regards,\n[Your Name]';
    
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
}

// Calendly Integration
function openCalendly() {
    const calendlyWidget = document.getElementById('calendlyWidget');
    if (calendlyWidget) {
        calendlyWidget.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Initialize Calendly widget
        if (window.Calendly) {
            Calendly.initInlineWidget({
                url: AI_CONFIG.calendly.url,
                parentElement: document.querySelector('.calendly-inline-widget')
            });
        }
    }
}

function closeCalendly() {
    const calendlyWidget = document.getElementById('calendlyWidget');
    if (calendlyWidget) {
        calendlyWidget.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function initializeCalendlyWidget() {
    // Initialize Calendly when the script loads
    if (window.Calendly) {
        Calendly.initInlineWidget({
            url: AI_CONFIG.calendly.url,
            parentElement: document.querySelector('.calendly-inline-widget')
        });
    }
}

// Enhanced Form Handling with EmailJS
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
            
            // Send email using EmailJS
            const templateParams = {
                from_name: name,
                from_email: email,
                service: serviceInfo[service]?.title || service,
                message: message,
                to_name: 'Davidking'
            };
            
            await emailjs.send(
                AI_CONFIG.emailjs.serviceId,
                AI_CONFIG.emailjs.templateId,
                templateParams
            );
            
            showNotification('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
            contactForm.reset();
            
        } catch (error) {
            console.error('Email sending failed:', error);
            showNotification('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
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

// Loading animation
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);

