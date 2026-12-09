(() => {
  /* ----------------------------------------
   * Shared Highlight Helper
   * ---------------------------------------- */
  let activeHighlightTimer = null;

  const highlightCard = (card) => {
    if (!card) return;
    document.querySelectorAll(".card.is-highlighted, .sidebar-footer.is-highlighted").forEach((el) => {
      el.classList.remove("is-highlighted");
    });

    card.classList.add("is-highlighted");
    if (activeHighlightTimer !== null) {
      window.clearTimeout(activeHighlightTimer);
    }
    activeHighlightTimer = window.setTimeout(() => {
      card.classList.remove("is-highlighted");
      activeHighlightTimer = null;
    }, 1100);
  };

  /* ----------------------------------------
   * Mobile Drawer & Sidebar Navigation
   * ---------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("siteSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  const navLinks = document.querySelectorAll(".nav-link");
  const brandLogo = document.getElementById("brandLogo");
  const visitUsBtn = document.getElementById("visitUsBtn");
  const sidebarLocation = document.getElementById("sidebarLocation");
  const mobileMediaQuery = window.matchMedia("(max-width: 768px)");

  const setSidebarState = (isOpen) => {
    if (!menuToggle || !sidebar || !backdrop) return;
    sidebar.classList.toggle("is-open", isOpen);
    backdrop.classList.toggle("is-visible", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  };

  if (menuToggle && sidebar && backdrop) {
    menuToggle.addEventListener("click", () => {
      setSidebarState(!sidebar.classList.contains("is-open"));
    });

    backdrop.addEventListener("click", () => {
      setSidebarState(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
        setSidebarState(false);
        menuToggle.focus();
      }
    });

    mobileMediaQuery.addEventListener("change", (event) => {
      if (!event.matches) {
        setSidebarState(false);
      }
    });
  }

  const activateNavLink = (targetLink) => {
    navLinks.forEach((item) => {
      item.classList.remove("is-active");
      item.removeAttribute("aria-current");
    });
    if (targetLink) {
      targetLink.classList.add("is-active");
      targetLink.setAttribute("aria-current", "page");
    }
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      activateNavLink(link);

      if (mobileMediaQuery.matches) {
        setSidebarState(false);
      }

      const targetId = link.dataset.target;
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
        highlightCard(targetCard);
      }
    });
  });

  if (brandLogo) {
    brandLogo.addEventListener("click", (event) => {
      event.preventDefault();
      const homeLink = document.querySelector('.nav-link[data-target="carouselCard"]');
      activateNavLink(homeLink);
      if (mobileMediaQuery.matches) {
        setSidebarState(false);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      highlightCard(document.getElementById("carouselCard"));
    });
  }

  if (visitUsBtn) {
    visitUsBtn.addEventListener("click", (event) => {
      event.preventDefault();
      if (mobileMediaQuery.matches) {
        setSidebarState(true);
      }
      highlightCard(sidebarLocation || document.getElementById("infoCard"));
    });
  }

  /* ----------------------------------------
   * Container 1: 3-Slide Auto-Playing Carousel
   * ---------------------------------------- */
  const carouselCard = document.getElementById("carouselCard");
  const carouselTrack = document.getElementById("carouselTrack");
  const carouselDots = document.querySelectorAll(".carousel-dot");
  const carouselCtas = document.querySelectorAll(".carousel-cta");

  let goToSlide = () => {};

  if (carouselCard && carouselTrack && carouselDots.length > 0) {
    const totalSlides = carouselDots.length;
    let activeSlide = 0;
    let autoPlayTimer = null;

    goToSlide = (index) => {
      activeSlide = (index + totalSlides) % totalSlides;
      carouselTrack.style.transform = `translateX(-${activeSlide * 100}%)`;

      carouselDots.forEach((dot, dotIndex) => {
        const isCurrent = dotIndex === activeSlide;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", String(isCurrent));
      });
    };

    const startAutoPlay = () => {
      stopAutoPlay();
      autoPlayTimer = window.setInterval(() => {
        goToSlide(activeSlide + 1);
      }, 4000);
    };

    const stopAutoPlay = () => {
      if (autoPlayTimer !== null) {
        window.clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    };

    carouselDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
        startAutoPlay();
      });
    });

    carouselCtas.forEach((cta) => {
      cta.addEventListener("click", (event) => {
        event.preventDefault();
        const target = document.getElementById("specialsCard");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "nearest" });
          highlightCard(target);
        }
      });
    });

    carouselCard.addEventListener("mouseenter", stopAutoPlay);
    carouselCard.addEventListener("mouseleave", startAutoPlay);
    carouselCard.addEventListener("focusin", stopAutoPlay);
    carouselCard.addEventListener("focusout", startAutoPlay);

    startAutoPlay();
  }

  /* ----------------------------------------
   * Container 3: Popular Dishes Arrow Slider
   * ---------------------------------------- */
  const popularDishes = [
    {
      title: "Masala Dosa",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
      alt: "Crispy Masala Dosa served with coconut chutney and sambar",
      description:
        "Crisp fermented rice crepe filled with spiced potato masala, coconut chutney, and hot sambar."
    },
    {
      title: "Paneer Tikka",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",
      alt: "Spiced Paneer Tikka cooked with herbs and rich gravy",
      description:
        "Soft cottage cheese cubes marinated in yogurt and spices, roasted over glowing charcoal."
    },
    {
      title: "Butter Chicken",
      image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=900&q=80",
      alt: "Classic Butter Chicken simmered in rich tomato gravy",
      description:
        "Tandoor-grilled chicken simmered in a velvety tomato, butter, and roasted fenugreek gravy."
    }
  ];

  const sliderPrev = document.getElementById("sliderPrev");
  const sliderNext = document.getElementById("sliderNext");
  const sliderImage = document.getElementById("sliderImage");
  const sliderCaption = document.getElementById("sliderCaption");
  const sliderTitle = document.getElementById("sliderTitle");
  const sliderCounter = document.getElementById("sliderCounter");
  const sliderDesc = document.getElementById("sliderDesc");

  let showDish = () => {};

  if (
    sliderPrev &&
    sliderNext &&
    sliderImage &&
    sliderCaption &&
    sliderTitle &&
    sliderCounter &&
    sliderDesc
  ) {
    let dishIndex = 0;
    let dishFadeTimeout = null;

    showDish = (nextIndex) => {
      dishIndex = (nextIndex + popularDishes.length) % popularDishes.length;
      const dish = popularDishes[dishIndex];

      if (dishFadeTimeout !== null) {
        window.clearTimeout(dishFadeTimeout);
      }

      sliderImage.classList.add("is-fading");
      sliderCaption.classList.add("is-fading");

      dishFadeTimeout = window.setTimeout(() => {
        sliderImage.src = dish.image;
        sliderImage.alt = dish.alt;
        sliderTitle.textContent = dish.title;
        sliderCounter.textContent = `${dishIndex + 1} / ${popularDishes.length}`;
        sliderDesc.textContent = dish.description;

        sliderImage.classList.remove("is-fading");
        sliderCaption.classList.remove("is-fading");
      }, 170);
    };

    sliderPrev.addEventListener("click", () => {
      showDish(dishIndex - 1);
    });

    sliderNext.addEventListener("click", () => {
      showDish(dishIndex + 1);
    });
  }

  /* ----------------------------------------
   * Container 5: Veg / Non-Veg Specials Tabs
   * & Header Course Filter Integration
   * ---------------------------------------- */
  const THUMBS = {
    paneer: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=200&q=80",
    dal: "https://plus.unsplash.com/premium_photo-1675727579542-ad785e1cee41?auto=format&fit=crop&w=200&q=80",
    biryani: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=200&q=80",
    butterChicken: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=200&q=80",
    curry: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=200&q=80",
    tandoori: "https://images.unsplash.com/photo-1727280376746-b89107a5b0df?auto=format&fit=crop&w=200&q=80",
    thali: "https://plus.unsplash.com/premium_photo-1698500035173-fdea60f9294e?auto=format&fit=crop&w=200&q=80",
    dosa: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=200&q=80",
    dessert: "https://images.unsplash.com/photo-1593701461250-d7b22dfd3a77?auto=format&fit=crop&w=200&q=80"
  };

  const specialsCatalog = {
    all: {
      vegLabel: "A \u00B7 Veg Specials",
      nonvegLabel: "B \u00B7 Non-Veg Specials",
      veg: [
        { name: "Paneer Butter Masala", price: "\u20B9320", thumb: THUMBS.paneer },
        { name: "Dal Tadka & Jeera Rice", price: "\u20B9260", thumb: THUMBS.dal },
        { name: "Subz Dum Biryani", price: "\u20B9290", thumb: THUMBS.biryani }
      ],
      nonveg: [
        { name: "Butter Chicken", price: "\u20B9380", thumb: THUMBS.butterChicken },
        { name: "Mutton Rogan Josh", price: "\u20B9450", thumb: THUMBS.curry },
        { name: "Chicken Hyderabadi Biryani", price: "\u20B9360", thumb: THUMBS.biryani }
      ]
    },
    starters: {
      vegLabel: "A \u00B7 Veg Starters",
      nonvegLabel: "B \u00B7 Non-Veg Starters",
      veg: [
        { name: "Charcoal Paneer Tikka", price: "\u20B9280", thumb: THUMBS.paneer },
        { name: "Crispy Masala Dosa", price: "\u20B9240", thumb: THUMBS.dosa },
        { name: "Tandoori Aloo Nazakat", price: "\u20B9230", thumb: THUMBS.tandoori }
      ],
      nonveg: [
        { name: "Tandoori Chicken Tikka", price: "\u20B9340", thumb: THUMBS.tandoori },
        { name: "Mutton Seekh Kebab", price: "\u20B9390", thumb: THUMBS.butterChicken },
        { name: "Spiced Malabar Fry", price: "\u20B9360", thumb: THUMBS.curry }
      ]
    },
    mains: {
      vegLabel: "A \u00B7 Veg Mains",
      nonvegLabel: "B \u00B7 Non-Veg Mains",
      veg: [
        { name: "Paneer Butter Masala", price: "\u20B9320", thumb: THUMBS.paneer },
        { name: "Homestyle Veg Thali", price: "\u20B9340", thumb: THUMBS.thali },
        { name: "Subz Dum Biryani", price: "\u20B9290", thumb: THUMBS.biryani }
      ],
      nonveg: [
        { name: "Classic Butter Chicken", price: "\u20B9380", thumb: THUMBS.butterChicken },
        { name: "Mutton Rogan Josh", price: "\u20B9450", thumb: THUMBS.curry },
        { name: "Chicken Hyderabadi Biryani", price: "\u20B9360", thumb: THUMBS.biryani }
      ]
    },
    desserts: {
      vegLabel: "A \u00B7 Classic Sweets",
      nonvegLabel: "B \u00B7 House Desserts",
      veg: [
        { name: "Warm Gulab Jamun (2 pcs)", price: "\u20B9140", thumb: THUMBS.dessert },
        { name: "Kesar Rasmalai", price: "\u20B9180", thumb: THUMBS.dessert },
        { name: "Matka Clay-Pot Phirni", price: "\u20B9160", thumb: THUMBS.dal }
      ],
      nonveg: [
        { name: "Moong Dal Halwa", price: "\u20B9190", thumb: THUMBS.dessert },
        { name: "Malai Pistachio Kulfi", price: "\u20B9170", thumb: THUMBS.dessert },
        { name: "Caramel Custard", price: "\u20B9160", thumb: THUMBS.dal }
      ]
    }
  };

  let activeCourse = "all";
  let activeDietTab = "veg";

  const specialsCard = document.getElementById("specialsCard");
  const tabVeg = document.getElementById("tabVeg");
  const tabNonVeg = document.getElementById("tabNonVeg");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const specialsList = document.getElementById("specialsList");
  const filterPills = document.querySelectorAll(".filter-pill");

  if (tabButtons.length > 0 && specialsList) {
    let tabFadeTimeout = null;

    const renderSpecials = (course, category) => {
      const courseData = specialsCatalog[course] || specialsCatalog.all;
      const items = courseData[category];
      if (!items) return;

      if (tabVeg) tabVeg.textContent = courseData.vegLabel;
      if (tabNonVeg) tabNonVeg.textContent = courseData.nonvegLabel;

      if (tabFadeTimeout !== null) {
        window.clearTimeout(tabFadeTimeout);
      }

      specialsList.classList.add("is-fading");

      tabFadeTimeout = window.setTimeout(() => {
        specialsList.replaceChildren(
          ...items.map((dish) => {
            const li = document.createElement("li");
            li.className = "specials-item";

            const dishWrap = document.createElement("div");
            dishWrap.className = "specials-dish";

            const img = document.createElement("img");
            img.className = "specials-thumb";
            img.src = dish.thumb;
            img.alt = "";

            const nameSpan = document.createElement("span");
            nameSpan.className = "specials-name";
            nameSpan.textContent = dish.name;

            dishWrap.append(img, nameSpan);

            const priceSpan = document.createElement("span");
            priceSpan.className = "specials-price";
            priceSpan.textContent = dish.price;

            li.append(dishWrap, priceSpan);
            return li;
          })
        );
        specialsList.classList.remove("is-fading");
      }, 140);
    };

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        if (!category || btn.classList.contains("is-active")) return;

        activeDietTab = category;
        tabButtons.forEach((item) => {
          item.classList.remove("is-active");
          item.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");

        renderSpecials(activeCourse, activeDietTab);
      });
    });

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const selectedCourse = pill.dataset.filter || "all";
        activeCourse = selectedCourse;

        filterPills.forEach((item) => {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });
        pill.classList.add("is-active");
        pill.setAttribute("aria-pressed", "true");

        renderSpecials(activeCourse, activeDietTab);

        if (selectedCourse === "starters") {
          goToSlide(2);
          showDish(1);
        } else if (selectedCourse === "mains") {
          goToSlide(1);
          showDish(2);
        } else if (selectedCourse === "all") {
          goToSlide(0);
          showDish(0);
        }

        highlightCard(specialsCard);
      });
    });
  }

  /* ----------------------------------------
   * Container 6: Customer Reviews Arrow Slider
   * ---------------------------------------- */
  const guestReviews = [
    {
      stars: "\u2605\u2605\u2605\u2605\u2605",
      rating: "4.9",
      quote:
        '"Warm homestyle flavours and the freshest rotis in Koregaon Park. Our weekend family favourite."',
      author: "Ananya Deshmukh",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
    },
    {
      stars: "\u2605\u2605\u2605\u2605\u2605",
      rating: "4.8",
      quote:
        '"The Hyderabadi biryani and paneer tikka are consistently great, and the service is always welcoming."',
      author: "Rohan Kulkarni",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
    },
    {
      stars: "\u2605\u2605\u2605\u2605\u2605",
      rating: "5.0",
      quote:
        '"Loved the crispy masala dosa and calm dining room. Reasonable prices for generous portions."',
      author: "Meera Joshi",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    }
  ];

  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");
  const reviewBody = document.getElementById("reviewBody");
  const reviewRating = document.getElementById("reviewRating");
  const reviewQuote = document.getElementById("reviewQuote");
  const reviewAuthor = document.getElementById("reviewAuthor");
  const reviewAvatar = document.getElementById("reviewAvatar");
  const reviewCounter = document.getElementById("reviewCounter");

  if (
    reviewPrev &&
    reviewNext &&
    reviewBody &&
    reviewRating &&
    reviewQuote &&
    reviewAuthor &&
    reviewAvatar &&
    reviewCounter
  ) {
    let reviewIndex = 0;
    let reviewFadeTimeout = null;

    const showReview = (nextIndex) => {
      reviewIndex = (nextIndex + guestReviews.length) % guestReviews.length;
      const review = guestReviews[reviewIndex];

      if (reviewFadeTimeout !== null) {
        window.clearTimeout(reviewFadeTimeout);
      }

      reviewBody.classList.add("is-fading");

      reviewFadeTimeout = window.setTimeout(() => {
        reviewRating.setAttribute("aria-label", `Rated ${review.rating} out of 5`);
        reviewRating.textContent = review.stars;
        reviewQuote.textContent = review.quote;
        reviewAuthor.textContent = review.author;
        reviewAvatar.src = review.avatar;
        reviewAvatar.alt = review.author;
        reviewCounter.textContent = `${reviewIndex + 1} / ${guestReviews.length}`;

        reviewBody.classList.remove("is-fading");
      }, 170);
    };

    reviewPrev.addEventListener("click", () => {
      showReview(reviewIndex - 1);
    });

    reviewNext.addEventListener("click", () => {
      showReview(reviewIndex + 1);
    });
  }
})();
