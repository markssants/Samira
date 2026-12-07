/**
 * Samira Silva - Nutricionista | JavaScript Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Navbar Shrink & Mobile Toggle
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Shrink navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shrunk');
    } else {
      navbar.classList.remove('shrunk');
    }

    // Active nav link highlight on scroll
    let currentSection = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  /* ==========================================================================
     2. Hydration Calculator Logic
     ========================================================================== */
  const btnCalculate = document.getElementById('btnCalculate');
  const calcWeight = document.getElementById('calcWeight');
  const calcActivity = document.getElementById('calcActivity');
  const resultWater = document.getElementById('resultWater');
  const resultGlasses = document.getElementById('resultGlasses');
  const resultTipText = document.getElementById('resultTipText');

  const tipsArray = [
    "Mantenha uma garrafa de água sempre visível na sua mesa de trabalho para lembrar de beber água ao longo do dia.",
    "Para dar um toque especial, experimente aromatizar a água com rodelas de limão, hortelã ou rodelas de pepino!",
    "Beba um copo de água ao acordar para despertar o metabolismo e hidratar o corpo após a noite de sono.",
    "Se você pratica exercícios, aumente a ingestão antes, durante e após o treino para manter o bom rendimento."
  ];

  function calculateHydration() {
    const weight = parseFloat(calcWeight.value);
    const activityFactor = parseFloat(calcActivity.value);

    if (!weight || weight < 30 || weight > 250) {
      alert('Por favor, informe um peso válido entre 30 kg e 250 kg.');
      return;
    }

    // Formula: Weight (kg) * activity factor (ml/kg)
    const totalMl = weight * activityFactor;
    const totalLiters = (totalMl / 1000).toFixed(1);
    const glasses = Math.round(totalMl / 200);

    // Update UI with smooth fade
    const calcResults = document.getElementById('calcResults');
    if (calcResults) {
      calcResults.style.opacity = '0.5';
      setTimeout(() => {
        resultWater.innerHTML = `${totalLiters} <span class="unit">Litros / dia</span>`;
        resultGlasses.textContent = `≈ ${glasses} copos de 200ml por dia`;

        // Select random tip
        const randomTip = tipsArray[Math.floor(Math.random() * tipsArray.length)];
        resultTipText.textContent = randomTip;

        calcResults.style.opacity = '1';
      }, 200);
    }
  }

  if (btnCalculate) {
    btnCalculate.addEventListener('click', calculateHydration);
  }

  /* ==========================================================================
     3. FAQ Accordion Interaction
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all open items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherAnswer) {
          otherAnswer.style.maxHeight = null;
        }
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     4. Scroll Reveal Animations (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('revealed'));
  }

});
