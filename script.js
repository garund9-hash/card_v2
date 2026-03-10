// Contact save functionality
document.getElementById('saveContactBtn').addEventListener('click', function() {
  const contactInfo = `BEGIN:VCARD
VERSION:3.0
FN:김태헌
N:김;태헌;;;
TITLE:SideOnAI 대표
EMAIL:th@sideonai.com
TEL;TYPE=CELL:010-1111-1111
URL:https://www.linkedin.com/
END:VCARD`;

  const blob = new Blob([contactInfo], { type: 'text/vcard' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '김태헌.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  // Button feedback with animation
  const btnText = this.querySelector('.btn-text');
  const btnIcon = this.querySelector('.btn-icon');
  const originalText = btnText.textContent;
  
  this.classList.add('saved');
  btnText.textContent = '저장 완료!';
  btnIcon.textContent = '✓';
  btnIcon.style.transform = 'scale(1.2)';
  
  setTimeout(() => {
    this.classList.remove('saved');
    btnText.textContent = originalText;
    btnIcon.textContent = '↓';
    btnIcon.style.transform = '';
  }, 2500);
});

// 3D Tilt effect on mousemove
const cardContainer = document.querySelector('.card-container');
const card = document.querySelector('.card');
const cardShadow = document.querySelector('.card-shadow');

cardContainer.addEventListener('mousemove', function(e) {
  const rect = cardContainer.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const rotateX = (y - centerY) / 25;
  const rotateY = (centerX - x) / 25;
  
  card.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  cardShadow.style.transform = `translateX(-50%) rotateX(${-rotateX}deg) rotateY(${-rotateY}deg) scale(1.1)`;
});

cardContainer.addEventListener('mouseleave', function() {
  card.style.transform = 'perspective(1500px) rotateX(0) rotateY(0) translateY(0)';
  cardShadow.style.transform = 'translateX(-50%) scale(1)';
});

// Parallax effect on character
const character = document.querySelector('.character');
cardContainer.addEventListener('mousemove', function(e) {
  const rect = cardContainer.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const moveX = (x - centerX) / 30;
  const moveY = (y - centerY) / 30;
  
  character.style.transform = `translate(${moveX}px, ${moveY - 4}px)`;
});

cardContainer.addEventListener('mouseleave', function() {
  character.style.transform = 'translate(0, -4px)';
});

// Stagger animation for contact items on load
document.addEventListener('DOMContentLoaded', function() {
  const contactItems = document.querySelectorAll('.contact-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 80);
      }
    });
  }, { threshold: 0.1 });
  
  contactItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(10px)';
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(item);
  });
});

// Add subtle glow effect on contact hover
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
  item.addEventListener('mouseenter', function() {
    const icon = this.querySelector('.contact-icon');
    icon.style.boxShadow = `0 0 20px currentColor`;
  });
  
  item.addEventListener('mouseleave', function() {
    const icon = this.querySelector('.contact-icon');
    icon.style.boxShadow = '';
  });
});
