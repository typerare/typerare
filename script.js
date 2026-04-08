"use strict";

/* =====================================
   HOME PAGE MERCH (MOBILE)
===================================== */

function initHomeMerch() {
  const homeMerchGrid = document.getElementById("home-merch-grid");
  if (!homeMerchGrid) return;

  const items = window.TypeRareAuth
    ? TypeRareAuth.getGeneralMerch().slice(0, 8)
    : [
        {
          id: "tee-01",
          name: "TypeRare Tee",
          price: 450,
          image: "image1.png",
        },
        {
          id: "cap-01",
          name: "Rare Cap",
          price: 280,
          image: "Cap Photoshoot.jpg",
        },
        {
          id: "stickers-01",
          name: "Sticker Pack",
          price: 120,
          image: "tr eye.png",
        },
        {
          id: "hoodie-01",
          name: "Rare crewneck",
          price: 550,
          image: "trcrewneck.jpg",
        },
        {
          id: "tee-02",
          name: "Classic Tee",
          price: 400,
          image: "image1.png",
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
        {
          id: "cap-02",
          name: "Logo Cap",
          price: 250,
          image: "Cap Photoshoot.jpg",
        },
      ];

  homeMerchGrid.innerHTML = items
    .map(function (p) {
      const sizeOptions = (p.sizes || [])
        .map(
          (s) => `<option value="${escapeAttr(s)}">${escapeHtml(s)}</option>`,
        )
        .join("");

      const colorOptions = (p.colors || [])
        .map(
          (c, idx) =>
            `<option value="${escapeAttr(c.name)}" data-image="${escapeAttr(
              c.image,
            )}" data-hover="${escapeAttr(
              c.hoverImage || c.image,
            )}">${escapeHtml(c.name)}</option>`,
        )
        .join("");

      return (
        '<article class="product-card" data-product-id="' +
        escapeAttr(p.id) +
        '">' +
        '<div class="product-card-inner">' +
        '<div class="product-image-container' +
        (p.hoverImage ? " has-hover" : "") +
        '">' +
        '<img src="' +
        escapeAttr(p.image || "tr eye.png") +
        '" alt="' +
        escapeAttr(p.name) +
        '" class="product-image main-image" loading="lazy">' +
        (p.hoverImage
          ? '<img src="' +
            escapeAttr(p.hoverImage) +
            '" alt="' +
            escapeAttr(p.name) +
            ' detail" class="product-image hover-image" loading="lazy">'
          : "") +
        "</div>" +
        '<h3 class="product-name">' +
        escapeHtml(p.name) +
        "</h3>" +
        '<p class="product-price">EGP ' +
        String(p.price) +
        "</p>" +
        (p.colors && p.colors.length > 0
          ? '<div class="product-variant-select">' +
            "<label>Color: </label>" +
            '<select class="color-selector" data-product-id="' +
            escapeAttr(p.id) +
            '">' +
            colorOptions +
            "</select>" +
            "</div>"
          : "") +
        (p.sizes && p.sizes.length > 0
          ? '<div class="product-size-select">' +
            "<label>Size: </label>" +
            '<select class="size-selector" data-product-id="' +
            escapeAttr(p.id) +
            '">' +
            sizeOptions +
            "</select>" +
            '<button type="button" class="size-guide-trigger" onclick="openSizeGuide()" style="background:none; border:none; color:white; opacity:0.5; font-size:0.7rem; text-decoration:underline; cursor:pointer; margin-left:0.5rem;">Size Guide</button>' +
            "</div>"
          : "") +
        '<button type="button" class="home-btn product-add" data-add-to-cart data-product-id="' +
        escapeAttr(p.id) +
        '" data-product-name="' +
        escapeAttr(p.name) +
        '" data-product-price="' +
        String(p.price) +
        '" data-product-image="' +
        escapeAttr(p.image || "tr eye.png") +
        '">' +
        "Add to cart" +
        "</button>" +
        "</div></article>"
      );
    })
    .join("");

  homeMerchGrid.addEventListener("change", function (e) {
    if (e.target.classList.contains("color-selector")) {
      const select = e.target;
      const option = select.options[select.selectedIndex];
      const newImg = option.getAttribute("data-image");
      const newHover = option.getAttribute("data-hover");
      const card = select.closest(".product-card");
      if (!card) return;

      const mainImg = card.querySelector(".main-image");
      const hoverImg = card.querySelector(".hover-image");
      const addBtn = card.querySelector("[data-add-to-cart]");

      if (mainImg && newImg) mainImg.src = newImg;
      if (hoverImg && newHover) hoverImg.src = newHover;
      if (addBtn && newImg) addBtn.setAttribute("data-product-image", newImg);
    }
  });
}

const _escapeEl = document.createElement("div");
function escapeHtml(s) {
  _escapeEl.textContent = s;
  return _escapeEl.innerHTML;
}

function escapeAttr(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

/* =====================================
   INITIALIZATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {
  initHomeMerch();
  initMobileProductHover();
});

/* =====================================
   MOBILE PRODUCT HOVER (TAP TO VIEW)
===================================== */

function initMobileProductHover() {
  // Use event delegation for dynamic products
  document.addEventListener(
    "touchstart",
    function (e) {
      const card = e.target.closest(".product-card");
      if (!card) {
        // If we touch outside, remove active state from all cards
        document.querySelectorAll(".product-card.touch-active").forEach((c) => {
          c.classList.remove("touch-active");
        });
        return;
      }

      // Toggle touch-active on the specific card
      const hasHover = card.querySelector(".product-image-container.has-hover");
      if (hasHover) {
        // Don't toggle if the user is tapping a button inside the card
        if (e.target.closest("button") || e.target.closest("select")) return;

        const wasActive = card.classList.contains("touch-active");

        // Remove active from others
        document.querySelectorAll(".product-card.touch-active").forEach((c) => {
          if (c !== card) c.classList.remove("touch-active");
        });

        card.classList.toggle("touch-active");
      }
    },
    { passive: true },
  );
}

/* =====================================
   PROTECT QUIZ PAGE (LOCK CHECK)
===================================== */

if (
  window.TypeRareAuth &&
  typeof TypeRareAuth.redirectIfLocked === "function"
) {
  TypeRareAuth.redirectIfLocked();
}

/* =====================================
   PAGE ELEMENTS
===================================== */

const homeLink = document.querySelector(".menu-content ul li a");
const homePage = document.querySelector(".home-page");
const secondPage = document.querySelector(".second-page");
const quizStartBtn = document.getElementById("quiz-start-btn");
const quizAuthMsg = document.getElementById("quiz-auth-msg");

/* SAFE LOCK CHECK */
const quizLocked =
  window.TypeRareAuth &&
  typeof TypeRareAuth.isQuizLocked === "function" &&
  TypeRareAuth.isQuizLocked();

/* =====================================
   HOME NAVIGATION
===================================== */

if (homeLink && homePage && secondPage) {
  homeLink.addEventListener("click", function (e) {
    e.preventDefault();

    secondPage.style.opacity = "0";

    // Use native smooth scroll for professional feel
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setTimeout(() => {
      secondPage.style.display = "none";
      homePage.style.display = "flex";
      // Force reflow
      void homePage.offsetWidth;
      homePage.style.opacity = "1";
    }, 600);
  });
}

/* =====================================
   GLOBAL QUIZ LINK HANDLER
===================================== */

document.addEventListener("click", function (e) {
  const trigger = e.target.closest(".quiz-trigger");
  if (!trigger) return;

  const u = window.TypeRareAuth && TypeRareAuth.getCurrentUser();
  const locked =
    window.TypeRareAuth &&
    typeof TypeRareAuth.isQuizLocked === "function" &&
    TypeRareAuth.isQuizLocked();

  // NOT LOGGED IN -> DRIVE TO SIGNIN
  if (!u) {
    e.preventDefault();
    window.location.href = "signin.html";
    return;
  }

  // ALREADY TOOK QUIZ (QUIZ LOCKED)
  if (locked) {
    const typeKey = TypeRareAuth.getLockedTypeKey();
    if (typeKey) {
      e.preventDefault();
      window.location.href = TypeRareAuth.getTypePage(typeKey);
      return;
    }
  }

  // ON HOME PAGE -> TRIGGER START QUIZ
  if (
    homePage &&
    secondPage &&
    (window.location.pathname.endsWith("index.html") ||
      window.location.pathname === "/" ||
      window.location.pathname.endsWith("/"))
  ) {
    e.preventDefault();
    startQuizAction();
    return;
  }

  // ON OTHER PAGE -> Let it go to index.html with a param
  trigger.href = "index.html?startQuiz=1";
});

/* =====================================
   AUTO-START QUIZ FROM URL
===================================== */

window.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);
  if (params.get("startQuiz") === "1" && !quizLocked) {
    // Small delay to ensure everything is ready
    setTimeout(() => {
      if (typeof startQuizAction === "function") startQuizAction();
    }, 500);
  }
});

/* =====================================
   START BUTTON LOGIC
===================================== */

const startQuizAction = () => {
  // CHECK IF USER IS LOGGED IN
  if (!TypeRareAuth.getCurrentUser()) {
    // REDIRECT TO SIGNIN
    window.location.href = "signin.html";
    return;
  }

  secondPage.style.display = "grid";
  // Force reflow
  void secondPage.offsetWidth;

  // Use native smooth scroll for professional feel
  window.scrollTo({
    top: secondPage.offsetTop,
    behavior: "smooth",
  });

  setTimeout(() => {
    homePage.style.opacity = "0";
    secondPage.style.opacity = "1";

    setTimeout(() => {
      homePage.style.display = "none";
      loadQuestion(); // ✅ start quiz ONLY here
    }, 600);
  }, 300);
};

if (quizStartBtn && homePage && secondPage) {
  // USER ALREADY TOOK QUIZ
  if (quizLocked) {
    const typeKey = TypeRareAuth.getLockedTypeKey();
    quizStartBtn.textContent = "View your type";
    if (quizAuthMsg)
      quizAuthMsg.textContent = "Your personality type is locked.";

    const viewTypeAction = () => {
      window.location.href = TypeRareAuth.getTypePage(typeKey);
    };

    quizStartBtn.addEventListener("click", viewTypeAction);
  } else {
    // CHECK IF USER IS LOGGED IN FOR DISPLAY
    if (window.TypeRareAuth && !TypeRareAuth.getCurrentUser()) {
      if (quizAuthMsg)
        quizAuthMsg.textContent =
          "Please sign in to take the quiz and unlock your type products.";
    }

    // START QUIZ
    quizStartBtn.addEventListener("click", startQuizAction);
  }
}

/* =====================================
   QUIZ ENGINE
===================================== */

const types = {
  type01: 0,
  type02: 0,
  type03: 0,
  type04: 0,
};

let questionIndex = 0;
let answering = false;

/* =====================================
   DOM
===================================== */

const question = document.querySelector(".question");

const buttons = [
  document.querySelector(".btn1"),
  document.querySelector(".btn2"),
  document.querySelector(".btn3"),
  document.querySelector(".btn4"),
];

/* =====================================
   QUESTIONS
===================================== */

const questions = [
  {
    question: "3 AM existential crisis hits. What's the move?",
    answers: [
      { text: "Planning my 5-year takeover.", type: "type01" },
      { text: "Making a mood board for my new era.", type: "type02" },
      { text: "Diving into a deep Wikipedia rabbit hole.", type: "type03" },
      { text: "Sending unhinged memes to the group chat.", type: "type04" },
    ],
  },
  {
    question: "Someone's doing better than you on IG. Thoughts?",
    answers: [
      { text: "They're my future competition.", type: "type01" },
      { text: "Mid aesthetic. I have better vibes.", type: "type02" },
      { text: "It's all an algorithm game anyway.", type: "type03" },
      { text: "I wonder if I should dye my hair.", type: "type04" },
    ],
  },
  {
    question: "You get the aux cord. What's the atmosphere?",
    answers: [
      { text: "Aggressive Phonk to fuel the grind.", type: "type01" },
      { text: "Underground indie or gatekept tracks.", type: "type02" },
      { text: "A 10-hour video essay audio.", type: "type03" },
      { text: "Pure chaos. Mashups that shouldn't exist.", type: "type04" },
    ],
  },
  {
    question: "At a party with zero friends. What's the play?",
    answers: [
      { text: "Network with the most powerful person.", type: "type01" },
      { text: "Lean against the wall looking mysterious.", type: "type02" },
      { text: "Find the host's pet and hide.", type: "type03" },
      { text: "Become the life of the party, then vanish.", type: "type04" },
    ],
  },
  {
    question: "What's your actual 'Roman Empire'?",
    answers: [
      { text: "Reaching the top of the food chain.", type: "type01" },
      { text: "Finding the perfect way to express myself.", type: "type02" },
      { text: "How the world is built and how to exploit it.", type: "type03" },
      { text: "If I could pull off a new identity tomorrow.", type: "type04" },
    ],
  },
  {
    question: "Relatable superpower. Pick one:",
    answers: [
      { text: "Unlimited discipline, zero burnout.", type: "type01" },
      { text: "Always having the perfect 'fit.", type: "type02" },
      { text: "Knowing everyone's true intentions.", type: "type03" },
      { text: "Teleporting away from awkward situations.", type: "type04" },
    ],
  },
  {
    question: "Mysterious door in an alley. Reaction?",
    answers: [
      { text: "Buy the building, turn it into a startup.", type: "type01" },
      { text: "Take a grainy photo for the 'gram.", type: "type02" },
      { text: "Analyze the risks before touching it.", type: "type03" },
      { text: "Kick it open and ruin the timeline.", type: "type04" },
    ],
  },
  {
    question: "How should the world remember you?",
    answers: [
      { text: "As the winner who actually made it.", type: "type01" },
      { text: "As an icon who defined a whole vibe.", type: "type02" },
      { text: "As the mastermind behind the scenes.", type: "type03" },
      { text: "As the most entertaining chaos ever.", type: "type04" },
    ],
  },
];

/* =====================================
   LOAD QUESTION
===================================== */

function loadQuestion() {
  if (!question) return;

  const current = questions[questionIndex];

  question.textContent = current.question;

  buttons.forEach((btn, index) => {
    if (!btn) return;

    const answer = current.answers[index];

    if (answer) {
      btn.style.display = "block";
      btn.textContent = answer.text;
      btn.onclick = () => selectAnswer(answer.type);
    } else {
      btn.style.display = "none";
    }
  });
}

/* =====================================
   SELECT ANSWER
===================================== */

function selectAnswer(type) {
  if (answering) return;
  answering = true;

  types[type]++;
  questionIndex++;

  setTimeout(() => {
    answering = false;

    if (questionIndex < questions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 250);
}

/* =====================================
   SHOW RESULT + LOCK QUIZ
===================================== */

function showResult() {
  let highestType = "type01";

  for (const type in types) {
    if (types[type] > types[highestType]) {
      highestType = type;
    }
  }

  const typePages = {
    type01: "sigma.html",
    type02: "aura.html",
    type03: "mindmaster.html",
    type04: "villain.html",
  };

  // LOCK USER RESULT
  if (window.TypeRareAuth) {
    TypeRareAuth.recordQuizResult(highestType);
  }

  window.location.href = TypeRareAuth.getTypePage(highestType);
}
