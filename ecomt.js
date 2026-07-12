// =======================
// CART ARRAY
// =======================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =======================
// SHOW PRODUCTS
// =======================

function displayProducts(productArray) {

    let container = document.getElementById("product-container");

    container.innerHTML = "";

    for (let i = 0; i < productArray.length; i++) {

        container.innerHTML += `

        <div class="product-card">

            <img src="${productArray[i].image}">

            <h3>${productArray[i].name}</h3>

            <p>₹ ${productArray[i].price}</p>

            <button onclick="addToCart(${productArray[i].id})">
                Add To Cart
            </button>

        </div>

        `;
    }

}


// =======================
// SHOW CATEGORY PRODUCTS
// =======================

function showProducts(category) {

    let categoryProducts = [];

    for (let i = 0; i < products.length; i++) {

        if (products[i].category == category) {

            categoryProducts.push(products[i]);

        }

    }

    displayProducts(categoryProducts);

}



// =======================
// SEARCH PRODUCT
// =======================

function searchProduct() {

    let input = document.getElementById("search").value.toLowerCase();

    let searchData = [];

    for (let i = 0; i < products.length; i++) {

        if (products[i].name.toLowerCase().includes(input)) {

            searchData.push(products[i]);

        }

    }

    displayProducts(searchData);

}



// =======================
// ADD TO CART
// =======================

function addToCart(id) {

    let item = products.find(function(product){

        return product.id == id;

    });

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}



// =======================
// DISPLAY CART
// =======================

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        total = total + cart[i].price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${cart[i].image}">

            <div class="cart-info">

                <h4>${cart[i].name}</h4>

                <p>₹ ${cart[i].price}</p>

            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${i})">

            Remove

            </button>

        </div>

        `;

    }

    document.getElementById("total-price").innerHTML = "₹ " + total;

}



// =======================
// REMOVE ITEM
// =======================

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}



// =======================
// LOGOUT BUTTON
// =======================

document.getElementById("logout-btn").addEventListener("click", function(){

    alert("Logged Out Successfully!");

});




// =======================
// PAGE LOAD
// =======================

displayProducts(products);

displayCart();