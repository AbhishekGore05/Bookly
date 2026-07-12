/* Login and Register */
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (registerForm) {
    registerForm.noValidate = true;
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;
        let confirm = document.getElementById("confirmPassword").value;

        if (!name) {
            alert("Please enter your full name.");
            return;
        }

        if (!email) {
            alert("Please enter your email.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!password) {
            alert("Please enter a password.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        if (password !== confirm) {
            alert("Passwords do not match.");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];
        let exists = users.find(user => user.email === email);
        if (exists) {
            alert("This email is already registered.");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful.");
        registerForm.reset();

        // Close register modal and open login modal so user can sign in
        const registerModal = bootstrap.Modal.getInstance(document.getElementById("registerModal"));
        if (registerModal) registerModal.hide();

        const loginModalEl = document.getElementById('loginModal');
        if (loginModalEl) {
            try {
                const loginModal = new bootstrap.Modal(loginModalEl);
                loginModal.show();
            } catch (e) {
            }
        }
    });
}

if (loginForm) {
    loginForm.noValidate = true;
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value.trim();
        let password = document.getElementById("loginPassword").value;

        if (!email) {
            alert("Please enter your email.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!password) {
            alert("Please enter your password.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters long.");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];
        let valid = users.find(user => user.email === email && user.password === password);

        if (valid) {
            localStorage.setItem("loggedUser", JSON.stringify(valid));
            showUser();

            const loginModal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
            if (loginModal) loginModal.hide();
        } else {
            alert("Invalid email or password.");
        }
    });
}

function showUser() {
    let user = JSON.parse(localStorage.getItem("loggedUser"));
    const userMenu = document.getElementById("userMenu");
    const loginBtn = document.getElementById("loginModalButton");
    const registerBtn = document.getElementById("registerModalButton");

    if (!userMenu) return;

    if (user) {
        userMenu.innerHTML = `
            <span class="text-secondary">Welcome, ${user.name}</span>
            <button class="btn btn-sm btn-outline-danger" onclick="logout()">Logout</button>
        `;
        if (loginBtn) loginBtn.classList.add("d-none");
        if (registerBtn) registerBtn.classList.add("d-none");
    } else {
        userMenu.innerHTML = "";
        if (loginBtn) loginBtn.classList.remove("d-none");
        if (registerBtn) registerBtn.classList.remove("d-none");
    }
}

showUser();

function logout() {
    localStorage.removeItem("loggedUser");
    location.reload();
}

const booksSwiper = new Swiper('.books-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    autoplay: {
        delay: 2000,
        disableOnInteraction: false
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        992: {
            slidesPerView: 3,
        }
    }
});

// Pause autoplay when user hovers over a slide or the swiper container
const booksSwiperEl = document.querySelector('.books-swiper');
if (booksSwiperEl && booksSwiper && booksSwiper.autoplay) {
    booksSwiperEl.addEventListener('mouseenter', () => {
        try { booksSwiper.autoplay.stop(); } catch (e) { /* ignore */ }
    });
    booksSwiperEl.addEventListener('mouseleave', () => {
        try { booksSwiper.autoplay.start(); } catch (e) { /* ignore */ }
    });
}

