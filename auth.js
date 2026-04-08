"use strict";

(function () {
  const USERS_KEY = "typerareUsers";
  const SESSION_KEY = "typerareSession";
  const GUEST_RESULT_KEY = "typerareResult";

  const TYPE_PAGES = {
    type01: "sigma.html",
    type02: "aura.html",
    type03: "mindmaster.html",
    type04: "villain.html",
  };

  const TYPE_LABELS = {
    type01: "THE SELFMADE",
    type02: "AURA",
    type03: "MINDMASTER",
    type04: "NOBLE VILLAIN",
  };

  const GENERAL_MERCH = [
    {
      id: "tee-01",
      name: "TypeRare Tee",
      price: 450,
      image: "image1.png",
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "cap-01",
      name: "Rare Cap",
      price: 280,
      image: "Cap Photoshoot.jpg",
      sizes: ["One Size"],
    },
    {
      id: "case-01",
      name: "Rare Phone Case",
      price: 250,
      image: "trcase.png",
      sizes: ["iPhone 13", "iPhone 14", "iPhone 15"],
    },
    {
      id: "hoodie-01",
      name: "Rare crewneck",
      price: 550,
      image: "trcrewneck.jpg",
      sizes: ["M", "L", "XL"],
    },
    {
      id: "polo-01",
      name: "Polo Shirt",
      price: 500,
      image: "Black polo shirt on white background (1).png",
      hoverImage: "Black polo shirt details in focus.png",
      sizes: ["S", "M", "L", "XL"],
      colors: [
        {
          name: "Black",
          image: "Black polo shirt on white background (1).png",
          hoverImage: "Black polo shirt details in focus.png",
        },
        {
          name: "White",
          image: "Untitled (2) (1).png",
          hoverImage: "Untitled (2) (1).png",
        },
      ],
    },
  ];

  const TYPE_MERCH = {
    type01: [
      {
        id: "sigma-tee-01",
        name: "THE SELFMADE Tee",
        price: 480,
        image: "image1.png",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: "sigma-cap-01",
        name: "Solo Cap",
        price: 290,
        image: "cap2.png",
        sizes: ["One Size"],
      },
      {
        id: "sigma-pins-01",
        name: "Midnight Pin Set",
        price: 95,
        image: "TR.png",
        sizes: ["Standard"],
      },
      {
        id: "sigma-journal-01",
        name: "Selfmade Journal",
        price: 220,
        image: "violet backpack final.jpeg",
        sizes: ["A5"],
      },
    ],
    type02: [
      {
        id: "aura-hoodie-01",
        name: "AURA Hoodie",
        price: 520,
        image: "trcrewneck.jpg",
        sizes: ["M", "L", "XL"],
      },
      {
        id: "aura-tee-01",
        name: "Magnetic Tee",
        price: 460,
        image: "image1.png",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: "aura-stickers-01",
        name: "Glow Sticker Pack",
        price: 130,
        image: "tr eye.png",
        sizes: ["Pack of 5"],
      },
      {
        id: "aura-bracelet-01",
        name: "Energy Bracelet",
        price: 180,
        image: "image3.jpg",
        sizes: ["Standard"],
      },
    ],
    type03: [
      {
        id: "mind-tee-01",
        name: "MINDMASTER Tee",
        price: 470,
        image: "image 2.jpg",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: "mind-notebook-01",
        name: "Blueprint Notebook",
        price: 180,
        image: "violet backpack final.jpeg",
        sizes: ["B5"],
      },
      {
        id: "mind-cap-01",
        name: "Focus Cap",
        price: 270,
        image: "cap1.png",
        sizes: ["One Size"],
      },
      {
        id: "mind-puzzle-01",
        name: "Logic Puzzle Set",
        price: 350,
        image: "image1.png",
        sizes: ["Boxed"],
      },
    ],
    type04: [
      {
        id: "villain-tee-01",
        name: "Noble Villain Tee",
        price: 490,
        image: "image 2.jpg",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: "villain-pin-01",
        name: "Crown Pin",
        price: 110,
        image: "tr eye.png",
        sizes: ["Standard"],
      },
      {
        id: "villain-hoodie-01",
        name: "Shadow Hoodie",
        price: 540,
        image: "trcrewneck.jpg",
        sizes: ["M", "L", "XL"],
      },
      {
        id: "villain-scarf-01",
        name: "Narrative Scarf",
        price: 290,
        image: "image1.png",
        sizes: ["One Size"],
      },
    ],
  };

  function readUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) return [];
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function writeUsers(users) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (e) {
      throw new Error(
        "Could not save account (storage blocked or full). Use http://localhost or allow site data for this page.",
      );
    }
  }

  function getCrypto() {
    return typeof globalThis !== "undefined" && globalThis.crypto
      ? globalThis.crypto
      : null;
  }

  function randomSalt() {
    const c = getCrypto();
    if (c && typeof c.getRandomValues === "function") {
      try {
        const a = new Uint8Array(16);
        c.getRandomValues(a);
        return Array.from(a, function (b) {
          return b.toString(16).padStart(2, "0");
        }).join("");
      } catch (e) {
        /* fall through */
      }
    }
    return (
      "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 18)
    );
  }

  function hashPasswordSyncFallback(text) {
    var t = String(text);
    var h = 0;
    for (var i = 0; i < t.length; i++) {
      h = (Math.imul(31, h) + t.charCodeAt(i)) | 0;
    }
    return (
      "fb_" +
      (h >>> 0).toString(16) +
      "_" +
      btoa(unescape(encodeURIComponent(t))).slice(0, 48)
    );
  }

  async function sha256Hex(text) {
    var c = getCrypto();
    if (!c || !c.subtle || typeof c.subtle.digest !== "function") {
      return hashPasswordSyncFallback(text);
    }
    try {
      var buf = await c.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(text),
      );
      return Array.from(new Uint8Array(buf), function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    } catch (e) {
      return hashPasswordSyncFallback(text);
    }
  }

  async function hashPassword(password, salt) {
    return sha256Hex(salt + "\n" + password);
  }

  function getSessionUserId() {
    try {
      return sessionStorage.getItem(SESSION_KEY) || "";
    } catch {
      return "";
    }
  }

  function setSessionUserId(id) {
    try {
      sessionStorage.setItem(SESSION_KEY, id);
      window.dispatchEvent(
        new CustomEvent("typerare:authchange", { detail: id }),
      );
    } catch (e) {
      throw new Error(
        "Could not save your session. Turn off strict blocking for this site or use http://localhost.",
      );
    }
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      window.dispatchEvent(
        new CustomEvent("typerare:authchange", { detail: null }),
      );
    } catch (e) {
      /* ignore */
    }
  }

  function getCurrentUser() {
    const id = getSessionUserId();
    if (!id) return null;
    return (
      readUsers().find(function (u) {
        return u.id === id;
      }) || null
    );
  }

  function isValidTypeKey(key) {
    return Boolean(key && TYPE_PAGES[key]);
  }

  function getGuestTypeKey() {
    try {
      const k = localStorage.getItem(GUEST_RESULT_KEY);
      return isValidTypeKey(k) ? k : null;
    } catch {
      return null;
    }
  }

  function getLockedTypeKey() {
    const u = getCurrentUser();
    if (u) {
      return isValidTypeKey(u.typeKey) ? u.typeKey : null;
    }
    return null; // Don't return guest result if not logged in
  }

  function isQuizLocked() {
    return Boolean(getLockedTypeKey());
  }

  function getTypeLabel(typeKey) {
    return TYPE_LABELS[typeKey] || typeKey;
  }

  function getTypePage(typeKey) {
    return TYPE_PAGES[typeKey] || "index.html";
  }

  function getGeneralMerch() {
    return GENERAL_MERCH.slice();
  }

  function getTypeMerch(typeKey) {
    return (TYPE_MERCH[typeKey] || []).slice();
  }

  function saveUserTypeById(userId, typeKey) {
    if (!isValidTypeKey(typeKey)) return;
    const users = readUsers();
    const i = users.findIndex(function (u) {
      return u.id === userId;
    });
    if (i === -1) return;
    users[i].typeKey = typeKey;
    users[i].quizAt = Date.now();
    writeUsers(users);
  }

  function migrateGuestResultToUser(user) {
    const g = getGuestTypeKey();
    if (!g || user.typeKey) return user;
    const users = readUsers();
    const i = users.findIndex(function (u) {
      return u.id === user.id;
    });
    if (i === -1) return user;
    users[i].typeKey = g;
    users[i].quizAt = Date.now();
    writeUsers(users);
    // Clear guest result after migration
    try {
      localStorage.removeItem(GUEST_RESULT_KEY);
    } catch (e) {}
    return users[i];
  }

  async function register(email, password, name) {
    const em = String(email).trim().toLowerCase();
    const nm = String(name || "").trim();
    if (!em) throw new Error("Email is required.");
    if (!nm) throw new Error("Name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))
      throw new Error("Enter a valid email address.");
    if (!password) throw new Error("Password is required.");
    if (password.length < 6)
      throw new Error("Password must be at least 6 characters.");

    // DB INTEGRATION: Supabase Auth
    if (window.TypeRareDB && TypeRareDB.isConnected()) {
      const { data, error } = await TypeRareDB.client.auth.signUp({
        email: em,
        password: password,
        options: {
          data: { full_name: nm },
        },
      });
      if (error) throw error;
      if (data.user) {
        setSessionUserId(data.user.id);
        // Create user profile in public.users table
        const { error: profileError } = await TypeRareDB.client
          .from("users")
          .insert([{ id: data.user.id, email: em, name: nm }]);
        if (profileError)
          console.error("Error creating profile:", profileError);
        return data.user;
      }
    }

    // FALLBACK: Local Auth
    const users = readUsers();
    if (users.some((u) => u.email === em))
      throw new Error("This email is already registered.");
    const salt = randomSalt();
    const passwordHash = await hashPassword(password, salt);
    const cr = getCrypto();
    const id =
      "u_" +
      (cr && typeof cr.randomUUID === "function"
        ? cr.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).slice(2));
    const user = {
      id,
      email: em,
      name: nm,
      salt,
      passwordHash,
      typeKey: null,
      quizAt: null,
      createdAt: Date.now(),
    };
    const guestType = getGuestTypeKey();
    if (guestType) {
      user.typeKey = guestType;
      user.quizAt = Date.now();
      try {
        localStorage.removeItem(GUEST_RESULT_KEY);
      } catch (e) {}
    }
    users.push(user);
    writeUsers(users);
    setSessionUserId(id);
    return user;
  }

  async function login(email, password) {
    const em = String(email).trim().toLowerCase();
    if (!em || !password) throw new Error("Email and password are required.");

    // DB INTEGRATION: Supabase Auth
    if (window.TypeRareDB && TypeRareDB.isConnected()) {
      const { data, error } = await TypeRareDB.client.auth.signInWithPassword({
        email: em,
        password: password,
      });
      if (error) throw error;
      if (data.user) {
        setSessionUserId(data.user.id);
        initNavAuth();
        return data.user;
      }
    }

    // FALLBACK: Local Auth
    const users = readUsers();
    const user = users.find((u) => u.email === em);
    if (!user) throw new Error("Invalid email or password.");
    const check = await hashPassword(password, user.salt);
    if (check !== user.passwordHash)
      throw new Error("Invalid email or password.");
    const migratedUser = migrateGuestResultToUser(user);
    setSessionUserId(migratedUser.id);
    initNavAuth();
    return migratedUser;
  }

  function logout() {
    // Clear cart on logout
    if (window.TypeRareCart && typeof TypeRareCart.clearCart === "function") {
      TypeRareCart.clearCart();
    }

    clearSession();
    // Clear guest result on logout to prevent it from leaking to another user
    try {
      localStorage.removeItem(GUEST_RESULT_KEY);
    } catch (e) {
      /* ignore */
    }
  }

  function recordQuizResult(typeKey) {
    if (!isValidTypeKey(typeKey)) return;
    const u = getCurrentUser();
    if (u) {
      saveUserTypeById(u.id, typeKey);
      initNavAuth(); // Update UI after quiz result
    } else {
      // Should not happen now that quiz requires login, but keep for safety
      try {
        localStorage.setItem(GUEST_RESULT_KEY, typeKey);
      } catch (e) {
        /* ignore */
      }
    }
  }

  function initNavAuth() {
    const slot = document.getElementById("nav-auth");
    if (!slot) return;

    const u = getCurrentUser();
    const navUl = slot.parentElement;

    if (navUl) {
      // 1. YOUR TYPE LINK (Dynamic)
      let typeLi = document.getElementById("nav-your-type");
      if (!typeLi) {
        typeLi = document.createElement("li");
        typeLi.id = "nav-your-type";
        navUl.insertBefore(typeLi, slot);
      }

      if (u && u.typeKey) {
        typeLi.className = "type-link-" + u.typeKey;
        typeLi.innerHTML =
          '<a href="' +
          escapeAttr(TYPE_PAGES[u.typeKey]) +
          '" class="quiz-trigger" id="nav-quiz-trigger">Your Type</a>';
      } else {
        typeLi.className = "";
        typeLi.innerHTML =
          '<a href="index.html#home-page" class="quiz-trigger" id="nav-quiz-trigger">Take the Quiz</a>';
      }

      // 2. PREMIUM SOCIAL ICONS (Dynamic)
      let socialLi = document.getElementById("nav-socials");
      if (!socialLi) {
        socialLi = document.createElement("li");
        socialLi.id = "nav-socials";
        socialLi.className = "nav-social-li";
        socialLi.innerHTML = `
          <a href="https://instagram.com/typerare.eg" target="_blank" class="nav-social-icon instagram" aria-label="Instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="https://tiktok.com/@typerare.eg" target="_blank" class="nav-social-icon tiktok" aria-label="TikTok">
            <i class="fab fa-tiktok"></i>
          </a>
        `;
        // Insert after Your Type, but before Auth Slot
        typeLi.after(socialLi);
      }
    }

    if (u) {
      const displayName = u.name || shortEmail(u.email);

      slot.innerHTML =
        '<div class="auth-dropdown">' +
        '<button type="button" class="auth-dropdown-trigger">' +
        '<i class="fas fa-user-circle"></i> ' +
        escapeHtml(displayName) +
        ' <i class="fas fa-chevron-down" style="font-size: 0.6rem; opacity: 0.5;"></i>' +
        "</button>" +
        '<div class="auth-dropdown-content">' +
        '<a href="#" class="auth-dropdown-item"><i class="fas fa-id-card"></i> Account Details</a>' +
        '<a href="#" class="auth-dropdown-item"><i class="fas fa-box"></i> My Orders</a>' +
        '<button type="button" class="auth-dropdown-item logout-item" id="nav-logout">' +
        '<i class="fas fa-sign-out-alt"></i> Log out' +
        "</button>" +
        "</div>" +
        "</div>";

      const btn = document.getElementById("nav-logout");
      if (btn) {
        btn.addEventListener("click", function () {
          logout();
          window.location.href = "index.html";
        });
      }
    } else {
      slot.innerHTML =
        '<a href="signin.html" class="nav-auth-link">Sign in</a>';
    }
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function escapeAttr(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  function shortEmail(email) {
    if (email.length <= 22) return email;
    return email.slice(0, 10) + "…";
  }

  window.openSizeGuide = function () {
    const modal = document.getElementById("size-guide-modal");
    if (modal) {
      modal.style.display = "flex";
      setTimeout(() => modal.classList.add("is-active"), 10);
    }
  };

  window.closeSizeGuide = function () {
    const modal = document.getElementById("size-guide-modal");
    if (modal) {
      modal.classList.remove("is-active");
      setTimeout(() => (modal.style.display = "none"), 300);
    }
  };

  function initMobileMenu() {
    const menuContent = document.querySelector(".menu-content");
    if (!menuContent) return;

    // Check if toggle already exists
    if (document.querySelector(".menu-toggle")) return;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "menu-toggle";
    toggle.setAttribute("aria-label", "Toggle navigation");
    toggle.innerHTML =
      '<i class="fas fa-bars"></i><i class="fas fa-times"></i>';

    const ul = menuContent.querySelector("ul");
    if (ul) {
      // For mobile, we move cart toggle out if needed
      const moveCartToggle = () => {
        const cartToggleInUl = ul.querySelector(".cart-toggle");
        const cartToggleInNav = menuContent.querySelector(
          ":scope > .cart-toggle",
        );

        if (window.innerWidth <= 768) {
          if (cartToggleInUl) {
            const cartLi = cartToggleInUl.closest("li");
            if (cartLi) {
              menuContent.appendChild(cartToggleInUl);
              cartLi.style.display = "none";
              cartLi.classList.add("cart-li-hidden");
            }
          }
        } else {
          if (cartToggleInNav) {
            const cartLi = ul.querySelector(".cart-li-hidden");
            if (cartLi) {
              cartLi.appendChild(cartToggleInNav);
              cartLi.style.display = "";
              cartLi.classList.remove("cart-li-hidden");
            }
          }
        }
      };

      // Initial check
      moveCartToggle();
      window.addEventListener("resize", moveCartToggle);

      menuContent.insertBefore(toggle, ul);

      toggle.addEventListener("click", function () {
        const isActive = ul.classList.toggle("is-active");
        toggle.classList.toggle("is-active");

        // Prevent body scroll when menu is open
        document.body.style.overflow = isActive ? "hidden" : "";
      });

      // Close menu when clicking outside
      document.addEventListener("click", function (e) {
        if (
          !menuContent.contains(e.target) &&
          ul.classList.contains("is-active")
        ) {
          ul.classList.remove("is-active");
          toggle.classList.remove("is-active");
          document.body.style.overflow = "";
        }
      });

      // Close menu when clicking a link
      ul.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          ul.classList.remove("is-active");
          toggle.classList.remove("is-active");
          document.body.style.overflow = "";
        });
      });

      // Handle dropdown in mobile using event delegation
      ul.addEventListener("click", function (e) {
        const trigger = e.target.closest(".auth-dropdown-trigger");
        if (trigger && window.innerWidth <= 768) {
          const authDropdown = trigger.closest(".auth-dropdown");
          if (authDropdown) {
            e.preventDefault();
            e.stopPropagation();
            authDropdown.classList.toggle("is-active");
          }
        }
      });
    }
  }

  window.TypeRareAuth = {
    getCurrentUser: getCurrentUser,
    getSessionUserId: getSessionUserId,
    getLockedTypeKey: getLockedTypeKey,
    isQuizLocked: isQuizLocked,
    isValidTypeKey: isValidTypeKey,
    getTypeLabel: getTypeLabel,
    getTypePage: getTypePage,
    getGeneralMerch: getGeneralMerch,
    getTypeMerch: getTypeMerch,
    recordQuizResult: recordQuizResult,
    register: register,
    login: login,
    logout: logout,
    initNavAuth: initNavAuth,
    TYPE_PAGES: TYPE_PAGES,
  };

  function initScrollEffect() {
    const nav = document.querySelector(".main-menu");
    if (!nav) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on load
  }

  // Initialize on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initNavAuth();
      initScrollEffect();
      initMobileMenu();
    });
  } else {
    initNavAuth();
    initScrollEffect();
    initMobileMenu();
  }
})();
