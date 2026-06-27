const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("main section[id]");
const revealItems = document.querySelectorAll(".reveal");
const glow = document.querySelector(".cursor-glow");
const backToTop = document.getElementById("back-to-top");

// 1. Mobile Menu Toggle
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    document.body.classList.toggle("menu-open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });
}

// 2. Scroll Reveal Animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealItems.forEach((item) => observer.observe(item));

// 3. Active Link & Back to Top on Scroll
const handleScroll = () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });

  // Back to Top visibility
  if (backToTop) {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }
};

window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 4. UX Optimization: Cursor Glow
if (glow) {
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("mousemove", (event) => {
      glow.style.setProperty('--x', `${event.clientX}px`);
      glow.style.setProperty('--y', `${event.clientY}px`);
    });
  } else {
    glow.style.display = 'none';
  }
}

// 5. Typing Effect
const typingTextElement = document.querySelector(".typing-text");
const roles = ["Fullstack Web Developer", "UI/UX Enthusiast", "Flutter Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;

const typeEffect = () => {
  if (!typingTextElement) return;
  const currentRole = roles[roleIndex];
  
  if (isDeleting) {
    typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    typingDelay = 50;
  } else {
    typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    typingDelay = 100;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    typingDelay = 2000; // Pause at end of word
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingDelay = 500; // Pause before new word
  }

  setTimeout(typeEffect, typingDelay);
};

if (typingTextElement) {
  setTimeout(typeEffect, 1000);
}

// 6. Project Filter Logic
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterBtns.length > 0 && projectCards.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove("active"));
      // Add active to clicked
      btn.classList.add("active");
      
      const filterValue = btn.getAttribute("data-filter");
      
      projectCards.forEach(card => {
        if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// 7. Custom Modal Helper Functions
const customModal = document.getElementById("custom-modal");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalIcon = customModal ? customModal.querySelector(".modal-icon i") : null;
const modalIconContainer = customModal ? customModal.querySelector(".modal-icon") : null;
const modalCloseBtn = document.getElementById("modal-close-btn");

const showModal = (title, message, isSuccess) => {
  if (!customModal) return;
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  
  if (isSuccess) {
    modalIcon.className = "ph ph-check-circle";
    modalIconContainer.classList.remove("error");
  } else {
    modalIcon.className = "ph ph-x-circle";
    modalIconContainer.classList.add("error");
  }
  
  customModal.classList.add("active");
};

if (modalCloseBtn && customModal) {
  modalCloseBtn.addEventListener("click", () => {
    customModal.classList.remove("active");
  });
  
  customModal.addEventListener("click", (e) => {
    if (e.target === customModal) {
      customModal.classList.remove("active");
    }
  });
}

// 8. Contact Form AJAX Submission
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async function(event) {
    event.preventDefault(); // Mencegah reload halaman
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="ph ph-spinner icon-md" style="animation: spin 1s linear infinite;"></i> Mengirim...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.7";

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        body: new FormData(contactForm),
        headers: {
            'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        showModal("Berhasil!", "Pesan Anda telah berhasil terkirim. Saya akan segera menghubungi Anda kembali.", true);
        contactForm.reset(); // Kosongkan form
      } else {
        showModal("Gagal Mengirim", "Terjadi kesalahan. Pastikan alamat email Anda sudah benar.", false);
      }
    } catch (error) {
      showModal("Koneksi Bermasalah", "Gagal mengirim pesan. Silakan periksa jaringan internet Anda.", false);
    } finally {
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = "1";
    }
  });
}
