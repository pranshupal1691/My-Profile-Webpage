// JavaScript for interactivity

// Chat button functionality
const chatButton = document.querySelector('button');
if (chatButton) {
  chatButton.addEventListener('click', function() {
    window.open('https://www.instagram.com/er.pranshu_pal/?__pwa=1', '_blank');
  });
}

// Search button functionality
const searchButton = document.querySelector('button:last-of-type');
const searchInput = document.querySelector('input[type="text"]');
if (searchButton && searchInput) {
  searchButton.addEventListener('click', function() {
    const query = searchInput.value.trim();
    if (query) {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      window.open(searchUrl, '_blank');
    } else {
      alert('Please enter a search term.');
    }
  });
}

// Contact link functionality
const contactLink = document.getElementById('contact-link');
if (contactLink) {
  contactLink.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Contact Information:\n\nEmail: pranshupal1691@gmail.com\nPhone: 9695077599');
  });
}

// About link functionality
const aboutLink = document.getElementById('about-link');
if (aboutLink) {
  aboutLink.addEventListener('click', function() {
    window.open('https://gpalapurbudaun.in/Default.aspx', '_blank');
  });
}

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navUl = document.querySelector('nav ul');
if (hamburger && navUl) {
  hamburger.addEventListener('click', () => {
    navUl.classList.toggle('active');
  });
}
