// ============================================
// EMAILJS SETUP
// ============================================
emailjs.init("f0muY3TXBayX9QSYT");

// ============================================
// WAIT FOR PAGE TO LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎉 S&R Family and Friends website loaded!');
  initAllFeatures();
  initReviewSystem(); // Initialize review system
});

// ============================================
// INITIALIZE ALL COOL FEATURES
// ============================================
function initAllFeatures() {
  smoothScrolling();
  contactFormHandler();
  addTypewriterEffect();
  addFloatingLabels();
  addLiveCharCount();
  addPriceCalculator();
  addTestimonialsSlider();
  addBackToTopButton();
  addScrollAnimations();
  addDarkModeToggle();
  addFormAutoSave();
  addClickSparkles();
  addLoadingSkeleton();
  addServiceFilter();
  addEstimatedResponseTime();
  addWhatsAppButton();
  addReviewStars();
  addCleaningTips();
}

// ============================================
// FEATURE 1: TYPEWRITER EFFECT
// ============================================
function addTypewriterEffect() {
  const heroText = document.querySelector('.hero-content h2');
  if (!heroText) return;
  
  const originalText = heroText.innerHTML;
  heroText.innerHTML = '';
  
  let i = 0;
  const typeWriter = setInterval(() => {
    if (i < originalText.length) {
      heroText.innerHTML += originalText.charAt(i);
      i++;
    } else {
      clearInterval(typeWriter);
    }
  }, 50);
}

// ============================================
// FEATURE 2: FLOATING LABELS
// ============================================
function addFloatingLabels() {
  const inputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
  
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      if (!this.value) {
        this.parentElement.classList.remove('focused');
      }
    });
    
    if (input.value) {
      input.parentElement.classList.add('focused');
    }
  });
}

// ============================================
// FEATURE 3: LIVE CHARACTER COUNT
// ============================================
function addLiveCharCount() {
  const textarea = document.getElementById('message');
  if (!textarea) return;
  
  const counter = document.createElement('div');
  counter.className = 'char-counter';
  counter.style.cssText = 'text-align: right; font-size: 12px; color: #6ab0b4; margin-top: 5px;';
  textarea.parentElement.appendChild(counter);
  
  function updateCount() {
    const remaining = 500 - textarea.value.length;
    counter.textContent = `${remaining} characters remaining`;
    counter.style.color = remaining < 50 ? '#ff6b6b' : '#6ab0b4';
  }
  
  textarea.addEventListener('input', updateCount);
  updateCount();
}

// ============================================
// FEATURE 4: PRICE CALCULATOR
// ============================================
function addPriceCalculator() {
  const serviceSelect = document.getElementById('serviceType');
  if (!serviceSelect) return;
  
  const priceDisplay = document.createElement('div');
  priceDisplay.className = 'price-calculator';
  priceDisplay.style.cssText = 'margin-top: 15px; padding: 15px; background-color: #e7f3f4; border-radius: 50px; text-align: center; font-weight: 600; display: none;';
  serviceSelect.parentElement.parentElement.appendChild(priceDisplay);
  
  serviceSelect.addEventListener('change', function() {
    if (this.value === 'deep') {
      priceDisplay.style.display = 'block';
      priceDisplay.innerHTML = '💰 Deep Clean Price: <span style="font-size: 24px; color: #1e3d4c;">£180</span>';
    } else if (this.value === 'regular') {
      priceDisplay.style.display = 'block';
      priceDisplay.innerHTML = '🧹 Regular Clean: <span style="color: #1e3d4c;">From £80</span>';
    } else {
      priceDisplay.style.display = 'none';
    }
  });
}

// ============================================
// FEATURE 5: TESTIMONIALS SLIDER
// ============================================
function addTestimonialsSlider() {
  const servicesSection = document.getElementById('services');
  if (!servicesSection) return;
  
  const testimonials = [
    { name: 'Sarah Johnson', text: 'Best cleaning service ever! They\'re like family now.', rating: 5, image: '👩' },
    { name: 'Mike Thompson', text: 'The deep clean was incredible. Worth every penny!', rating: 5, image: '👨' },
    { name: 'Lisa Williams', text: 'So reliable and trustworthy. My house has never looked better!', rating: 5, image: '👩' },
    { name: 'David Brown', text: 'They went above and beyond. Highly recommended!', rating: 5, image: '👨' }
  ];
  
  const testimonialHTML = `
    <div class="testimonials" style="margin-top: 60px; padding: 40px 0; background: linear-gradient(135deg, #f6fbfc 0%, #ffffff 100%); border-radius: 48px;">
      <h2 style="text-align: center; margin-bottom: 40px;">What Our Clients Say</h2>
      <div class="testimonial-slider" style="position: relative; max-width: 800px; margin: 0 auto; overflow: hidden;">
        <div class="slider-container" style="display: flex; transition: transform 0.5s ease;">
          ${testimonials.map(t => `
            <div class="testimonial-card" style="min-width: 100%; padding: 20px; text-align: center;">
              <div style="font-size: 60px; margin-bottom: 10px;">${t.image}</div>
              <div style="color: #ffd700; font-size: 20px; margin-bottom: 10px;">${'★'.repeat(t.rating)}</div>
              <p style="font-size: 18px; font-style: italic; color: #1e3d4c;">"${t.text}"</p>
              <h4 style="margin-top: 15px; color: #6ab0b4;">- ${t.name}</h4>
            </div>
          `).join('')}
        </div>
        <button class="slider-prev" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); background: #6ab0b4; color: white; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 20px;">←</button>
        <button class="slider-next" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: #6ab0b4; color: white; border: none; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 20px;">→</button>
      </div>
    </div>
  `;
  
  servicesSection.insertAdjacentHTML('afterend', testimonialHTML);
  
  let currentSlide = 0;
  const slider = document.querySelector('.slider-container');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  
  if (slider && prevBtn && nextBtn) {
    const totalSlides = testimonials.length;
    
    function updateSlider() {
      slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateSlider();
    });
    
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlider();
    });
    
    setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlider();
    }, 5000);
  }
}

// ============================================
// FEATURE 6: BACK TO TOP BUTTON
// ============================================
function addBackToTopButton() {
  const button = document.createElement('button');
  button.innerHTML = '↑';
  button.className = 'back-to-top';
  button.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #6ab0b4;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.3s;
    box-shadow: 0 4px 12px rgba(106, 176, 180, 0.3);
    z-index: 1000;
  `;
  
  document.body.appendChild(button);
  
  window.addEventListener('scroll', () => {
    button.style.opacity = window.scrollY > 300 ? '1' : '0';
  });
  
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// FEATURE 7: SCROLL ANIMATIONS
// ============================================
function addScrollAnimations() {
  const elements = document.querySelectorAll('.service-card, .about-text, .about-image, .contact-info, .contact-form');
  
  elements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s, transform 0.6s';
  });
  
  function checkScroll() {
    elements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < window.innerHeight - 100) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  }
  
  window.addEventListener('scroll', checkScroll);
  checkScroll();
}

// ============================================
// FEATURE 8: DARK MODE TOGGLE
// ============================================
function addDarkModeToggle() {
  const toggle = document.createElement('button');
  toggle.innerHTML = '🌙';
  toggle.className = 'dark-mode-toggle';
  toggle.style.cssText = `
    position: fixed;
    bottom: 90px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #1e3d4c;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 1000;
  `;
  
  document.body.appendChild(toggle);
  
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    toggle.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    document.body.style.backgroundColor = document.body.classList.contains('dark-mode') ? '#1a2a33' : '#fcfcfc';
    document.body.style.color = document.body.classList.contains('dark-mode') ? '#f0f0f0' : '#1e2b37';
    
    // Update specific elements
    document.querySelectorAll('.service-card, .contact-container, header').forEach(el => {
      el.style.backgroundColor = document.body.classList.contains('dark-mode') ? '#2a3f4a' : '';
      el.style.color = document.body.classList.contains('dark-mode') ? '#f0f0f0' : '';
    });
  });
}

// ============================================
// FEATURE 9: FORM AUTO-SAVE
// ============================================
function addFormAutoSave() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  const savedData = localStorage.getItem('srFormData');
  if (savedData) {
    const data = JSON.parse(savedData);
    Object.keys(data).forEach(id => {
      const field = document.getElementById(id);
      if (field) field.value = data[id];
    });
  }
  
  form.addEventListener('input', () => {
    const data = {
      name: document.getElementById('name')?.value || '',
      phone: document.getElementById('phone')?.value || '',
      email: document.getElementById('email')?.value || '',
      serviceType: document.getElementById('serviceType')?.value || '',
      message: document.getElementById('message')?.value || ''
    };
    localStorage.setItem('srFormData', JSON.stringify(data));
  });
}

// ============================================
// FEATURE 10: CLICK SPARKLES
// ============================================
function addClickSparkles() {
  document.addEventListener('click', function(e) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      font-size: 20px;
      pointer-events: none;
      z-index: 9999;
      animation: floatUp 1s ease-out;
    `;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
  });
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(-100px) rotate(180deg); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ============================================
// FEATURE 11: LOADING SPINNER STYLES
// ============================================
function addLoadingSkeleton() {
  const style = document.createElement('style');
  style.textContent = `
    .loading-spinner {
      display: inline-block;
      width: 20px;
      height: 20px;
      border: 3px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s ease-in-out infinite;
      margin-right: 8px;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

// ============================================
// FEATURE 12: SERVICE FILTER
// ============================================
function addServiceFilter() {
  const servicesSection = document.getElementById('services');
  if (!servicesSection) return;
  
  const filterBar = document.createElement('div');
  filterBar.className = 'service-filter';
  filterBar.style.cssText = `
    text-align: center;
    margin-bottom: 30px;
    display: flex;
    gap: 10px;
    justify-content: center;
    flex-wrap: wrap;
  `;
  
  const filters = ['All', 'Regular', 'Deep', 'Special', 'Office'];
  
  filters.forEach(filter => {
    const btn = document.createElement('button');
    btn.textContent = filter;
    btn.style.cssText = `
      padding: 8px 20px;
      border: 2px solid #6ab0b4;
      background: ${filter === 'All' ? '#6ab0b4' : 'transparent'};
      color: ${filter === 'All' ? 'white' : '#6ab0b4'};
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s;
      font-weight: 600;
    `;
    
    btn.addEventListener('click', function() {
      filterBar.querySelectorAll('button').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = '#6ab0b4';
      });
      this.style.background = '#6ab0b4';
      this.style.color = 'white';
      
      document.querySelectorAll('.service-card').forEach(card => {
        const title = card.querySelector('h3')?.textContent || '';
        card.style.display = filter === 'All' || title.includes(filter) ? 'block' : 'none';
      });
    });
    
    filterBar.appendChild(btn);
  });
  
  servicesSection.querySelector('.container').insertBefore(filterBar, servicesSection.querySelector('.cards-grid'));
}

// ============================================
// FEATURE 13: ESTIMATED RESPONSE TIME
// ============================================
function addEstimatedResponseTime() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  const responseTimer = document.createElement('div');
  responseTimer.className = 'response-timer';
  responseTimer.style.cssText = `
    margin-top: 10px;
    padding: 10px;
    border-radius: 50px;
    text-align: center;
    font-size: 14px;
  `;
  
  function updateResponseTime() {
    const hours = new Date().getHours();
    if (hours >= 8 && hours < 20) {
      responseTimer.innerHTML = '⏰ <strong>We\'re online now!</strong> Expected response: < 1 hour';
      responseTimer.style.background = '#d4edda';
    } else {
      responseTimer.innerHTML = '🌙 <strong>We\'re offline</strong> Will reply by 8am tomorrow';
      responseTimer.style.background = '#fff3cd';
    }
  }
  
  updateResponseTime();
  setInterval(updateResponseTime, 60000);
  form.parentElement.insertBefore(responseTimer, form.nextSibling);
}

// ============================================
// FEATURE 14: WHATSAPP BUTTON
// ============================================
function addWhatsAppButton() {
  const whatsapp = document.createElement('a');
  whatsapp.href = 'https://wa.me/447826898995?text=Hi%20S%26R%20Family%2C%20I%27d%20like%20to%20book%20a%20clean%20please';
  whatsapp.target = '_blank';
  whatsapp.innerHTML = '<i class="fab fa-whatsapp"></i>';
  whatsapp.style.cssText = `
    position: fixed;
    bottom: 150px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #25D366;
    color: white;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    text-decoration: none;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
    z-index: 1000;
    transition: transform 0.3s;
  `;
  
  whatsapp.addEventListener('mouseenter', () => whatsapp.style.transform = 'scale(1.1)');
  whatsapp.addEventListener('mouseleave', () => whatsapp.style.transform = 'scale(1)');
  
  document.body.appendChild(whatsapp);
}

// ============================================
// FEATURE 15: REVIEW STARS ON SERVICES
// ============================================
function addReviewStars() {
  document.querySelectorAll('.service-card').forEach(card => {
    const stars = document.createElement('div');
    stars.style.cssText = 'margin: 10px 0; color: #ffd700; font-size: 20px;';
    
    const title = card.querySelector('h3')?.textContent || '';
    if (title.includes('Deep')) stars.innerHTML = '★★★★★ (128 reviews)';
    else if (title.includes('Regular')) stars.innerHTML = '★★★★★ (256 reviews)';
    else if (title.includes('Special')) stars.innerHTML = '★★★★☆ (64 reviews)';
    else stars.innerHTML = '★★★★★ (92 reviews)';
    
    card.insertBefore(stars, card.querySelector('.card-tag'));
  });
}

// ============================================
// FEATURE 16: CLEANING TIPS ROTATOR
// ============================================
function addCleaningTips() {
  const footer = document.querySelector('footer');
  if (!footer) return;
  
  const tips = [
    '✨ Tip: Vacuum before mopping for best results!',
    '🧹 Tip: Clean windows on a cloudy day to avoid streaks',
    '🧺 Tip: Wash bedding weekly to reduce allergens',
    '🍋 Tip: Lemon juice removes water stains naturally',
    '🧂 Tip: Salt + vinegar cleans copper beautifully',
    '🌿 Tip: Essential oils make your home smell amazing'
  ];
  
  const tipBox = document.createElement('div');
  tipBox.style.cssText = `
    margin-top: 20px;
    padding: 15px;
    background: #e7f3f4;
    border-radius: 50px;
    text-align: center;
    font-size: 14px;
    color: #1e3d4c;
    animation: fadeTip 0.5s ease;
  `;
  
  let currentTip = 0;
  
  function updateTip() {
    tipBox.innerHTML = tips[currentTip];
    currentTip = (currentTip + 1) % tips.length;
  }
  
  updateTip();
  setInterval(updateTip, 5000);
  
  footer.querySelector('.container').appendChild(tipBox);
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeTip {
      0% { opacity: 0; transform: translateY(10px); }
      100% { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

// ============================================
// REVIEW SYSTEM (MISSING FEATURE 17)
// ============================================
function initReviewSystem() {
  // Rating system variables
  let currentRating = 5;
  const ratingTexts = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent!'
  };

  // Make rating functions global so HTML can call them
  window.setRating = function(rating) {
    currentRating = rating;
    document.getElementById('rating').value = rating;
    
    const stars = document.querySelectorAll('.rating-star');
    stars.forEach((star, index) => {
      if (index < rating) {
        star.style.color = '#ffd700';
        star.style.transform = 'scale(1.1)';
      } else {
        star.style.color = '#ddd';
        star.style.transform = 'scale(1)';
      }
    });
    
    document.getElementById('rating-text').textContent = ratingTexts[rating];
  };

  window.hoverRating = function(rating) {
    const stars = document.querySelectorAll('.rating-star');
    stars.forEach((star, index) => {
      star.style.color = index < rating ? '#ffd700' : '#ddd';
      star.style.transform = index < rating ? 'scale(1.2)' : 'scale(1)';
    });
  };

  window.resetRating = function() {
    const stars = document.querySelectorAll('.rating-star');
    stars.forEach((star, index) => {
      star.style.color = index < currentRating ? '#ffd700' : '#ddd';
      star.style.transform = 'scale(1)';
    });
  };

  // Review character counter
  const reviewText = document.getElementById('reviewText');
  if (reviewText) {
    reviewText.addEventListener('input', function() {
      const remaining = 500 - this.value.length;
      const counter = document.getElementById('reviewCharCount');
      if (counter) {
        counter.textContent = remaining + ' characters remaining';
        counter.style.color = remaining < 50 ? '#ff6b6b' : '#6ab0b4';
      }
    });
  }

  // Review form submission
  const reviewForm = document.getElementById('reviewForm');
  if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('reviewName').value.trim();
      const rating = document.getElementById('rating').value;
      const text = document.getElementById('reviewText').value.trim();
      
      if (!name || !text) {
        alert('Please fill in your name and review text');
        return;
      }
      
      const submitBtn = document.getElementById('submitReviewBtn');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="loading-spinner"></span> Submitting...';
      submitBtn.disabled = true;
      
      const now = new Date();
      const timeString = now.toLocaleString('en-GB', { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit'
      });
      
      const reviewParams = {
        from_name: name,
        rating: '★'.repeat(parseInt(rating)) + ' (' + rating + '/5)',
        message: text,
        time: timeString,
        to_email: 'familycleaning2026@outlook.com',
        subject: '⭐ New Review from ' + name
      };
      
      emailjs.send('service_exl6rxs', 'template_3d5t53i', reviewParams)
        .then(function() {
          document.getElementById('reviewSuccessMessage').style.display = 'block';
          reviewForm.reset();
          window.setRating(5);
          
          setTimeout(() => {
            document.getElementById('reviewSuccessMessage').style.display = 'none';
          }, 5000);
          
          addNewTestimonial(name, text, rating);
        })
        .catch(function(error) {
          console.log('Review failed:', error);
          alert('Sorry, something went wrong. Please try again.');
        })
        .finally(function() {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        });
    });
  }
}

// ============================================
// ADD NEW TESTIMONIAL TO SLIDER
// ============================================
function addNewTestimonial(name, text, rating) {
  const sliderContainer = document.querySelector('.slider-container');
  if (!sliderContainer) return;
  
  const stars = '★'.repeat(parseInt(rating));
  const emoji = ['👤', '👩', '👨', '🧑', '👵', '👴'][Math.floor(Math.random() * 6)];
  
  const newTestimonial = document.createElement('div');
  newTestimonial.className = 'testimonial-card';
  newTestimonial.style.minWidth = '100%';
  newTestimonial.style.padding = '20px';
  newTestimonial.style.textAlign = 'center';
  newTestimonial.innerHTML = `
    <div style="font-size: 60px; margin-bottom: 10px;">${emoji}</div>
    <div style="color: #ffd700; font-size: 20px; margin-bottom: 10px;">${stars}</div>
    <p style="font-size: 18px; font-style: italic; color: #1e3d4c;">"${text}"</p>
    <h4 style="margin-top: 15px; color: #6ab0b4;">- ${name} ⭐ New!</h4>
  `;
  
  sliderContainer.appendChild(newTestimonial);
}

// ============================================
// ORIGINAL SMOOTH SCROLLING
// ============================================
function smoothScrolling() {
  document.querySelectorAll('.nav-links a[href^="#"], .hero-buttons a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// ORIGINAL CONTACT FORM HANDLER
// ============================================
function contactFormHandler() {
  document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('serviceType').value;
    const message = document.getElementById('message').value.trim();
    
    if (!name || !phone || !service) {
      showFormStatus('Please fill in your name, phone and select a service.', 'error');
      return;
    }

    const submitBtn = document.querySelector('#contactForm .btn-primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Sending...';
    submitBtn.disabled = true;

    const now = new Date();
    const timeString = now.toLocaleString('en-GB', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false
    });

    let price = 'Quote needed';
    if (service === 'deep') {
      price = '£180';
    }

    const templateParams = {
      from_name: name,
      from_phone: phone,
      from_email: email || 'Not provided',
      service_type: service,
      message: message || 'No additional message provided.',
      time: timeString,
      price: price
    };

    emailjs.send('service_exl6rxs', 'template_3d5t53i', templateParams)
      .then(function(response) {
        console.log('SUCCESS!', response);
        showFormStatus('✅ Thanks ' + name + '! Your request has been sent. We\'ll call you shortly at ' + phone, 'success');
        document.getElementById('contactForm').reset();
        localStorage.removeItem('srFormData');
      }, function(error) {
        console.log('FAILED!', error);
        showFormStatus('❌ Sorry, something went wrong. Please try again or call us directly.', 'error');
      })
      .finally(function() {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
  });
}

// ============================================
// HELPER FUNCTION - shows success/error messages
// ============================================
function showFormStatus(message, type) {
  let statusDiv = document.getElementById('formStatus');
  if (!statusDiv) {
    statusDiv = document.createElement('div');
    statusDiv.id = 'formStatus';
    statusDiv.className = 'form-status';
    document.getElementById('contactForm').appendChild(statusDiv);
  }
  
  statusDiv.textContent = message;
  statusDiv.className = 'form-status ' + type;
  statusDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  if (type === 'success') {
    setTimeout(() => {
      statusDiv.style.display = 'none';
    }, 10000);
  }
}