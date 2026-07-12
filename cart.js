function getCart() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cartItems", JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (!cartCount) return;

    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    cartCount.textContent = totalItems || "";
    cartCount.style.display = totalItems ? "inline-block" : "none";
}

function addToCart(item) {
    const cart = getCart();
    cart.push(item);
    saveCart(cart);
    updateCartCount();
    alert(`Added '${item.title}' to cart.`);
}

function getItemImage(item) {
    return item?.img || item?.image || item?.cover;
}

function renderCartPage() {
    const cartContainer = document.getElementById("cartContainer");
    if (!cartContainer) return;

    const cart = getCart();
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="alert alert-info">Your cart is empty.</div>
            <a href="index.html#books" class="btn btn-primary">Add Books....</a>
        `;
        return;
    }

    const rows = cart.map((item, index) => `
        <div class="card mb-3 cart-item-card position-relative">
            <button type="button" class="btn-close btn-close-dark remove-item position-absolute top-0 end-0 m-3" data-index="${index}" aria-label="Remove item" title="Remove"></button>
            <div class="row g-0 align-items-center">
                <div class="col-md-3">
                    <img src="${getItemImage(item)}" class="img-fluid rounded-start" alt="${item.title}" onerror="this.onerror=null;this.src='https://via.placeholder.com/200x280?text=No+Cover';">
                </div>
                <div class="col-md-5">
                    <div class="card-body">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text text-muted">${item.author}</p>
                        <p class="card-text"><strong>₹${item.price}</strong></p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="d-flex flex-column align-items-center justify-content-center">
                        <div class="mb-2">Quantity</div>
                        <div class="d-flex align-items-center gap-2">
                            <button class="btn btn-sm btn-outline-secondary border-0 decrease-item quantity-btn" data-index="${index}">-</button>
                            <span class="fw-bold quantity-count">${item.quantity || 1}</span>
                            <button class="btn btn-sm btn-outline-secondary border-0 increase-item quantity-btn" data-index="${index}">+</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join("");

    const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

    cartContainer.innerHTML = `
        ${rows}
        <div class="d-flex justify-content-between align-items-center mt-4 p-4 bg-white rounded shadow-sm">
            <div>
                <h5>Total</h5>
                <p class="mb-0">₹${total}</p>
            </div>
            <div>
                <a href="index.html#books" class="btn btn-primary me-2">Add More</a>
                <button id="clearCart" class="btn btn-outline-danger">Clear Cart</button>
            </div>
        </div>
    `;

    document.querySelectorAll(".remove-item").forEach(button => {
        button.addEventListener("click", function () {
            const index = Number(this.dataset.index);
            const cart = getCart();
            cart.splice(index, 1);
            saveCart(cart);
            renderCartPage();
            updateCartCount();
        });
    });

    document.querySelectorAll('.increase-item').forEach(button => {
        button.addEventListener('click', function () {
            const index = Number(this.dataset.index);
            const cart = getCart();
            if (cart[index]) {
                cart[index].quantity = (cart[index].quantity || 0) + 1;
                saveCart(cart);
                renderCartPage();
                updateCartCount();
            }
        });
    });

    document.querySelectorAll('.decrease-item').forEach(button => {
        button.addEventListener('click', function () {
            const index = Number(this.dataset.index);
            const cart = getCart();
            if (cart[index]) {
                cart[index].quantity = (cart[index].quantity || 1) - 1;
                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
                saveCart(cart);
                renderCartPage();
                updateCartCount();
            }
        });
    });

    const clearCartBtn = document.getElementById("clearCart");
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function () {
            localStorage.removeItem("cartItems");
            renderCartPage();
            updateCartCount();
        });
    }
}

function initCartButtons() {
    const cartButtons = document.querySelectorAll(".add-to-cart");
    if (!cartButtons.length) return;

    cartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
            if (!loggedUser) {
                alert('Please login to add items to the cart.');
                const loginModalEl = document.getElementById('loginModal');
                if (loginModalEl && typeof bootstrap !== 'undefined') {
                    try {
                        const loginModal = new bootstrap.Modal(loginModalEl);
                        loginModal.show();
                    } catch (e) {
                        // ignore
                    }
                }
                return;
            }

            const bookCard = button.closest('.book-card');
            const cardImage = bookCard?.querySelector('img');
            const fallbackImg = cardImage?.getAttribute('src') || cardImage?.src || '';
            const item = {
                title: button.dataset.title,
                author: button.dataset.author,
                price: Number(button.dataset.price) || 0,
                img: button.dataset.img || fallbackImg,
                quantity: 1
            };
            addToCart(item);
        });
    });
}

initCartButtons();
updateCartCount();
renderCartPage();
