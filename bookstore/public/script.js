// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the shopping cart
    initCart();
    
    // Add event listeners to "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });
    
    // Initialize testimonials slider
    initTestimonialsSlider();
    
    // Initialize newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Initialize search functionality
    const searchBar = document.querySelector('.search-bar');
    if (searchBar) {
        const searchInput = searchBar.querySelector('input');
        const searchButton = searchBar.querySelector('button');
        
        searchButton.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
                e.preventDefault();
            }
        });
    }
});

// Cart functionality
function initCart() {
    // Check if cart exists in localStorage
    let cart = JSON.parse(localStorage.getItem('bookstore_cart')) || [];
    updateCartCount(cart.length);
}

function addToCart(e) {
    const bookCard = e.target.closest('.book-card');
    const bookTitle = bookCard.querySelector('h3').textContent;
    const bookAuthor = bookCard.querySelector('.author').textContent;
    const bookPrice = bookCard.querySelector('.price').textContent.trim();
    const bookImage = bookCard.querySelector('img').src;
    
    // Create book object
    const book = {
        id: Date.now(), // Use timestamp as a simple unique ID
        title: bookTitle,
        author: bookAuthor,
        price: bookPrice,
        image: bookImage,
        quantity: 1
    };
    
    // Get current cart
    let cart = JSON.parse(localStorage.getItem('bookstore_cart')) || [];
    
    // Check if book already exists in cart
    const existingBookIndex = cart.findIndex(item => item.title === book.title);
    
    if (existingBookIndex > -1) {
        // Increase quantity if book already in cart
        cart[existingBookIndex].quantity++;
    } else {
        // Add new book to cart
        cart.push(book);
    }
    
    // Save cart to localStorage
    localStorage.setItem('bookstore_cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount(cart.length);
    
    // Show success message
    showNotification(`${bookTitle} added to cart!`);
}

function updateCartCount(count) {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Testimonials slider functionality
function initTestimonialsSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    if (testimonials.length <= 1) return;
    
    let currentIndex = 0;
    
    // Hide all testimonials except the first one on mobile
    if (window.innerWidth < 768) {
        testimonials.forEach((testimonial, index) => {
            if (index !== 0) {
                testimonial.style.display = 'none';
            }
        });
        
        // Create navigation dots
        const sliderContainer = document.querySelector('.testimonials-slider');
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'slider-dots';
        
        testimonials.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.className = index === 0 ? 'dot active' : 'dot';
            dot.addEventListener('click', () => {
                goToSlide(index);
            });
            dotsContainer.appendChild(dot);
        });
        
        sliderContainer.appendChild(dotsContainer);
        
        // Create prev/next buttons
        const prevButton = document.createElement('button');
        prevButton.className = 'slider-nav prev';
        prevButton.innerHTML = '&lt;';
        prevButton.addEventListener('click', prevSlide);
        
        const nextButton = document.createElement('button');
        nextButton.className = 'slider-nav next';
        nextButton.innerHTML = '&gt;';
        nextButton.addEventListener('click', nextSlide);
        
        sliderContainer.appendChild(prevButton);
        sliderContainer.appendChild(nextButton);
        
        // Auto slide every 5 seconds
        setInterval(nextSlide, 5000);
    }
    
    function goToSlide(index) {
        testimonials[currentIndex].style.display = 'none';
        document.querySelectorAll('.slider-dots .dot')[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        testimonials[currentIndex].style.display = 'block';
        document.querySelectorAll('.slider-dots .dot')[currentIndex].classList.add('active');
    }
    
    function nextSlide() {
        let newIndex = currentIndex + 1;
        if (newIndex >= testimonials.length) {
            newIndex = 0;
        }
        goToSlide(newIndex);
    }
    
    function prevSlide() {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) {
            newIndex = testimonials.length - 1;
        }
        goToSlide(newIndex);
    }
}

// Newsletter form submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (!email) {
        showNotification('Please enter your email address.');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.');
        return;
    }
    
    // In a real application, you would send this to a server
    // For now, we'll just show a success message
    showNotification('Thank you for subscribing to our newsletter!');
    emailInput.value = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Search functionality
function performSearch(query) {
    if (!query.trim()) {
        showNotification('Please enter a search term.');
        return;
    }
    
    // In a real application, this would search a database
    // For now, we'll redirect to a search results page with the query as a parameter
    window.location.href = `search-results.html?q=${encodeURIComponent(query.trim())}`;
}

// Add CSS for notifications
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: var(--primary-color);
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transform: translateY(100px);
            opacity: 0;
            transition: transform 0.3s, opacity 0.3s;
            z-index: 1000;
        }
        
        .notification.show {
            transform: translateY(0);
            opacity: 1;
        }
        
        .slider-dots {
            display: flex;
            justify-content: center;
            margin-top: 20px;
        }
        
        .dot {
            width: 10px;
            height: 10px;
            background-color: #ccc;
            border-radius: 50%;
            margin: 0 5px;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .dot.active {
            background-color: var(--primary-color);
        }
        
        .slider-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background-color: rgba(255, 255, 255, 0.7);
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            font-size: 18px;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .slider-nav:hover {
            background-color: white;
        }
        
        .slider-nav.prev {
            left: -20px;
        }
        
        .slider-nav.next {
            right: -20px;
        }
    `;
    document.head.appendChild(style);
});

document.getElementById("loginIcon").addEventListener("click", function() {
    window.location.href = "login.html";
  });
  