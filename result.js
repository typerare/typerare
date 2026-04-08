"use strict";

(function () {
  const PAGE_TO_TYPE = {
    "sigma.html": "type01",
    "aura.html": "type02",
    "mindmaster.html": "type03",
    "villain.html": "type04",
  };

  function fileName() {
    const p = window.location.pathname;
    const seg = p.split("/").filter(Boolean);
    return seg.length ? seg[seg.length - 1] : "";
  }

  const page = fileName();
  const thisType = PAGE_TO_TYPE[page];
  if (!thisType || !window.TypeRareAuth) return;

  // Lock redirection
  const locked = TypeRareAuth.getLockedTypeKey();
  if (!locked) return;
  if (locked !== thisType) {
    window.location.replace(TypeRareAuth.getTypePage(locked));
    return;
  }

  // Dynamic product rendering
  document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("type-products-grid");
    if (!grid) return;

    const items = TypeRareAuth.getTypeMerch(thisType);
    grid.innerHTML = items
      .map(function (p) {
        const sizeOptions = (p.sizes || [])
          .map(
            (s) => `<option value="${escapeAttr(s)}">${escapeHtml(s)}</option>`,
          )
          .join("");

        return (
          '<article class="product-card">' +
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
          '"' +
          ">Add to cart</button>" +
          "</div></article>"
        );
      })
      .join("");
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
})();
