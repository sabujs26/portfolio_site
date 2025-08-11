
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const homeTypewriter = document.getElementById("home-typewriter");
if (homeTypewriter) {
  const text = "Hello, I'm ";
  const nameHTML = '<span class="gold">Sabuj Sheikh</span>';
  const fullText = text + nameHTML;

  let index = 0;
  let current = "";
  let isTag = false;

  function typeEffect() {
      current += fullText[index];

      if (fullText[index] === "<") isTag = true;
      if (fullText[index] === ">") isTag = false;

      homeTypewriter.innerHTML = current;
      index++;

      if (index < fullText.length) {
          setTimeout(typeEffect, isTag ? 0 : 100);
      }
  }

  typeEffect();
}

const aboutHeading = document.getElementById("about-heading");
if (aboutHeading) {
  const aboutText = "About Me";
  let index1 = 0;

  function typeHeading() {
    if (index1 <= aboutText.length) {
      aboutHeading.textContent = aboutText.substring(0, index1);
      index1++;
      setTimeout(typeHeading, 100);
    }
  }

  typeHeading();
}

function animateSkills() {
  const skills = document.querySelectorAll('.skills-list li');
  skills.forEach((skill, index) => {
    setTimeout(() => {
      skill.classList.add('slide-in');
    }, index * 300); 
  });
}

if (document.querySelector('.about-section')) {
  window.addEventListener('load', animateSkills);
}


const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let errors = [];

    if (name.length < 2) errors.push('Name must be at least 2 characters.');
    if (!validateEmail(email)) errors.push('Email is invalid.');
    if (message.length < 10) errors.push('Message must be at least 10 characters.');

    if (errors.length > 0) {
      alert('Please fix errors:\n' + errors.join('\n'));
      return;
    }

    alert('Thank you for your message, ' + name + '! (Form submission logic not implemented.)');
    form.reset();
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const darkModeBtn = document.createElement('button');
darkModeBtn.style.position = 'fixed';
darkModeBtn.style.bottom = '20px';
darkModeBtn.style.right = '20px';
darkModeBtn.style.padding = '10px';
darkModeBtn.style.border = 'none';
darkModeBtn.style.borderRadius = '50%';
darkModeBtn.style.background = 'transparent';
darkModeBtn.style.cursor = 'pointer';

const darkModeIcon = document.createElement('img');
darkModeIcon.src = 'images/dark.png'; 
darkModeIcon.alt = 'Toggle Dark Mode';
darkModeIcon.style.width = '40px';
darkModeIcon.style.height = '40px';

darkModeBtn.appendChild(darkModeIcon);
document.body.appendChild(darkModeBtn);

darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    darkModeIcon.src = 'images/dark.png'; 
  } else {
    darkModeIcon.src = 'images/dark.png'; 
  }
});


const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
  threshold: 0,
  rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('appear');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
