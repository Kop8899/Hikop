// app.js — renders products and handles filter interactions

/**
 * Builds the thumbnail HTML for a product card.
 * - If the product has an `img` path → shows a real <img> tag
 * - Otherwise → shows the emoji on a gradient background (original design)
 */
function buildThumb(p) {
  if (p.img) {
    return `<img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy" />`;
  }
  return `<div class="flower-thumb" style="background:${p.gradient}">${p.emoji}</div>`;
}

function renderProducts(filter = 'all') {
  const list = document.getElementById('products-list');
  const filtered = filter === 'all'
    ? products
    : products.filter(p => p.cat === filter);

  if (filtered.length === 0) {
    list.innerHTML = '<p style="text-align:center;color:#999;padding:2rem 0;font-size:14px">No products in this category yet.</p>';
    return;
  }

  list.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        ${buildThumb(p)}
        <button
          class="wishlist-btn ${likedSet.has(p.name) ? 'liked' : ''}"
          onclick="toggleLike('${p.name}', this)"
          aria-label="Add to wishlist"
        >
          <i class="ti ti-heart${likedSet.has(p.name) ? '-filled' : ''}"></i>
        </button>
      </div>
      <div class="product-body">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <div class="product-price">$${p.price}</div>
          <button class="add-cart-btn" onclick="addToCart('${p.name}')">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

// Init on page load
renderProducts();
