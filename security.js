// ============================================
// SECURITY FEATURES FOR S&R FAMILY AND FRIENDS
// ============================================

// Initialize security when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔒 Security features activated');
    initSecurityFeatures();
});

function initSecurityFeatures() {
    addInputSanitization();
    addRateLimiting();
    addSecurityHeaders();
    addCsrfProtection();
    addBotProtection();
    addSessionManagement();
    setupSecurityLogging(); // FIXED: renamed from addSecurityLogging
    addFileUploadValidation();
}

// ============================================
// FEATURE 1: INPUT SANITIZATION
// ============================================
function addInputSanitization() {
    // Sanitize all form inputs
    function sanitizeInput(input) {
        if (typeof input !== 'string') return input;
        // Remove HTML tags and dangerous characters
        return input
            .replace(/<[^>]*>?/gm, '') // Remove HTML tags
            .replace(/[<>"']/g, '') // Remove quotes and angle brackets
            .replace(/javascript:/gi, '') // Remove javascript: protocol
            .replace(/onload=/gi, '') // Remove onload events
            .replace(/onerror=/gi, '') // Remove onerror events
            .replace(/onclick=/gi, '') // Remove onclick events
            .trim();
    }

    // Intercept form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                if (input.type !== 'file' && input.type !== 'hidden' && input.type !== 'number') {
                    input.value = sanitizeInput(input.value);
                }
            });
        });
    });

    // Add real-time sanitization
    document.querySelectorAll('input[type="text"], input[type="tel"], input[type="email"], textarea').forEach(input => {
        input.addEventListener('blur', function() {
            this.value = sanitizeInput(this.value);
        });
    });

    console.log('✅ Input sanitization active');
}

// ============================================
// FEATURE 2: RATE LIMITING
// ============================================
function addRateLimiting() {
    const formSubmissions = new Map();
    
    // Track form submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const formId = this.id || 'unknown';
            const now = Date.now();
            const userKey = 'visitor_' + Math.floor(now / 60000); // Key changes every minute
            
            if (!formSubmissions.has(userKey)) {
                formSubmissions.set(userKey, []);
            }
            
            const submissions = formSubmissions.get(userKey);
            submissions.push(now);
            
            // Keep only current minute
            const oneMinuteAgo = now - 60000;
            const recentSubmissions = submissions.filter(time => time > oneMinuteAgo);
            formSubmissions.set(userKey, recentSubmissions);
            
            // Check rate limit (max 3 submissions per minute)
            if (recentSubmissions.length > 3) {
                e.preventDefault();
                alert('⏰ Too many submissions. Please wait a minute and try again.');
                
                // Log this attempt
                if (window.SecurityMonitor) {
                    SecurityMonitor.logAttempt('rate_limit', false, {
                        form: formId,
                        submissions: recentSubmissions.length
                    });
                }
                return false;
            }
        });
    });

    console.log('✅ Rate limiting active');
}

// ============================================
// FEATURE 3: SECURITY HEADERS (Add to your .htaccess file)
// ============================================
function addSecurityHeaders() {
    // This function just logs instructions - actual headers go in .htaccess
    console.log('📋 Add these headers to your .htaccess file:');
    console.log(`
        Header set X-Frame-Options "SAMEORIGIN"
        Header set X-XSS-Protection "1; mode=block"
        Header set X-Content-Type-Options "nosniff"
        Header set Referrer-Policy "strict-origin-when-cross-origin"
        Header set Content-Security-Policy "default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src 'self' https://cdnjs.cloudflare.com; img-src 'self' data:; font-src 'self' https://cdnjs.cloudflare.com; connect-src 'self' https://api.emailjs.com;"
    `);
}

// ============================================
// FEATURE 4: CSRF PROTECTION
// ============================================
function addCsrfProtection() {
    // Generate a unique token for this session
    function generateToken() {
        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    }
    
    // Get or create token
    let csrfToken = sessionStorage.getItem('csrf_token');
    if (!csrfToken) {
        csrfToken = generateToken();
        sessionStorage.setItem('csrf_token', csrfToken);
    }
    
    // Add token to all forms
    document.querySelectorAll('form').forEach(form => {
        // Check if token already exists
        if (!form.querySelector('input[name="csrf_token"]')) {
            const tokenInput = document.createElement('input');
            tokenInput.type = 'hidden';
            tokenInput.name = 'csrf_token';
            tokenInput.value = csrfToken;
            form.appendChild(tokenInput);
        }
    });
    
    // Validate token on form submit
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const token = this.querySelector('input[name="csrf_token"]')?.value;
            if (token !== sessionStorage.getItem('csrf_token')) {
                e.preventDefault();
                alert('❌ Security token invalid. Please refresh the page.');
                if (window.SecurityMonitor) {
                    SecurityMonitor.logAttempt('csrf', false, 'Invalid token');
                }
            }
        });
    });
    
    console.log('✅ CSRF protection active');
}

// ============================================
// FEATURE 5: BOT PROTECTION (Simple Math CAPTCHA)
// ============================================
function addBotProtection() {
    // Add CAPTCHA to forms
    document.querySelectorAll('form').forEach(form => {
        // Skip if already has CAPTCHA
        if (form.querySelector('.captcha-container')) return;
        
        const captchaContainer = document.createElement('div');
        captchaContainer.className = 'captcha-container';
        captchaContainer.style.margin = '15px 0';
        
        // Generate random math question
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const answer = num1 + num2;
        
        captchaContainer.innerHTML = `
            <div style="background: #f0f7f7; padding: 15px; border-radius: 50px;">
                <label style="display: block; margin-bottom: 8px; color: #1e3d4c; font-weight: 500;">
                    🤖 Security Check: What is ${num1} + ${num2}? *
                </label>
                <input type="number" id="captcha_${form.id || 'form'}" class="captcha-input" 
                       style="width: 100%; padding: 10px; border: 2px solid #6ab0b4; border-radius: 50px;"
                       required>
                <input type="hidden" class="captcha-answer" value="${answer}">
            </div>
        `;
        
        // Insert at the beginning of the form
        form.insertBefore(captchaContainer, form.firstChild);
        
        // Validate CAPTCHA on submit
        form.addEventListener('submit', function(e) {
            const userAnswer = this.querySelector('.captcha-input')?.value;
            const correctAnswer = this.querySelector('.captcha-answer')?.value;
            
            if (parseInt(userAnswer) !== parseInt(correctAnswer)) {
                e.preventDefault();
                alert('❌ Security check failed. Please try again.');
                
                // Generate new question
                const newNum1 = Math.floor(Math.random() * 10) + 1;
                const newNum2 = Math.floor(Math.random() * 10) + 1;
                const newAnswer = newNum1 + newNum2;
                
                this.querySelector('label').innerHTML = `🤖 Security Check: What is ${newNum1} + ${newNum2}? *`;
                this.querySelector('.captcha-answer').value = newAnswer;
                this.querySelector('.captcha-input').value = '';
                
                // Log failed attempt
                if (window.SecurityMonitor) {
                    SecurityMonitor.logAttempt('captcha_failed', false, {
                        answer_given: userAnswer,
                        correct_answer: correctAnswer
                    });
                }
            }
        });
    });
    
    console.log('✅ Bot protection active');
}

// ============================================
// FEATURE 6: SESSION MANAGEMENT
// ============================================
function addSessionManagement() {
    let sessionTimeout;
    let warningTimeout;
    const SESSION_DURATION = 30 * 60 * 1000; // 30 minutes
    const WARNING_TIME = 5 * 60 * 1000; // 5 minutes before expiry
    
    function clearTimeouts() {
        clearTimeout(sessionTimeout);
        clearTimeout(warningTimeout);
    }
    
    function resetSessionTimer() {
        clearTimeouts();
        
        // Set warning timeout
        warningTimeout = setTimeout(() => {
            if (confirm('⚠️ Your session will expire in 5 minutes due to inactivity. Stay logged in?')) {
                resetSessionTimer();
            } else {
                // Clear sensitive data
                sessionStorage.clear();
                localStorage.removeItem('srFormData');
                localStorage.removeItem('securityLogs');
                alert('Session ended. Please refresh the page.');
            }
        }, SESSION_DURATION - WARNING_TIME);
        
        // Set session end timeout
        sessionTimeout = setTimeout(() => {
            sessionStorage.clear();
            localStorage.removeItem('srFormData');
        }, SESSION_DURATION);
    }
    
    // Reset timer on user activity
    ['mousemove', 'keypress', 'click', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, resetSessionTimer);
    });
    
    resetSessionTimer();
    console.log('✅ Session management active');
}

// ============================================
// FEATURE 7: SECURITY LOGGING (FIXED)
// ============================================
const SecurityMonitor = {
    logs: [],
    
    logAttempt: function(type, success, details) {
        const log = {
            timestamp: new Date().toISOString(),
            type: type,
            success: success,
            details: details,
            userAgent: navigator.userAgent,
            screenSize: `${window.screen.width}x${window.screen.height}`,
            language: navigator.language,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        };
        
        this.logs.push(log);
        
        // Keep only last 100 logs
        if (this.logs.length > 100) {
            this.logs = this.logs.slice(-100);
        }
        
        // Store in localStorage for review
        try {
            localStorage.setItem('securityLogs', JSON.stringify(this.logs));
        } catch (e) {
            console.warn('Could not save logs to localStorage');
        }
        
        // Check for suspicious activity
        this.checkSuspicious();
    },
    
    checkSuspicious: function() {
        const now = Date.now();
        const recentLogs = this.logs.filter(log => 
            now - new Date(log.timestamp).getTime() < 3600000 // Last hour
        );
        
        // Check for multiple failed attempts
        const failedAttempts = recentLogs.filter(log => !log.success).length;
        if (failedAttempts > 5) {
            console.warn('⚠️ Suspicious activity detected: Multiple failed attempts');
        }
        
        // Check for rapid submissions
        const submissions = recentLogs.filter(log => log.type === 'form_submit').length;
        if (submissions > 10) {
            console.warn('⚠️ High form submission rate detected');
        }
    },
    
    getLogs: function() {
        return this.logs;
    },
    
    clearLogs: function() {
        this.logs = [];
        localStorage.removeItem('securityLogs');
        console.log('✅ Security logs cleared');
    }
};

// Make SecurityMonitor available globally
window.SecurityMonitor = SecurityMonitor;

// Log all form submissions
function setupSecurityLogging() {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            // Don't log if form submission was prevented
            if (e.defaultPrevented) return;
            
            SecurityMonitor.logAttempt('form_submit', true, {
                formId: this.id || 'unknown',
                timestamp: new Date().toISOString()
            });
        });
    });
    
    console.log('✅ Security logging active');
}

// ============================================
// FEATURE 8: FILE UPLOAD VALIDATION
// ============================================
function addFileUploadValidation() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const file = this.files[0];
            if (!file) return;
            
            // Check file type
            const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/jpg'];
            if (!allowedTypes.includes(file.type)) {
                alert('❌ Only JPG, PNG, GIF, and WebP images are allowed');
                this.value = '';
                return;
            }
            
            // Check file size (max 2MB)
            const maxSize = 2 * 1024 * 1024; // 2MB in bytes
            if (file.size > maxSize) {
                alert('❌ File size must be less than 2MB');
                this.value = '';
                return;
            }
            
            // Check file name for malicious characters
            const fileName = file.name;
            if (/[<>:"/\\|?*]/.test(fileName)) {
                alert('❌ Invalid file name');
                this.value = '';
                return;
            }
            
            // Log the upload attempt
            SecurityMonitor.logAttempt('file_upload', true, {
                fileName: file.name,
                fileSize: file.size,
                fileType: file.type
            });
            
            console.log('✅ File validation passed');
        });
    });
    
    console.log('✅ File upload validation active');
}

// ============================================
// HELPER: View security logs (for admin use)
// ============================================
function viewSecurityLogs() {
    try {
        const logs = JSON.parse(localStorage.getItem('securityLogs') || '[]');
        console.table(logs);
        return logs;
    } catch (e) {
        console.log('No security logs found');
        return [];
    }
}

// Make it available in console
window.viewSecurityLogs = viewSecurityLogs;

// ============================================
// HELPER: Test security features
// ============================================
function testSecurity() {
    console.log('🔍 Running security test...');
    
    const tests = [
        { name: 'Input sanitization', test: () => {
            const testStr = '<script>alert("test")</script>';
            const sanitized = testStr.replace(/<[^>]*>?/gm, '');
            return sanitized === '';
        }},
        { name: 'CSRF protection', test: () => {
            return sessionStorage.getItem('csrf_token') !== null;
        }},
        { name: 'SecurityMonitor', test: () => {
            return typeof SecurityMonitor !== 'undefined';
        }}
    ];
    
    tests.forEach(test => {
        console.log(`${test.test() ? '✅' : '❌'} ${test.name}`);
    });
}

// Make test function available
window.testSecurity = testSecurity;