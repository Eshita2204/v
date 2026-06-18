const CORRECT_PASSWORD = '260603';
let password = '';

function enterDigit(number) {
  if (password.length >= 6) return;
  password += number;
  updateDots();
}

function deleteDigit() {
  password = password.slice(0, -1);
  updateDots();
}

function updateDots() {
  document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.classList.toggle('active', index < password.length);
  });
}

function checkPassword() {
  const errorText = document.getElementById('errorText');
  if (password.length !== 6) {
    errorText.textContent = 'Please enter 6 digits';
    errorText.style.color = '#f06363';
    return;
  }
  if (password === CORRECT_PASSWORD) {
    errorText.textContent = 'Access granted';
    errorText.style.color = '#c7a26a';
    setTimeout(() => {
      document.getElementById('lockScreen').style.display = 'none';
      document.getElementById('loadingScreen').style.display = 'flex';
      startLoadingScreen();
    }, 700);
  } else {
    errorText.textContent = 'Incorrect passcode';
    errorText.style.color = '#f06363';
    password = '';
    updateDots();
  }
}

function startLoadingScreen() {
  const progress = document.querySelector('.progress');
  let width = 0;
  const interval = setInterval(() => {
    width += 2;
    progress.style.width = width + '%';
    if (width >= 100) {
      clearInterval(interval);
      setTimeout(showWebsite, 450);
    }
  }, 24);
}

function showWebsite() {
  document.getElementById('loadingScreen').style.display = 'none';
  const main = document.getElementById('mainContent');
  main.classList.remove('hidden');
  startTypewriter();
  requestAnimationFrame(() => {
    document.querySelectorAll('.reveal').forEach((section, index) => {
      setTimeout(() => section.classList.add('visible'), 120 * index);
    });
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const birthdayLetter = `Happy Birthday Vidhi,
HAPPY 23RD BIRTHDAY TO YOU! I hope this day is as special and amazing as you are. You deserve all the happiness and love in the world, and I am so grateful to be a part of your life.
I don't think there has been a day in a decade when I haven't thought about how lucky I am to have you in my life.You are the most important person in my life, and I am so grateful for every moment we've shared together.
I don't think there are enough words to express how much you mean to me, but I hope this letter can give you a glimpse of the love and appreciation I have for you.
You are the most beautiful soul I have ever known, and your kindness, compassion, and strength inspire me every day. You have been my rock through the toughest times, and my biggest cheerleader during the best moments.
I don't think you'll ever truly understand how much you mean to me.
I love you more than words can express  I hope this birthday is just the beginning of an amazing year filled with love, laughter, and all the things that make you happy.

Happy Birthday.
Forever grateful,
Eshita`;

function startTypewriter() {
  const container = document.getElementById('letterContent');
  if (!container) return;
  container.textContent = '';
  let index = 0;
  function type() {
    if (index < birthdayLetter.length) {
      container.textContent += birthdayLetter[index];
      index += 1;
      setTimeout(type, 16);
    }
  }
  type();
}

function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      section.classList.add('visible');
    }
  });
}

function setupFinalAudioObserver() {
  const audio = document.getElementById('finalAudio');
  const finalCover = document.getElementById('finalCover');
  if (!audio || !finalCover || !window.IntersectionObserver) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
        if (audio.paused) {
          audio.play().catch(err => console.log('Audio play failed:', err));
        }
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: [0.6] });

  observer.observe(finalCover);
}

window.addEventListener('scroll', revealOnScroll);

function showWebsite() {
  document.getElementById('loadingScreen').style.display = 'none';
  const main = document.getElementById('mainContent');
  main.classList.remove('hidden');
  startTypewriter();
  requestAnimationFrame(() => {
    document.querySelectorAll('.reveal').forEach((section, index) => {
      setTimeout(() => section.classList.add('visible'), 120 * index);
    });
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setupFinalAudioObserver();
}

document.addEventListener('keydown', (event) => {
  if (event.key >= '0' && event.key <= '9') {
    enterDigit(event.key);
  }
  if (event.key === 'Backspace') {
    deleteDigit();
  }
  if (event.key === 'Enter') {
    checkPassword();
  }
});
