const hamburger = document.querySelector(".hamburger");
const nav1 = document.querySelector(".nav1");

hamburger.addEventListener("click", function(){
    nav1.classList.toggle("active");
});



const reviews = [
  {
    name: "Liam Sina",
    time: "2 months ago",
    rating: 4,
    text: "",
    color: "#7c8fa4",
    initials: "L",
    badge: true
  },
  {
    name: "Con Crisa",
    time: "2 months ago",
    rating: 4,
    text: "",
    color: "#c0392b",
    initials: "C",
    badge: true
  },
  {
    name: "Luke S",
    time: "3 months ago",
    rating: 5,
    text: "I've been to Posto Matto many times over the past couple of years, and it continues to impress me every single time.",
    color: "#6b4fa3",
    initials: "L",
    badge: false
  },
  {
    name: "Loanne Bezuidenhout",
    time: "5 months ago",
    rating: 5,
    text: "The food was absolutely delicious, I bit my cheek and lip so many times over the course of the evening that I just couldn't stop eating.",
    color: "#c89040",
    initials: "LB",
    badge: false
  },
  {
    name: "Marco Felici",
    time: "1 month ago",
    rating: 5,
    text: "Authentic Italian dining at its finest. The risotto was creamy and perfectly seasoned. Staff were warm and welcoming.",
    color: "#2e7d5e",
    initials: "MF",
    badge: true
  },
  {
    name: "Sara Nolan",
    time: "4 months ago",
    rating: 4,
    text: "Lovely restaurant with a great wine list. The pasta dishes were excellent and the desserts were a highlight.",
    color: "#a04070",
    initials: "SN",
    badge: false
  },
  {
    name: "James Wu",
    time: "2 weeks ago",
    rating: 5,
    text: "Outstanding service and incredible food. The truffle pasta is a must-try. This place never disappoints.",
    color: "#355fa3",
    initials: "JW",
    badge: true
  }
];
 
const googleSVG = `<svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
</svg>`;
 
function starsHTML(rating) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    s += `<span class="c-star${i > rating ? ' empty' : ''}">★</span>`;
  }
  return s;
}
 
const inner = document.getElementById('sliderInner');
 
reviews.forEach(r => {
  const card = document.createElement('div');
  card.className = 'review-card';
  card.innerHTML = `
    <div class="card-top">
      <div class="card-user">
        <div class="card-avatar" style="background:${r.color};">
          ${r.initials}
          ${r.badge ? '<div class="badge"></div>' : ''}
        </div>
        <div>
          <div class="reviewer-name">${r.name}</div>
          <div class="reviewer-time">${r.time}</div>
        </div>
      </div>
      <div class="google-icon">${googleSVG}</div>
    </div>
    <div class="card-stars">${starsHTML(r.rating)}</div>
    ${r.text ? `<div class="card-text">${r.text}</div>` : ''}
  `;
  inner.appendChild(card);
});
 
const VISIBLE = 4;
const total = reviews.length - VISIBLE;
let current = 0;
 
const dotsRow = document.getElementById('dotsRow');
for (let i = 0; i <= total; i++) {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.onclick = () => goTo(i);
  dotsRow.appendChild(d);
}
 
function updateDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === current);
  });
}
 
function goTo(idx) {
  current = Math.max(0, Math.min(idx, total));
  const cardEl = inner.children[0];
  if (!cardEl) return;
  const cardW = cardEl.offsetWidth + 12;
  inner.style.transform = `translateX(-${current * cardW}px)`;
  updateDots();
}
 
document.getElementById('prevBtn').onclick = () => goTo(current - 1);
document.getElementById('nextBtn').onclick = () => goTo(current + 1);