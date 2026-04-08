// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// WhatsApp URL
let whatsappUrl = '#';

// Show/Hide Order Form
function showOrderForm() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const orderSection = document.getElementById('order');
    orderSection.classList.add('active');
    orderSection.scrollIntoView({ behavior: 'smooth' });
    updateWhatsAppLink(); // Initialize WhatsApp URL
}

function hideOrderForm() {
    const orderSection = document.getElementById('order');
    orderSection.classList.remove('active');
    return false;
}

// Buy Meal Function - Auto-fills form and scrolls to order section
function buyMeal(mealName) {
    // Show the order form
    const orderSection = document.getElementById('order');
    orderSection.classList.add('active');
    
    // Wait for the section to be visible, then scroll and auto-fill
    setTimeout(() => {
        // Scroll to order section smoothly
        orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Auto-fill the meal dropdown
        const mealSelect = document.getElementById('meal');
        mealSelect.value = mealName;
        
        // Reset quantity to 1
        quantity = 1;
        updateQuantityDisplay();
        
        // Update WhatsApp link with selected meal
        updateWhatsAppLink();
        
        // Optional: Focus on the name field for better UX
        setTimeout(() => {
            const nameInput = document.getElementById('name');
            if (!nameInput.value) {
                nameInput.focus();
            }
        }, 500);
    }, 100);
}

// Quantity controls
let quantity = 1;

function increaseQuantity() {
    if (quantity < 20) {
        quantity++;
        updateQuantityDisplay();
    }
}

function decreaseQuantity() {
    if (quantity > 1) {
        quantity--;
        updateQuantityDisplay();
    }
}

function updateQuantityDisplay() {
    document.getElementById('quantity').textContent = quantity;
    document.getElementById('quantityInput').value = quantity;
    updateWhatsAppLink();
}

// Update WhatsApp link dynamically
function updateWhatsAppLink() {
    const name = document.getElementById('name').value || 'Customer';
    const phone = document.getElementById('phone').value || '';
    const meal = document.getElementById('meal').value || 'a meal';
    const address = document.getElementById('address').value || '';
    const notes = document.getElementById('notes').value || '';
    
    const message = `Hi Crush Cafe! I'd like to order:

Name: ${name}
Phone: ${phone}
Meal: ${meal}
Quantity: ${quantity}
Delivery Address: ${address}
${notes ? 'Special Instructions: ' + notes : ''}

Please confirm my order. Thank you!`;

    whatsappUrl = `https://wa.me/2348109840554?text=${encodeURIComponent(message)}`;
}

// Continue on WhatsApp
function continueOnWhatsApp() {
    updateWhatsAppLink();
    window.open(whatsappUrl, '_blank');
}

// Listen to form changes to update WhatsApp link
document.getElementById('orderForm').addEventListener('input', updateWhatsAppLink);

// Form submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.textContent = '🎉 Order submitted successfully! We\'ll contact you shortly.';
    successMessage.classList.add('show');
    
    // Reset form
    this.reset();
    quantity = 1;
    updateQuantityDisplay();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
    
    // In production, the form would submit to Formspree
    // For now, we're preventing default and showing a success message
});

// Menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close menu on mobile
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.classList.remove('menu-open');
    });
});