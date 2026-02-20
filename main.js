// const state = {
//   products: [
//     {
//       id: 1,
//       name: "بيميجيرس بورسلان ايطالي مجموعه اوبيلانس |60* 120 رخامي بيج",
//       price: 200,
//       quantity: 0,
//     },
//     {
//       id: 2,
//       name: "بيميجيرس بورسلان ايطالي مجموعه اوبيلانس |60* 120 رخامي بيج 2",
//       price: 300,
//       quantity: 0,
//     },
//     {
//       id: 3,
//       name: "3بيميجيرس بورسلان ايطالي مجموعه اوبيلانس |60* 120 رخامي بيج",
//       price: 400,
//       quantity: 0,
//     },
//   ],
// };

// function renderProducts() {
//   const container = document.getElementById("product-list");

//   container.innerHTML = state.products
//     .map(
//       (product) => `
//       <div class="product-card">
//         <h3>${product.name}</h3>
//         <p>Price: ${product.price}</p>

//         <div class="controls">
//           <button onclick="decrease(${product.id})">-</button>
//           <span>${product.quantity}</span>
//           <button onclick="increase(${product.id})">+</button>
//         </div>
//       </div>
//     `,
//     )
//     .join("");
// }

// function updateCart() {
//   const counter = document.getElementById("cart-count");

//   counter.innerText = state.products.reduce((sum, product) => {
//     return sum + product.quantity;
//   }, 0);
// }

// function increase(id) {
//   const product = state.products.find((p) => p.id === id);
//   product.quantity = parseFloat((product.quantity + 1.44).toFixed(2));

//   renderProducts();
//   updateCart();
// }

// function decrease(id) {
//   const product = state.products.find((p) => p.id === id);

//   if (product.quantity - 1.44 >= 1) {
//     product.quantity = parseFloat((product.quantity - 1.44).toFixed(2));
//   }

//   renderProducts();
//   updateCart();
// }

// renderProducts();
// updateCart();

const state = {
  products: [
    {
      id: 1,
      name: "بيميجيرس بورسلان ايطالي مجموعه اوبيلانس |60* 120 رخامي بيج",
      price: 200,
    },
    {
      id: 2,
      name: "2بيميجيرس بورسلان ايطالي مجموعه اوبيلانس |60* 120 رخامي بيج",
      price: 300,
    },
    {
      id: 3,
      name: "3بيميجيرس بورسلان ايطالي مجموعه اوبيلانس |60* 120 رخامي بيج",
      price: 400,
    },
  ],
  cart: [],
};

function renderProducts() {
  const container = document.getElementById("products");

  container.innerHTML = state.products
    .map(
      (product) => `
    <div class="product">
      <h4>${product.name}</h4>
      <p>Price: ${product.price} جنيه</p>
      <button onclick="addToCart(${product.id})">Add To Cart</button>
    </div>
  `,
    )
    .join("");
}

function renderCart() {
  const container = document.getElementById("cart");

  if (state.cart.length === 0) {
    container.innerHTML = "<p>Cart is empty</p>";
    document.getElementById("total").innerText = 0;
    return;
  }

  container.innerHTML = state.cart
    .map(
      (item) => `
    <div class="cart-item">
      <h4>${item.name}</h4>
      <p>${item.price} x ${item.quantity}</p>

      <button onclick="increase(${item.id})">+</button>
      <button onclick="decrease(${item.id})">-</button>
      <button onclick="deleteItem(${item.id})">Delete</button>
    </div>
  `,
    )
    .join("");

  updateTotal();
}
const STEP = 1.44;

function addToCart(id) {
  const product = state.products.find((p) => p.id === id);
  const item = state.cart.find((p) => p.id === id);

  if (item) {
    item.quantity = parseFloat((item.quantity + STEP).toFixed(2));
  } else {
    state.cart.push({ ...product, quantity: STEP });
  }

  renderCart();
}

function increase(id) {
  const item = state.cart.find((p) => p.id === id);
  item.quantity = parseFloat((item.quantity + STEP).toFixed(2));

  renderCart();
}

function decrease(id) {
  const item = state.cart.find((p) => p.id === id);

  if (item.quantity > STEP) {
    item.quantity = parseFloat((item.quantity - STEP).toFixed(2));
  }

  renderCart();
}

function deleteItem(id) {
  state.cart = state.cart.filter((p) => p.id !== id);
  renderCart();
}

function updateTotal() {
  const total = state.cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  document.getElementById("total").innerText = total;
}

renderProducts();
renderCart();
