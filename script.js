const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const sections = [...document.querySelectorAll("main section[id]")];
const revealElements = document.querySelectorAll(".reveal");
const backToTop = document.querySelector(".back-to-top");
const copyButton = document.querySelector(".copy-email");
const copyToast = document.querySelector(".copy-toast");

document.getElementById("year").textContent = new Date().getFullYear();

const setMenu = (open) => {
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navLinks.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
};

navToggle.addEventListener("click", () => {
  setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    navToggle.focus();
  }
});

const updateOnScroll = () => {
  const scrollY = window.scrollY;
  header.classList.toggle("scrolled", scrollY > 24);
  backToTop.classList.toggle("visible", scrollY > 600);

  let activeId = "";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 180) activeId = section.id;
  });

  navAnchors.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });
};

window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  revealElements.forEach((element) => {
    if (!element.closest(".hero")) observer.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const showToast = (message) => {
  copyToast.textContent = message;
  copyToast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => copyToast.classList.remove("visible"), 2200);
};

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyButton.querySelector(".copy-label").textContent = "Email Copied";
    showToast("Email copied to clipboard");
  } catch {
    const field = document.createElement("textarea");
    field.value = email;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(field);
    if (copied) {
      copyButton.querySelector(".copy-label").textContent = "Email Copied";
      showToast("Email copied to clipboard");
    } else {
      showToast("Could not copy email");
    }
  }
});
