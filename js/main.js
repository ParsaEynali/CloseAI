
/* ========================================
   CLOSEAI - MAIN JAVASCRIPT
======================================== */


/* ========================================
   01. MOBILE NAVIGATION
======================================== */


/* ========================================
   MOBILE NAVIGATION
======================================== */

const mobileMenuButton = document.querySelector(
    ".mobile-menu-button"
);

const mobileNavigation = document.querySelector(
    "#mobile-navigation"
);

if (mobileMenuButton && mobileNavigation) {

    const navigationLinks =
        mobileNavigation.querySelectorAll("a");


    const closeMobileMenu = () => {

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        mobileMenuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        mobileNavigation.classList.remove("is-open");

    };


    const openMobileMenu = () => {

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "true"
        );

        mobileMenuButton.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        mobileNavigation.classList.add("is-open");

    };


    mobileMenuButton.addEventListener("click", () => {

        const isOpen =
            mobileMenuButton.getAttribute("aria-expanded") === "true";

        if (isOpen) {

            closeMobileMenu();

        } else {

            openMobileMenu();

        }

    });


    navigationLinks.forEach((link) => {

        link.addEventListener("click", closeMobileMenu);

    });


    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    });

}

/* ========================================
   17. SCROLL REVEAL
======================================== */

document.documentElement.classList.add("js-motion");

const animatedSections = document.querySelectorAll(".section");

const sectionObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


animatedSections.forEach((section) => {

    sectionObserver.observe(section);

});
/* ========================================
   FAQ SMOOTH CLOSE
======================================== */


/* ========================================
   FAQ ACCORDION
======================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const summary = item.querySelector("summary");

    summary.addEventListener("click", (event) => {

        // Close the current item
        if (item.open) {

            event.preventDefault();

            item.classList.add("is-closing");

            const answer = item.querySelector(".faq-answer");

            answer.addEventListener("transitionend", () => {

                item.open = false;
                item.classList.remove("is-closing");

            }, { once: true });

            return;
        }

        // Close all other open items
        faqItems.forEach((otherItem) => {

            if (otherItem === item || !otherItem.open) {
                return;
            }

            otherItem.classList.add("is-closing");

            const answer = otherItem.querySelector(".faq-answer");

            answer.addEventListener("transitionend", () => {

                otherItem.open = false;
                otherItem.classList.remove("is-closing");

            }, { once: true });

        });

    });

});



/* ========================================
   CLOSEAI SCROLL MORPHING LOGO
======================================== */

const brandLogo = document.querySelector(".brand");

const brandMiddle = document.querySelector(".brand-middle");

const brandMiddleText = document.querySelector(
    ".brand-middle > span"
);


/* ANIMATION RANGE */
const morphStart = 150;

const morphEnd = 500;


/* ORIGINAL MIDDLE WIDTH */
let originalMiddleWidth = 0;


/* MEASURE LOGO */
const measureBrand = () => {

    originalMiddleWidth = brandMiddleText.scrollWidth;

    updateBrandMorph();

};


/* UPDATE MORPH ANIMATION */
const updateBrandMorph = () => {

    const scrollPosition = window.scrollY;

    /* NORMALIZED PROGRESS */
    let progress = (
        scrollPosition - morphStart
    ) / (
        morphEnd - morphStart
    );

    progress = Math.max(0, Math.min(progress, 1));


    /* SMOOTH SCROLL PROGRESS */
    const easedProgress =
        progress * progress * (3 - 2 * progress);


    /* MIDDLE WIDTH */
    const currentWidth =
        originalMiddleWidth * (1 - easedProgress);


    /* MIDDLE OPACITY */
    const middleOpacity =
        1 - Math.max(
            0,
            Math.min((progress - 0.45) / 0.55, 1)
        );


    /* MIDDLE LETTER SCALE */
    const middleScale =
        1 - easedProgress * 0.85;


    /* LETTER COMPRESSION */
    const compression =
        easedProgress * 1.5;


    /* BLUR */
    const blur =
        easedProgress * 2.5;


    /* APPLY ANIMATION VALUES */
    brandLogo.style.setProperty(
        "--middle-current-width",
        `${currentWidth}px`
    );

    brandLogo.style.setProperty(
        "--middle-opacity",
        middleOpacity
    );

    brandLogo.style.setProperty(
        "--middle-scale",
        middleScale
    );

    brandLogo.style.setProperty(
        "--middle-compression",
        `${compression}px`
    );

    brandLogo.style.setProperty(
        "--middle-blur",
        `${blur}px`
    );

};


/* SCROLL PERFORMANCE */
let morphFrame = null;

window.addEventListener("scroll", () => {

    if (morphFrame !== null) {
        return;
    }

    morphFrame = requestAnimationFrame(() => {

        updateBrandMorph();

        morphFrame = null;

    });

}, {
    passive: true
});


/* RESPONSIVE WIDTH */
window.addEventListener("resize", measureBrand);


/* INITIALIZE */
measureBrand();



/* ========================================
   NEWS CAROUSEL
======================================== */

const newsSlider = document.querySelector(".news-slider");

if (newsSlider) {
  const newsTrack = newsSlider.querySelector(".news-track");
  const newsCards = [...newsTrack.querySelectorAll(".news-card")];

  const previousButton = document.querySelector(".news-prev");
  const nextButton = document.querySelector(".news-next");

  const currentNumber = document.querySelector(".news-current");
  const progressBar = document.querySelector(".news-progress-bar");

  let activeNews = 0;
  let autoplayTimer = null;

  const autoplayDelay = 5000;

  function updateNewsSlider() {
    const activeCard = newsCards[activeNews];

newsCards.forEach((card, index) => {
  card.classList.remove("is-active", "is-adjacent");

  if (index === activeNews) {
    card.classList.add("is-active");
  } else {
    const distance = Math.min(
      Math.abs(index - activeNews),
      newsCards.length - Math.abs(index - activeNews)
    );

    if (distance === 1) {
      card.classList.add("is-adjacent");
    }
  }
});


    const sliderWidth = newsSlider.clientWidth;
    const cardWidth = activeCard.offsetWidth;

    const cardPosition = activeCard.offsetLeft;

    const centerOffset = (sliderWidth - cardWidth) / 2;

    const translateValue = centerOffset - cardPosition;

    newsTrack.style.transform = `translateX(${translateValue}px)`;

    currentNumber.textContent = String(activeNews + 1).padStart(2, "0");

    progressBar.style.width =
      `${((activeNews + 1) / newsCards.length) * 100}%`;
  }

  function goToNews(index) {
    activeNews = (index + newsCards.length) % newsCards.length;
    updateNewsSlider();
  }

  function nextNews() {
    goToNews(activeNews + 1);
  }

  function previousNews() {
    goToNews(activeNews - 1);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function startAutoplay() {
    stopAutoplay();

    autoplayTimer = setInterval(() => {
      nextNews();
    }, autoplayDelay);
  }

  nextButton.addEventListener("click", () => {
    nextNews();
    startAutoplay();
  });

  previousButton.addEventListener("click", () => {
    previousNews();
    startAutoplay();
  });

  newsSlider.addEventListener("mouseenter", stopAutoplay);
  newsSlider.addEventListener("mouseleave", startAutoplay);

  newsSlider.addEventListener("focusin", stopAutoplay);
  newsSlider.addEventListener("focusout", (event) => {
    if (!newsSlider.contains(event.relatedTarget)) {
      startAutoplay();
    }
  });

  window.addEventListener("resize", updateNewsSlider);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (reducedMotion.matches) {
    startAutoplay();
  }

  updateNewsSlider();
}
