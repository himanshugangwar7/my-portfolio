// Project Data
const projects = [
    {
        title: "Process Optimization Tool",
        description: "A web application to calculate and optimize chemical process parameters using thermodynamic models.",
        tech: ["Python", "Flask", "JavaScript", "D3.js"],
        category: "Engineering"
    },
    {
        title: "Inventory Dashboard",
        description: "Real-time inventory management for industrial chemicals with automated reorder alerts.",
        tech: ["HTML", "CSS", "Node.js", "Express"],
        category: "Management"
    },
    {
        title: "Sustainability Tracker",
        description: "Analyzes carbon footprint and resource usage in process industries.",
        tech: ["React", "Firebase", "CSS Grid"],
        category: "Engineering"
    },
    {
        title: "Problem Solver Bot",
        description: "An AI-powered bot that assists in troubleshooting common chemical engineering issues.",
        tech: ["OpenAI API", "Node.js", "Tailwind"],
        category: "Tech"
    }
];

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const projectsContainer = document.getElementById('projects-container');
const searchInput = document.getElementById('project-search');
const navbar = document.getElementById('navbar');

// Theme Management
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
};

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    
    // Smooth transition effect
    themeToggle.style.transform = 'scale(1.2)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 200);
});

// Project Rendering
const renderProjects = (filter = "") => {
    projectsContainer.innerHTML = "";
    const filtered = projects.filter(p => 
        p.title.toLowerCase().includes(filter.toLowerCase()) || 
        p.tech.some(t => t.toLowerCase().includes(filter.toLowerCase()))
    );

    filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join("")}
                </div>
            </div>
        `;
        projectsContainer.appendChild(card);
    });
};

searchInput.addEventListener('input', (e) => {
    renderProjects(e.target.value);
});

// Scroll Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = 'none';
    }
});

// Form Submission (Dummy)
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = "Sent!";
    btn.style.backgroundColor = "#10b981"; // Green
    
    contactForm.reset();
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
    }, 3000);
});

// Initialize
initTheme();
renderProjects();
