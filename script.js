let cart = JSON.parse(localStorage.getItem('cart')) || [];
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => {
        el.textContent = count;
    });
}
function addToCart(bookId) {
    fetch('books.json')
        .then(response => response.json())
        .then(books => {
            const book = books.find(b => b.id === bookId);
            if (!book) return;

            const existingItem = cart.find(item => item.id === bookId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: book.id,
                    title: book.title,
                    price: book.price,
                    image: book.image,
                    quantity: 1
                });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            alert(`${book.title} added to cart!`);
        });
}
function renderBooks() {
    fetch('books.json')
        .then(response => response.json())
        .then(books => {
            const container = document.getElementById('books-container');
            if (!container) return;

            container.innerHTML = books.map(book => `
                <div class="book-card">
                    <img src="${book.image}" alt="${book.title}" class="book-img">
                    <div class="book-info">
                        <h3>${book.title}</h3>
                        <p>by ${book.author}</p>
                        <p class="price">Rs.${book.price}</p>
                        <button onclick="addToCart(${book.id})" class="add-to-cart">Add to Cart</button>
                    </div>
                </div>
            `).join('');
        });
}
function renderCart() {
    const container = document.getElementById('cart-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('cart-total').textContent = 'Rs.0';
        return;
    }
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4>${item.title}</h4>
                    <p>Rs.${item.price} x ${item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})" class="remove-item">Remove</button>
                </div>
            </div>
            <p class="item-total">Rs.${item.price * item.quantity}</p>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = `Rs.${total}`;
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function filterBooks(genre) {
    fetch('books.json')
        .then(response => response.json())
        .then(books => {
            const filtered = books.filter(book => book.category === genre);
            const container = document.getElementById('books-container');
            if (!container) {
                window.location.href = `index.html?genre=${genre}`;
                return;
            }

            container.innerHTML = filtered.map(book => `
                <div class="book-card">
                    <img src="${book.image}" alt="${book.title}" class="book-img">
                    <div class="book-info">
                        <h3>${book.title}</h3>
                        <p>by ${book.author}</p>
                        <p class="price">Rs.${book.price}</p>
                        <button onclick="addToCart(${book.id})" class="add-to-cart">Add to Cart</button>
                    </div>
                </div>
            `).join('');
        });
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();

    if (document.getElementById('books-container')) renderBooks();
    if (document.getElementById('cart-container')) renderCart();

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Proceeding to checkout!');
        });
    }
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const password = document.getElementById('password').value;
            const confirm = document.getElementById('confirm').value;

            if(password !== confirm) {
                alert("Passwords do not match!");
                return;
            }

            alert("Account created successfully!");
            window.location.href = "login.html"; 
        });
    }

    const loginForm = document.getElementById('loginform');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = "index.html"; 
        });
    }
});
