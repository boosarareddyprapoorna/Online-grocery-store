// ===============================
// PRODUCT DATA
// ===============================

const products = [
    {
        id: 1,
        name: "Apple",
        category: "Fruits",
        price: 120,
        image: "🍎"
    },

    {
        id: 2,
        name: "Banana",
        category: "Fruits",
        price: 50,
        image: "🍌"
    },

    {
        id: 3,
        name: "Orange",
        category: "Fruits",
        price: 80,
        image: "🍊"
    },

    {
        id: 4,
        name: "Tomato",
        category: "Vegetables",
        price: 40,
        image: "🍅"
    },

    {
        id: 5,
        name: "Carrot",
        category: "Vegetables",
        price: 60,
        image: "🥕"
    },

    {
        id: 6,
        name: "Broccoli",
        category: "Vegetables",
        price: 90,
        image: "🥦"
    },

    {
        id: 7,
        name: "Milk",
        category: "Dairy",
        price: 60,
        image: "🥛"
    },

    {
        id: 8,
        name: "Cheese",
        category: "Dairy",
        price: 150,
        image: "🧀"
    },

    {
        id: 9,
        name: "Biscuits",
        category: "Snacks",
        price: 40,
        image: "🍪"
    },

    {
        id: 10,
        name: "Chips",
        category: "Snacks",
        price: 30,
        image: "🍟"
    },

    {
        id: 11,
        name: "Juice",
        category: "Beverages",
        price: 80,
        image: "🧃"
    },

    {
        id: 12,
        name: "Soft Drink",
        category: "Beverages",
        price: 60,
        image: "🥤"
    },
    // ...existing products...

    {
        id: 13,
        name: "Cookies",
        category: "Snacks",
        price: 80,
        image: "🍪"
    },

    {
        id: 14,
        name: "Bread",
        category: "Dairy",
        price: 45,
        image: "🍞"
    },

    {
        id: 15,
        name: "French Fries",
        category: "Snacks",
        price: 120,
        image: "🍟"
    },
 
    {
        id: 16,
        name: "Popcorn",
        category: "Snacks",
        price: 60,
        image: "🍿"
    },

    {
        id: 17,
        name: "Chocolate",
        category: "Snacks",
        price: 50,
        image: "🍫"
    },

{
    id: 18,
    name: "Potato Chips",
    category: "Snacks",
    price: 40,
    image: "🥔"
},

{
    id: 19,
    name: "Peanuts",
    category: "Snacks",
    price: 40,
    image: "🥜"
},

{
    id: 20,
    name: "Donut",
    category: "Snacks",
    price: 60,
    image: "🍩"
},

{
    id: 21,
    name: "Cupcake",
    category: "Snacks",
    price: 80,
    image: "🧁"
},

{
    id: 22,
    name: "Rice Crackers",
    category: "Snacks",
    price: 65,
    image: "🍘"
},

{
    id: 23,
    name: "Candy",
    category: "Snacks",
    price: 30,
    image: "🍬"
},

{
    id: 24,
    name: "Cake Slice",
    category: "Snacks",
    price: 100,
    image: "🍰"
},
{
    id: 25,
    name: "Corn Snacks",
    category: "Snacks",
    price: 50,
    image: "🌽"
},
];


// ===============================
// CART
// ===============================

let cart = JSON.parse(localStorage.getItem("groceryCart")) || [];


// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts(productArray) {

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (productArray.length === 0) {

        productList.innerHTML =
            "<p>No products found.</p>";

        return;
    }

    productArray.forEach(product => {

        const productCard = document.createElement("div");

        productCard.className = "product";

        productCard.innerHTML = `
            <div class="product-image">
                ${product.image}
            </div>

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p class="price">
                ₹${product.price}
            </p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(productCard);
    });
}


// ===============================
// ADD TO CART
// ===============================

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    displayCart();

    alert(product.name + " added to cart!");
}


// ===============================
// SAVE CART
// ===============================

function saveCart() {

    localStorage.setItem(
        "groceryCart",
        JSON.stringify(cart)
    );
}


// ===============================
// DISPLAY CART
// ===============================

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p style='text-align:center'>Your cart is empty.</p>";

    }

    cart.forEach(item => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;

        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>
                <strong>
                    ${item.image} ${item.name}
                </strong>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>
            </div>

            <div class="quantity">

                <button onclick="decreaseQuantity(${item.id})">
                    −
                </button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${item.id})">
                    +
                </button>

            </div>

            <strong>
                ₹${itemTotal}
            </strong>

            <button
                onclick="removeFromCart(${item.id})"
                class="clear-btn">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    document.getElementById("cartTotal")
        .textContent = total;

    document.getElementById("cartCount")
        .textContent = count;
}


// ===============================
// INCREASE QUANTITY
// ===============================

function increaseQuantity(productId) {

    const item = cart.find(
        item => item.id === productId
    );

    if (item) {

        item.quantity++;

        saveCart();

        displayCart();
    }
}


// ===============================
// DECREASE QUANTITY
// ===============================

function decreaseQuantity(productId) {

    const item = cart.find(
        item => item.id === productId
    );

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(
                item => item.id !== productId
            );
        }

        saveCart();

        displayCart();
    }
}


// ===============================
// REMOVE PRODUCT
// ===============================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart();

    displayCart();
}


// ===============================
// CLEAR CART
// ===============================

function clearCart() {

    if (cart.length === 0) {

        alert("Cart is already empty!");

        return;
    }

    const confirmClear =
        confirm("Are you sure you want to clear the cart?");

    if (confirmClear) {

        cart = [];

        saveCart();

        displayCart();
    }
}


// ===============================
// CATEGORY FILTER
// ===============================

function filterCategory(category) {

    if (category === "All") {

        displayProducts(products);

    } else {

        const filteredProducts =
            products.filter(
                product => product.category === category
            );

        displayProducts(filteredProducts);
    }
}


// ===============================
// SEARCH
// ===============================

document
    .getElementById("searchInput")
    .addEventListener("input", function () {

        const searchText =
            this.value.toLowerCase();

        const filteredProducts =
            products.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(searchText)

                ||

                product.category
                    .toLowerCase()
                    .includes(searchText)
            );

        displayProducts(filteredProducts);
    });


// ===============================
// CHECKOUT
// ===============================

function showCheckout() {

    if (cart.length === 0) {

        alert("Please add products to your cart first.");

        return;
    }

    const checkout =
        document.getElementById("checkout");

    checkout.style.display = "block";

    checkout.scrollIntoView({
        behavior: "smooth"
    });
}


// ===============================
// PLACE ORDER
// ===============================

document
    .getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {

            alert("Your cart is empty.");

            return;
        }

        const name =
            document.getElementById("customerName").value;

        const payment =
            document.getElementById("payment").value;

        const total =
            document.getElementById("cartTotal").textContent;

        document.getElementById("orderMessage").textContent =
            `🎉 Thank you ${name}! Your order of ₹${total} has been placed successfully using ${payment}.`;

        cart = [];

        saveCart();

        displayCart();

        document.getElementById("checkoutForm").reset();
    });


// ===============================
// INITIAL LOAD
// ===============================

displayProducts(products);

displayCart();