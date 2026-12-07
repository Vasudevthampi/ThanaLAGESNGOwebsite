const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  });
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
    });
  });
});

const comparisonFrame = document.querySelector(".comparison-frame");
const comparisonBeforeImage = document.querySelector(".comparison-before img");
const comparisonAfterImage = document.querySelector(".comparison-after");
const comparisonRange = document.querySelector(".comparison-range");
const transformationTabs = document.querySelectorAll(".transformation-tab");
const transformationPairs = {
  lawn: {
    before: "assets/images/lawn-before.jpg",
    after: "assets/images/lawn-after.jpg",
    beforeAlt: "The lawn before the garden refresh",
    afterAlt: "The completed lawn transformation",
  },
  wall: {
    before: "assets/images/living-wall-before.jpg",
    after: "assets/images/living-wall-after.jpg",
    beforeAlt: "The living wall before the garden refresh",
    afterAlt: "The completed living wall transformation",
  },
};

function updateComparison() {
  comparisonFrame.style.setProperty("--split", `${comparisonRange.value}%`);
}

comparisonRange.addEventListener("input", updateComparison);

transformationTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const pair = transformationPairs[tab.dataset.pair];
    comparisonBeforeImage.src = pair.before;
    comparisonAfterImage.src = pair.after;
    comparisonBeforeImage.alt = pair.beforeAlt;
    comparisonAfterImage.alt = pair.afterAlt;
    comparisonRange.value = 50;
    updateComparison();

    transformationTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
  });
});

updateComparison();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".intro, .work-section, .transformation-section, .services, .story-section, .testimonial-section, .faq-section, .contact-section").forEach((section) => {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
}

const projectSelect = document.querySelector("#project");
const projectSelectWrap = document.querySelector(".select-wrap");
const projectSelectTrigger = document.querySelector(".select-trigger");
const projectOptionsList = document.querySelector(".select-options");
const projectOptions = [...document.querySelectorAll(".select-option")];
const projectValue = document.querySelector(".select-value");
const projectError = document.querySelector(".select-error");

function closeProjectOptions(returnFocus) {
  projectOptionsList.hidden = true;
  projectSelectTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) projectSelectTrigger.focus();
}

function focusProjectOption(index) {
  const optionIndex = (index + projectOptions.length) % projectOptions.length;
  projectOptions.forEach((option, currentIndex) => {
    option.tabIndex = currentIndex === optionIndex ? 0 : -1;
  });
  projectOptions[optionIndex].focus();
}

function openProjectOptions() {
  projectOptionsList.hidden = false;
  projectSelectTrigger.setAttribute("aria-expanded", "true");
  const selectedIndex = projectOptions.findIndex((option) => option.dataset.value === projectSelect.value);
  focusProjectOption(selectedIndex < 0 ? 0 : selectedIndex);
}

function chooseProjectOption(option) {
  projectSelect.value = option.dataset.value;
  projectValue.textContent = option.dataset.value;
  projectOptions.forEach((item) => {
    item.setAttribute("aria-selected", String(item === option));
  });
  projectSelectTrigger.removeAttribute("aria-invalid");
  projectError.hidden = true;
  projectSelect.dispatchEvent(new Event("change", { bubbles: true }));
  closeProjectOptions(true);
}

projectSelectTrigger.addEventListener("click", () => {
  if (projectSelectTrigger.getAttribute("aria-expanded") === "true") {
    closeProjectOptions(false);
  } else {
    openProjectOptions();
  }
});

projectSelectTrigger.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    openProjectOptions();
  }
});

projectOptions.forEach((option, index) => {
  option.addEventListener("click", () => chooseProjectOption(option));
  option.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      focusProjectOption(index + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      focusProjectOption(event.key === "Home" ? 0 : projectOptions.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseProjectOption(option);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeProjectOptions(true);
    } else if (event.key === "Tab") {
      event.preventDefault();
      closeProjectOptions(false);
      const focusableControls = [...contactForm.querySelectorAll("input:not(.select-native), textarea, button:not(.select-option)")];
      const triggerIndex = focusableControls.indexOf(projectSelectTrigger);
      focusableControls[triggerIndex + (event.shiftKey ? -1 : 1)]?.focus();
    }
  });
});

document.addEventListener("pointerdown", (event) => {
  if (!projectSelectWrap.contains(event.target) && projectSelectTrigger.getAttribute("aria-expanded") === "true") {
    closeProjectOptions(false);
  }
});

const contactForm = document.querySelector(".contact-form");
const formFeedback = document.querySelector(".form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!projectSelect.value) {
    projectSelectTrigger.setAttribute("aria-invalid", "true");
    projectError.hidden = false;
    projectSelectTrigger.focus();
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const project = formData.get("project");
  const message = formData.get("message");
  const phone = formData.get("phone");
  const subject = encodeURIComponent(`Garden enquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nProject: ${project}\n\n${message || "No additional details."}`,
  );
  formFeedback.textContent = "Opening your email app with the enquiry details…";
  window.location.href = `mailto:thanaltvm@gmail.com?subject=${subject}&body=${body}`;
});
