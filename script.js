document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Scroll Fade-In Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // If it has stats, trigger count-up
        if (entry.target.classList.contains('stats-bar')) {
          triggerStatsCountUp();
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
  });

  // Stats Count-Up Animation
  let statsTriggered = false;
  function triggerStatsCountUp() {
    if (statsTriggered) return;
    statsTriggered = true;
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / target)) || 10;
      let current = 0;
      const step = target > 100 ? Math.ceil(target / 100) : 1;
      
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        let text = current;
        if (target >= 1000) {
          text = (current / 1000).toFixed(1).replace('.0', '') + 'K+';
        } else if (stat.getAttribute('data-suffix')) {
          text = current + stat.getAttribute('data-suffix');
        } else {
          text = current + '+';
        }
        
        stat.innerText = text;
      }, stepTime);
    });
  }

  // Course Drag/Swipe Carousel
  const track = document.querySelector('.carousel-track');
  if (track) {
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => {
      isDown = false;
    });
    track.addEventListener('mouseup', () => {
      isDown = false;
    });
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 2;
      track.style.transform = `translateX(${Math.min(0, scrollLeft + walk)}px)`;
      // Note: For a true drag carousel, setting transform or scrollLeft needs careful boundary checking.
      // We are just simulating visual movement for the prototype.
    });
  }

  // Filter Chips for Popular Courses
  const chips = document.querySelectorAll('.filter-chips .chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      // Simulated filter logic (prototype only visually updates)
      const grid = document.querySelector('.popular-grid');
      grid.style.opacity = 0;
      setTimeout(() => {
        grid.style.opacity = 1;
      }, 300);
    });
  });

  // Testimonial Carousel Buttons
  const testiTrack = document.querySelector('.testimonials-track');
  const testiPrev = document.querySelector('.testi-prev');
  const testiNext = document.querySelector('.testi-next');
  let testiIndex = 0;
  
  if (testiPrev && testiNext && testiTrack) {
    testiNext.addEventListener('click', () => {
      testiIndex = 1; // Simplistic prototype toggle
      testiTrack.style.transform = `translateX(-50%)`;
    });
    testiPrev.addEventListener('click', () => {
      testiIndex = 0;
      testiTrack.style.transform = `translateX(0)`;
    });
  }
});
