// cart.js — cart and wishlist state & actions

let cartCount = 0;
const likedSet = new Set();

function addToCart(name) {
  cartCount++;
  document.getElementById('cart-badge').textContent = cartCount;
  showToast('🌸 ' + name + ' added to cart!');
}

function toggleLike(name, btn) {
  if (likedSet.has(name)) {
    likedSet.delete(name);
    btn.classList.remove('liked');
    btn.innerHTML = '<i class="ti ti-heart"></i>';
  } else {
    likedSet.add(name);
    btn.classList.add('liked');
    btn.innerHTML = '<i class="ti ti-heart-filled" style="color:#ff2d78"></i>';
    showToast('❤️ Saved to wishlist');
  }
}
