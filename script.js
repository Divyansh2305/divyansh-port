
const typingText = document.createElement("span");
typingText.id = "typing-text";
document.querySelector(".header p").after(typingText);

const roles = [
  "Frontend Developer 💻",
  "JavaScript Enthusiast ⚡",
  "React Learner ⚛️",
  "Creative Coder 🎨",
];
let index = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const current = roles[index];
  typingText.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;

  if (charIndex === current.length && !deleting) {
    deleting = true;
    setTimeout(typeEffect, 1200);
    return;
  } else if (charIndex === 0 && deleting) {
    deleting = false;
    index = (index + 1) % roles.length;
  }

  setTimeout(typeEffect, deleting ? 80 : 120);
}
typeEffect();


const cards = document.querySelectorAll(".card");
function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      card.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", showOnScroll);
showOnScroll();



document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
});


document.getElementById("downloadResume")?.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = "Divyansh_Rathore_Resume.pdf";
  a.download = "Divyansh_Rathore_Resume.pdf";
  a.click();
});


document.getElementById("contactForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = `Thank you, ${name || "there"}! I’ll reach you at ${email || "your email"} soon.`;
  
 // document.getElementById("status").textContent = message;
  alert(message); // 👈 This line shows popup
  
  this.reset();
});



const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle?.addEventListener("click", () => navLinks.classList.toggle("active"));


document.querySelectorAll(".nav-links a").forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    navLinks.classList.remove("active");
    const target = document.querySelector(a.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

const particles = Array.from({ length: 50 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: Math.random() * 2 + 1,
  dx: (Math.random() - 0.5) * 0.6,
  dy: (Math.random() - 0.5) * 0.6,
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(0,234,255,0.7)";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > innerWidth) p.dx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.dy *= -1;
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});


const skillFills = document.querySelectorAll(".skill-bar .fill");
if (skillFills.length) {
  const barsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.getAttribute("data-fill");
        barsObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });
  skillFills.forEach(f => {
    f.style.width = "0";
    barsObserver.observe(f);
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const projectCanvas = document.getElementById("projectsChart");
  if (projectCanvas) {
    new Chart(projectCanvas, {
      type: "bar",
      data: {
        labels: ["HTML", "CSS", "JavaScript", "React.js"],
        datasets: [{
          data: [3, 1, 2, 4],
          backgroundColor: [
            "rgba(255,99,132,0.75)",
            "rgba(54,162,235,0.75)",
            "rgba(255,206,86,0.75)",
            "rgba(75,192,192,0.75)"
          ],
          borderColor: "#fff",
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" } },
          x: { ticks: { color: "#fff" }, grid: { display: false } }
        }
      }
    });
  }

  const skillsCanvas = document.getElementById("skillsPieChart");
  if (skillsCanvas) {
    new Chart(skillsCanvas, {
      type: "doughnut",
      data: {
        labels: ["HTML", "CSS", "JavaScript", "React.js", "Git & GitHub"],
        datasets: [{
          data: [95, 90, 80, 70, 75],
          backgroundColor: ["#e34c26", "#264de4", "#f7df1e", "#61dbfb", "#171515"],
          borderColor: "#0f1724",
          borderWidth: 2
        }]
      },
      options: {
        cutout: "50%",
        plugins: {
          legend: { labels: { color: "#fff" }, position: "bottom" },
          title: { display: true, text: "Skill Distribution", color: "#00eaff" }
        }
      }
    });
  }
});
