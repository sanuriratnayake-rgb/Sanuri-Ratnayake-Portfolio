/* ==========================================
   DARK MODE TOGGLE
   ========================================== */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check for saved dark mode preference on page load
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

/* ==========================================
   SCROLL UP BUTTON
   ========================================== */
const scrollUpBtn = document.getElementById('scrollUpBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollUpBtn.classList.add('active');
    } else {
        scrollUpBtn.classList.remove('active');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/* ==========================================
   CHATBOT FUNCTIONALITY
   ========================================== */
function toggleChatbot() {
    const chatbot = document.getElementById('chatbotContainer');
    const toggle = document.getElementById('chatbotToggle');
    chatbot.classList.toggle('active');
    toggle.classList.toggle('hide');
}

function sendChatbotMessage() {
    const input = document.getElementById('chatbotInput');
    const messages = document.getElementById('chatbotMessages');
    const userMessage = input.value.trim();

    if (userMessage) {
        // Add user message
        const userMsg = document.createElement('div');
        userMsg.className = 'chatbot-message user';
        userMsg.textContent = userMessage;
        messages.appendChild(userMsg);

        input.value = '';

        // Simulate bot response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'chatbot-message bot';
            const responses = [
                'That\'s a great question! 😊',
                'I\'d love to help you with that! 💡',
                'Interesting! Tell me more... 🤔',
                'Awesome! I can definitely assist with that! ✨',
                'Let me think about that... 🧠',
                'Great! Feel free to ask anything else! 🎯'
            ];
            botMsg.textContent = responses[Math.floor(Math.random() * responses.length)];
            messages.appendChild(botMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 500);

        messages.scrollTop = messages.scrollHeight;
    }
}

// Allow Enter key to send message
document.getElementById('chatbotInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChatbotMessage();
    }
});

/* ==========================================
   SEARCH FUNCTIONALITY
   ========================================== */
document.querySelector('.search-bar button').addEventListener('click', function() {
    const searchTerm = document.querySelector('.search-bar input').value.toLowerCase();
    if (searchTerm) {
        const projects = document.querySelectorAll('.project-card');
        projects.forEach(project => {
            const title = project.querySelector('h3') ? project.querySelector('h3').textContent.toLowerCase() : '';
            if (title.includes(searchTerm)) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        });
    }
});

document.querySelector('.search-bar input').addEventListener('keyup', function() {
    const searchTerm = this.value.toLowerCase();
    if (searchTerm) {
        const projects = document.querySelectorAll('.project-card');
        projects.forEach(project => {
            const title = project.querySelector('h3') ? project.querySelector('h3').textContent.toLowerCase() : '';
            if (title.includes(searchTerm)) {
                project.style.display = 'block';
            } else {
                project.style.display = 'none';
            }
        });
    } else {
        document.querySelectorAll('.project-card').forEach(p => p.style.display = 'block');
    }
});

/* ==========================================
   MODAL FUNCTIONS
   ========================================== */
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function openSignupModal() {
    document.getElementById('signupModal').classList.add('active');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.remove('active');
}

function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

/* ==========================================
   FORM HANDLERS
   ========================================== */
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    alert(`Login attempt with email: ${email}\nIn a real application, this would validate credentials.`);
    closeLoginModal();
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    alert(`Welcome ${name}!\nAccount created with email: ${email}\nIn a real application, this would create your account.`);
    closeSignupModal();
}

/* ==========================================
   MODAL OVERLAY CLICK HANDLER
   ========================================== */
document.getElementById('loginModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLoginModal();
    }
});

document.getElementById('signupModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeSignupModal();
    }
});

/* ==========================================
   SMOOTH SCROLLING FOR NAVIGATION LINKS
   ========================================== */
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

/* ==========================================
   PAGE LOAD ANIMATIONS
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-in';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
});

/* ==========================================
   ADD STYLES FOR FADE-IN ANIMATION
   ========================================== */
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

/* ==========================================
   RESPONSIVE NAVIGATION
   ========================================== */
function handleResponsiveNav() {
    const navMenu = document.querySelector('nav ul');
    const navRight = document.querySelector('.nav-right');
    
    if (window.innerWidth <= 768) {
        // Mobile menu logic can be added here
    }
}

window.addEventListener('resize', handleResponsiveNav);
handleResponsiveNav();

/* ==========================================
   FORM VALIDATION
   ========================================== */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

/* ==========================================
   ACTIVE LINK HIGHLIGHTING
   ========================================== */
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

/* ==========================================
   UTILITY FUNCTION: GET ELEMENT
   ========================================== */
function getElement(id) {
    return document.getElementById(id);
}

/* ==========================================
   UTILITY FUNCTION: SHOW TOAST MESSAGE
   ========================================== */
function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: #FF6B35;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/* ==========================================
   CONSOLE LOG - PORTFOLIO LOADED
   ========================================== */
console.log('%c🎉 Portfolio Loaded Successfully!', 'color: #FF6B35; font-size: 16px; font-weight: bold;');
console.log('%cDeveloped with ❤️ by Sanuri Ratnayake', 'color: #FF8C42; font-size: 12px;');
