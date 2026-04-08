"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("products-grid");
  const heading = document.getElementById("products-heading");
  const lead = document.getElementById("products-lead");
  if (!grid) return;

  const items = window.TypeRareAuth
    ? TypeRareAuth.getGeneralMerch()
    : [
        { id: "tee-01", name: "TypeRare Tee", price: 450, image: "image1.png" },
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

  if (heading) heading.textContent = "typerare merch";
  if (lead) lead.textContent = "Rare pieces for every rare type.";

  grid.innerHTML = items
    .map(function (p) {
      const sizeOptions = (p.sizes || [])
        .map(
          (s) => `<option value="${escapeAttr(s)}">${escapeHtml(s)}</option>`,
        )
        .join("");

      const colorOptions = (p.colors || [])
        .map(
          (c, idx) =>
            `<option value="${escapeAttr(c.name)}" data-image="${escapeAttr(c.image)}" data-hover="${escapeAttr(c.hoverImage || c.image)}">${escapeHtml(c.name)}</option>`,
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

  grid.addEventListener("change", function (e) {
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
});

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
