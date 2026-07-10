// products.js — all product data
//
// To use your own image:
//   1. Put your photo in the "images/" folder (e.g. images/my-flower.jpg)
//   2. Set the "img" property below to the path (e.g. "images/my-flower.jpg")
//   3. The card will automatically display your photo instead of the emoji/gradient.
//
// If "img" is left empty or missing, the card falls back to the emoji + gradient.

const products = [
  {
    name: "Red & White Romance",
    cat: "bouquets",
    price: 45,
    img: "images/flower.jpg",                // ← put your image path here, e.g. "images/red-white.jpg"
    emoji: "💐",
    gradient: "linear-gradient(135deg,#f8bbd0,#e91e63,#b71c1c,#fff9c4)"
  },
  {
    name: "Pink Elegance",
    cat: "bouquets",
    price: 55,
    img: "images/1.jpg",
    emoji: "🌸",
    gradient: "linear-gradient(135deg,#fce4ec,#f48fb1,#e91e63,#ad1457)"
  },
  {
    name: "Golden Sunrise",
    cat: "seasonal",
    price: 42,
    img: "",
    emoji: "🌻",
    gradient: "linear-gradient(135deg,#fff9c4,#fff176,#ffca28,#ff8f00)"
  },
  {
    name: "Lavender Mist",
    cat: "mixed",
    price: 48,
    img: "",
    emoji: "💜",
    gradient: "linear-gradient(135deg,#f3e5f5,#ce93d8,#9c27b0,#6a1b9a)"
  },
  {
    name: "Royal Garden",
    cat: "premium",
    price: 85,
    img: "",
    emoji: "🌹",
    gradient: "linear-gradient(135deg,#ffcdd2,#ef9a9a,#e53935,#b71c1c)"
  },
  {
    name: "Spring Burst",
    cat: "seasonal",
    price: 38,
    img: "",
    emoji: "🌷",
    gradient: "linear-gradient(135deg,#e8f5e9,#a5d6a7,#43a047,#1b5e20)"
  },
  {
    name: "Peach Bliss",
    cat: "mixed",
    price: 50,
    img: "",
    emoji: "🍑",
    gradient: "linear-gradient(135deg,#fff3e0,#ffcc80,#ffa726,#e65100)"
  },
  {
    name: "Midnight Rose",
    cat: "premium",
    price: 95,
    img: "",
    emoji: "🖤",
    gradient: "linear-gradient(135deg,#e8eaf6,#9fa8da,#3949ab,#1a237e)"
  }
];
