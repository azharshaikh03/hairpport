// Mobile Navigation Toggle
const hamburger = document.querySelector(&#39;.hamburger&#39;);
const navMenu = document.querySelector(&#39;.nav-menu&#39;);

hamburger.addEventListener(&#39;click&#39;, () => {
    hamburger.classList.toggle(&#39;active&#39;);
    navMenu.classList.toggle(&#39;active&#39;);
});

// Close mobile menu when clicking on a link
document.querySelectorAll(&#39;.nav-link&#39;).forEach(n => n.addEventListener(&#39;click&#39;, () => {
    hamburger.classList.remove(&#39;active&#39;);
    navMenu.classList.remove(&#39;active&#39;);
}));

// Header background on scroll
window.addEventListener(&#39;scroll&#39;, () => {
    const header = document.querySelector(&#39;.header&#39;);
    if (window.scrollY > 100) {
        header.style.background = &#39;rgba(0, 0, 0, 0.98)&#39;;
    } else {
        header.style.background = &#39;rgba(0, 0, 0, 0.95)&#39;;
    }
});

// Testimonial Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(&#39;.testimonial&#39;);

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.toggle(&#39;active&#39;, i === index);
    });
}

setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Smooth scrolling for anchor links
document.querySelectorAll(&#39;a[href^="#"]&#39;).forEach(anchor => {
    anchor.addEventListener(&#39;click&#39;, function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute(&#39;href&#39;));
        if (target) {
            target.scrollIntoView({
                behavior: &#39;smooth&#39;,
                block: &#39;start&#39;
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: &#39;0px 0px -50px 0px&#39;
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = &#39;1&#39;;
            entry.target.style.transform = &#39;translateY(0)&#39;;
        }
    });
}, observerOptions);

// Observe all cards and features
document.querySelectorAll(&#39;.service-card, .feature&#39;).forEach(el => {
    el.style.opacity = &#39;0&#39;;
    el.style.transform = &#39;translateY(30px)&#39;;
    el.style.transition = &#39;opacity 0.6s ease, transform 0.6s ease&#39;;
    observer.observe(el);
});

// Form handling (for contact page later)
function handleFormSubmit(form) {
    const formData = new FormData(form);
    const name = formData.get(&#39;name&#39;);
    const phone = formData.get(&#39;phone&#39;);
    
    // Simulate form submission
    alert(`Thank you ${name}! We&#39;ll contact you on ${phone} soon.`);
    form.reset();
    
    // WhatsApp redirect as backup
    window.open(`https://wa.me/919975902351?text=Hi, I&#39;m ${name}. Please book appointment.`, &#39;_blank&#39;);
}

// Gallery lightbox (for gallery page)
function openLightbox(src) {
    const lightbox = document.createElement(&#39;div&#39;);
    lightbox.className = &#39;lightbox&#39;;
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${src}" alt="Gallery Image">
            <span class="close-lightbox"><i class="fas fa-times"></i></span>
        </div>
    `;
    document.body.appendChild(lightbox);
    lightbox.querySelector(&#39;.close-lightbox&#39;).onclick = () => lightbox.remove();
    lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.remove(); };
}
