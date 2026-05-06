window.addEventListener('load', () => {
  document.body.classList.add('page-loaded');

  // Function to update background color based on active section
  const updateBackgroundColor = () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + window.innerHeight / 2;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.id;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        // Map section IDs to background colors
        const colorMap = {
          'home': 'var(--bg-home)',
          'about': 'var(--bg-about)',
          'education': 'var(--bg-education)',
          'projects': 'var(--bg-projects)',
          'contact': 'var(--bg-contact)'
        };

        document.body.style.backgroundColor = colorMap[sectionId] || 'var(--bg-home)';
      }
    });
  };

  // Initial call
  updateBackgroundColor();

  // Update on scroll
  window.addEventListener('scroll', updateBackgroundColor);

  // Update on resize
  window.addEventListener('resize', updateBackgroundColor);
});

