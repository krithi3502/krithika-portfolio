
// Mobile navigation

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {

    function closeMenu() {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
    }

    // Open and close hamburger menu
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute(
            'aria-label', open ? 'Close menu' : 'Open menu'
        );
    });

    // Close when clicking a navigation link
    nav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', closeMenu);
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (event) => {
        if (!nav.contains(event.target) &&
            !toggle.contains(event.target)) {
            closeMenu();
        }
    });

    // Close when scrolling
    window.addEventListener('scroll', closeMenu, {
        passive: true
    });

    // Close when pressing Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}

// Automatically update footer year
document.querySelector('#year').textContent =
    new Date().getFullYear();

document.querySelectorAll('a[download]').forEach(link => {
  link.addEventListener('click', async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(link.href);

      if (!response.ok) {
        throw new Error('Resume not found');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'Krithika_D_Resume.pdf';

      document.body.appendChild(a);
      a.click();
      a.remove();

      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (error) {
      alert('Unable to download the resume. Please try again.');
    }
  });
});

if ('IntersectionObserver' in window) {
  const elements = document.querySelectorAll(
    '.section, .metrics, .contact, .project-card, .skill-card'
  );

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  elements.forEach(element => {
    element.classList.add('scroll-hidden');
    observer.observe(element);
  });
}

// Gentle snowfall animation

const snowContainer = document.createElement('div');
snowContainer.className = 'snow-container';
snowContainer.setAttribute('aria-hidden', 'true');
document.body.appendChild(snowContainer);

for (let i = 0; i < 25; i++) {
  const snowflake = document.createElement('span');
  snowflake.className = 'snowflake';

  const size = Math.random() * 2 + 1;

  snowflake.style.width = `${size}px`;
  snowflake.style.height = `${size}px`;
  snowflake.style.left = `${Math.random() * 100}%`;
  snowflake.style.opacity = Math.random() * 0.4 + 0.1;
  snowflake.style.animationDuration =
    `${Math.random() * 12 + 10}s`;
  snowflake.style.animationDelay =
    `${-Math.random() * 22}s`;

  snowContainer.appendChild(snowflake);
}

// Scroll-triggered achievement counters

const achievementSection = document.querySelector('.metrics');

function animateAchievements() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        const target = Number(counter.dataset.target);
        const start = Number(counter.dataset.start || 0);
        const prefix = counter.dataset.prefix || '';
        const suffix = counter.dataset.suffix || '';

        const duration = 2200;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const progress = Math.min(
                (currentTime - startTime) / duration, 1
            );

            // Smooth deceleration
            const ease = 1 - Math.pow(1 - progress, 3);

            const value = Math.round(
                start + (target - start) * ease
            );

            counter.textContent =
                prefix + value.toLocaleString('en-US') + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

if (
    achievementSection &&
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const achievementObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateAchievements();
                    achievementObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    achievementObserver.observe(achievementSection);
}
