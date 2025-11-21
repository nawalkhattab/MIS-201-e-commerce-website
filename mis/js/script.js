// Sweet AI Creations - Main JavaScript File

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    if (slides.length === 0) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

// Auto-advance slides every 5 seconds
if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}

// AI Cake Recommendation Quiz
function getCakeRecommendation() {
    const occasion = document.getElementById('occasion')?.value;
    const flavor = document.getElementById('flavor')?.value;
    const dietary = document.getElementById('dietary')?.value;
    const servings = document.getElementById('servings')?.value;
    const budget = document.getElementById('budget')?.value;

    if (!occasion || !flavor || !servings || !budget) {
        alert('Please fill out all required fields to get your AI recommendation!');
        return;
    }

    // AI-powered recommendation logic
    const recommendations = {
        wedding: {
            title: "Elegant Three-Tier Wedding Cake",
            description: "Based on your selections, we recommend a stunning three-tier cake with intricate sugar flowers and your chosen flavor profile.",
            price: "$450-$850",
            image: "wedding-cake.jpg"
        },
        birthday: {
            title: "Custom Birthday Celebration Cake",
            description: "A vibrant, personalized cake perfect for birthday celebrations with fun decorations and delicious flavors.",
            price: "$85-$185",
            image: "birthday-cake.jpg"
        },
        anniversary: {
            title: "Romantic Anniversary Cake",
            description: "Elegant design with sophisticated flavors and romantic decorative elements to celebrate your special day.",
            price: "$135-$285",
            image: "anniversary-cake.jpg"
        },
        default: {
            title: "Custom Celebration Cake",
            description: "A beautifully crafted custom cake designed specifically for your special occasion.",
            price: "$95-$350",
            image: "custom-cake.jpg"
        }
    };

    const recommendation = recommendations[occasion] || recommendations.default;

    // Adjust for dietary restrictions
    let dietaryNote = '';
    if (dietary !== 'none') {
        dietaryNote = `<p style="color: var(--accent-color); font-weight: 600;">✓ ${dietary.charAt(0).toUpperCase() + dietary.slice(1)} option available</p>`;
    }

    // Display recommendation
    const resultDiv = document.getElementById('recommendation-result');
    if (resultDiv) {
        resultDiv.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.1);">
                <h3 style="color: var(--accent-color); margin-bottom: 1rem;">🎉 Your AI Recommendation</h3>
                <h4 style="color: var(--dark-color); margin-bottom: 0.5rem;">${recommendation.title}</h4>
                <p style="margin-bottom: 1rem;">${recommendation.description}</p>
                ${dietaryNote}
                <p style="font-size: 1.3rem; font-weight: bold; color: var(--primary-color); margin-bottom: 1rem;">Estimated Price: ${recommendation.price}</p>
                <p style="color: #666; margin-bottom: 1.5rem;">Perfect for ${servings} with ${flavor} flavor!</p>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <a href="custom-order.html" class="btn">Create Custom Order</a>
                    <a href="products.html" class="btn" style="background: white; color: var(--accent-color); border: 2px solid var(--accent-color);">Browse Products</a>
                </div>
            </div>
        `;
        resultDiv.style.display = 'block';
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Chatbot Functionality
function toggleChatbot() {
    const chatbotWindow = document.getElementById('chatbotWindow');
    if (chatbotWindow) {
        chatbotWindow.classList.toggle('active');
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const messagesDiv = document.getElementById('chatMessages');
    
    if (!input || !messagesDiv) return;
    
    const message = input.value.trim();
    if (!message) return;

    // Add user message
    const userMessageDiv = document.createElement('div');
    userMessageDiv.style.cssText = 'padding: 0.8rem; background: var(--accent-color); color: white; border-radius: 10px; margin-bottom: 1rem; margin-left: 2rem;';
    userMessageDiv.innerHTML = `<strong>You:</strong> ${message}`;
    messagesDiv.appendChild(userMessageDiv);

    // Clear input
    input.value = '';

    // Generate AI response
    setTimeout(() => {
        const response = generateChatbotResponse(message.toLowerCase());
        const botMessageDiv = document.createElement('div');
        botMessageDiv.style.cssText = 'padding: 1rem; background: var(--light-color); border-radius: 10px; margin-bottom: 1rem;';
        botMessageDiv.innerHTML = `<strong>AI Assistant:</strong> ${response}`;
        messagesDiv.appendChild(botMessageDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 500);
}

function askChatbot(question) {
    const input = document.getElementById('chatInput');
    if (input) {
        input.value = question;
        sendMessage();
    }
}

function generateChatbotResponse(message) {
    // AI chatbot response logic
    if (message.includes('delivery') || message.includes('deliver')) {
        return "We deliver within a 25-mile radius! Delivery fees start at $15 for 0-10 miles, $25 for 11-18 miles, and $35 for 19-25 miles. We also offer free pickup from our bakery. Would you like to know more about our delivery zones?";
    }
    
    if (message.includes('vegan') || message.includes('dietary')) {
        return "Absolutely! We offer vegan, gluten-free, dairy-free, nut-free, and sugar-free options. All specialty dietary cakes are prepared in dedicated areas to prevent cross-contamination. Vegan cakes start at $70, and gluten-free options start at $75. Would you like to see our dietary options menu?";
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('budget')) {
        return "Our pricing varies based on size and complexity. Basic 6\" cakes start at $65, cupcakes are $3.50 each, and custom wedding cakes range from $350-$1200+. For an accurate quote on your custom design, please use our custom order form or call us at (555) CAKE-NOW!";
    }
    
    if (message.includes('custom') || message.includes('order')) {
        return "Creating a custom cake is easy! Visit our Custom Order page where you can specify your event details, flavors, design preferences, and dietary needs. Our AI design tool helps visualize your ideas, and you'll receive a personalized quote within 24-48 hours. Custom orders require 2-3 weeks notice.";
    }
    
    if (message.includes('hours') || message.includes('open') || message.includes('when')) {
        return "We're open Monday-Friday from 9am-6pm and Saturday from 10am-4pm. We're closed on Sundays. For custom consultations and cake tastings, appointments are available by request. You can schedule an appointment by calling (555) 123-4567!";
    }
    
    if (message.includes('flavor') || message.includes('taste')) {
        return "We offer a wide variety of flavors! Classic options include vanilla bean, chocolate, red velvet, and lemon. Specialty flavors include champagne, salted caramel, earl grey, pistachio, and more. Different tiers can have different flavors too! Would you like to see our complete flavor menu?";
    }
    
    if (message.includes('wedding')) {
        return "Wedding cakes are our specialty! We offer everything from classic elegant designs to modern minimalist styles. Pricing starts at $350 for 50-75 guests. We recommend booking 2-3 months in advance and offer complimentary tastings for orders over $200. Check out our wedding cake gallery for inspiration!";
    }
    
    if (message.includes('birthday')) {
        return "We create amazing birthday cakes for all ages! From whimsical character cakes for kids ($65-$115) to sophisticated designs for milestone birthdays ($135-$185). We can add personalized messages, photos, and custom decorations. What type of birthday cake are you looking for?";
    }

    if (message.includes('thank') || message.includes('thanks')) {
        return "You're very welcome! Is there anything else I can help you with today? 😊";
    }

    if (message.includes('hello') || message.includes('hi')) {
        return "Hello! Welcome to Sweet AI Creations! I'm here to help answer your questions about our cakes, orders, delivery, and more. What would you like to know?";
    }
    
    // Default response
    return "That's a great question! For detailed information, I recommend calling us at (555) CAKE-NOW or emailing orders@sweetaicreations.com. Our team would be happy to provide personalized assistance. Is there anything else I can help you with?";
}

// Product Filter Functionality
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.category-filter');
    
    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter products
    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        if (category === 'all' || productCategory === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Custom Order Form - Price Estimation
function updatePriceEstimate() {
    const servings = document.getElementById('guestCount')?.value;
    const flavor = document.getElementById('cakeFlavor')?.value;
    const dietary = document.querySelectorAll('input[type="checkbox"]:checked');
    
    if (!servings) return;
    
    let basePrice = 0;
    
    // Base price by servings
    const servingPrices = {
        '8-12': [65, 95],
        '15-25': [85, 135],
        '30-50': [125, 200],
        '50-75': [250, 380],
        '75-100': [380, 520],
        '100-150': [520, 750],
        '150+': [750, 1200]
    };
    
    if (servingPrices[servings]) {
        basePrice = servingPrices[servings][0];
    }
    
    // Add specialty flavor cost
    const specialtyFlavors = ['champagne', 'earl-grey', 'pistachio', 'lavender', 'salted-caramel', 'espresso'];
    if (specialtyFlavors.includes(flavor)) {
        basePrice += 15;
    }
    
    // Add dietary restriction costs
    dietary.forEach(checkbox => {
        if (checkbox.value === 'vegan') basePrice += 20;
        if (checkbox.value === 'gluten-free') basePrice += 25;
        if (checkbox.value === 'dairy-free') basePrice += 15;
        if (checkbox.value === 'sugar-free') basePrice += 20;
    });
    
    const maxPrice = Math.round(basePrice * 1.5);
    
    const priceDisplay = document.getElementById('priceEstimate');
    if (priceDisplay) {
        priceDisplay.textContent = `$${basePrice} - $${maxPrice}`;
    }
}

// Toggle Multiple Flavors Section
function toggleMultipleFlavors() {
    const checkbox = document.getElementById('multipleFlavors');
    const section = document.getElementById('multipleFlavorsSection');
    
    if (checkbox && section) {
        section.style.display = checkbox.checked ? 'block' : 'none';
    }
}

// AI Design Generator for Custom Orders
function generateAIDesign() {
    const occasion = document.getElementById('occasionType')?.value;
    const style = document.getElementById('cakeStyle')?.value;
    const colorScheme = document.getElementById('colorScheme')?.value;
    
    if (!occasion || !style) {
        alert('Please fill out the event details and design preferences first!');
        return;
    }
    
    // AI-generated design suggestions
    const suggestions = {
        wedding: {
            colors: ['Blush pink & ivory', 'Sage green & gold', 'Navy & white with silver'],
            elements: ['Sugar flowers', 'Gold leaf accents', 'Fondant draping', 'Pearl details'],
            tiers: '3-4 tiers recommended',
            toppers: ['Fresh flowers', 'Monogram', 'Mr & Mrs topper', 'Custom figures']
        },
        birthday: {
            colors: ['Rainbow bright', 'Pastel mix', 'Bold primary colors', 'Metallic gold & pink'],
            elements: ['Sprinkles', 'Fondant shapes', 'Edible glitter', 'Character toppers'],
            tiers: '1-2 tiers recommended',
            toppers: ['Age number', 'Name banner', 'Themed characters', 'Balloon decorations']
        },
        default: {
            colors: ['Classic white & gold', 'Pastel palette', 'Jewel tones'],
            elements: ['Buttercream flowers', 'Geometric patterns', 'Drip effect'],
            tiers: '2-3 tiers recommended',
            toppers: ['Fresh flowers', 'Custom message', 'Themed elements']
        }
    };
    
    const design = suggestions[occasion] || suggestions.default;
    
    const suggestionsDiv = document.getElementById('aiSuggestions');
    if (suggestionsDiv) {
        suggestionsDiv.innerHTML = `
            <div class="suggestion-card" style="background: linear-gradient(135deg, #fff5f7, white);">
                <strong style="color: var(--accent-color);">🎨 Color Palettes</strong>
                <ul style="font-size: 0.9rem; margin-top: 0.5rem; padding-left: 1.2rem;">
                    ${design.colors.map(color => `<li>${color}</li>`).join('')}
                </ul>
            </div>
            <div class="suggestion-card" style="background: linear-gradient(135deg, #f0f8ff, white);">
                <strong style="color: var(--accent-color);">✨ Design Elements</strong>
                <ul style="font-size: 0.9rem; margin-top: 0.5rem; padding-left: 1.2rem;">
                    ${design.elements.map(element => `<li>${element}</li>`).join('')}
                </ul>
            </div>
            <div class="suggestion-card" style="background: linear-gradient(135deg, #f5f0ff, white);">
                <strong style="color: var(--accent-color);">🎂 Tier Layout</strong>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">${design.tiers}</p>
            </div>
            <div class="suggestion-card" style="background: linear-gradient(135deg, #fff9e6, white);">
                <strong style="color: var(--accent-color);">👑 Topper Ideas</strong>
                <ul style="font-size: 0.9rem; margin-top: 0.5rem; padding-left: 1.2rem;">
                    ${design.toppers.map(topper => `<li>${topper}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    alert('AI design suggestions generated! Scroll down to view recommendations.');
}

// Submit Custom Order
function submitCustomOrder() {
    const occasionType = document.getElementById('occasionType')?.value;
    const eventDate = document.getElementById('eventDate')?.value;
    const guestCount = document.getElementById('guestCount')?.value;
    const cakeFlavor = document.getElementById('cakeFlavor')?.value;
    const customerName = document.getElementById('customerName')?.value;
    const customerEmail = document.getElementById('customerEmail')?.value;
    const customerPhone = document.getElementById('customerPhone')?.value;
    
    if (!occasionType || !eventDate || !guestCount || !cakeFlavor || !customerName || !customerEmail || !customerPhone) {
        alert('Please fill out all required fields marked with *');
        return;
    }
    
    // Validate event date is at least 2 weeks in the future
    const today = new Date();
    const selectedDate = new Date(eventDate);
    const daysDiff = Math.ceil((selectedDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysDiff < 14) {
        alert('Custom orders require at least 2 weeks notice. Please select a date further in the future or contact us directly for rush orders.');
        return;
    }
    
    // Simulate form submission
    alert(`Thank you, ${customerName}! Your custom order request has been submitted. We'll send a personalized quote to ${customerEmail} within 24-48 hours. Order Details:\n\nOccasion: ${occasionType}\nDate: ${eventDate}\nServings: ${guestCount}\nFlavor: ${cakeFlavor}\n\nWe're excited to create something special for you!`);
    
    // In a real implementation, this would send data to a server
    console.log('Custom order submitted:', {
        occasionType,
        eventDate,
        guestCount,
        cakeFlavor,
        customerName,
        customerEmail,
        customerPhone
    });
}

// Contact Form Submission
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    const subject = document.getElementById('subject')?.value;
    const message = document.getElementById('message')?.value;
    
    if (!name || !email || !subject || !message) {
        alert('Please fill out all required fields!');
        return;
    }
    
    // Show success message
    const formResponse = document.getElementById('formResponse');
    if (formResponse) {
        formResponse.innerHTML = `
            <div style="background: linear-gradient(135deg, #d4edda, #c3e6cb); color: #155724; padding: 1rem; border-radius: 10px;">
                <strong>✓ Message Sent Successfully!</strong><br>
                Thank you, ${name}! We've received your message and will respond to ${email} within 24 hours.
            </div>
        `;
        formResponse.style.display = 'block';
    }
    
    // Reset form
    this.reset();
    
    // In a real implementation, this would send data to a server
    console.log('Contact form submitted:', { name, email, subject, message });
});

// File Upload Handler for Custom Orders
document.getElementById('designImages')?.addEventListener('change', function(e) {
    const files = e.target.files;
    const uploadedFilesDiv = document.getElementById('uploadedFiles');
    
    if (!uploadedFilesDiv) return;
    
    uploadedFilesDiv.innerHTML = '<p style="font-weight: 600; margin-bottom: 0.5rem;">Uploaded Files:</p>';
    
    for (let file of files) {
        const fileDiv = document.createElement('div');
        fileDiv.style.cssText = 'display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem; background: var(--light-color); border-radius: 5px; margin-bottom: 0.5rem;';
        fileDiv.innerHTML = `
            <span style="flex: 1;">📎 ${file.name}</span>
            <span style="color: #999; font-size: 0.9rem;">${(file.size / 1024).toFixed(1)} KB</span>
        `;
        uploadedFilesDiv.appendChild(fileDiv);
    }
});

// Drag and drop for file upload
const fileUploadZone = document.getElementById('fileUploadZone');
if (fileUploadZone) {
    fileUploadZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.background = 'var(--light-color)';
    });
    
    fileUploadZone.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.style.background = '';
    });
    
    fileUploadZone.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.background = '';
        
        const files = e.dataTransfer.files;
        const input = document.getElementById('designImages');
        if (input) {
            input.files = files;
            input.dispatchEvent(new Event('change'));
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Initialize price estimate on page load
if (document.getElementById('priceEstimate')) {
    updatePriceEstimate();
}

// Console welcome message
console.log('%c🎂 Welcome to Sweet AI Creations! 🎂', 'color: #ff69b4; font-size: 20px; font-weight: bold;');
console.log('%cWhere Imagination Meets Indulgence', 'color: #ff1493; font-size: 14px;');
console.log('%cBuilt with ❤️ and a touch of AI innovation', 'color: #666; font-size: 12px;');

// Best Selling Flavors Chart
document.addEventListener('DOMContentLoaded', function() {
    const chartCanvas = document.getElementById('flavorChart');
    
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [
                    'Rich Chocolate',
                    'Vanilla Bean',
                    'Red Velvet',
                    'Lemon',
                    'Strawberry',
                    'Salted Caramel',
                    'Other Flavors'
                ],
                datasets: [{
                    label: 'Orders (%)',
                    data: [28, 22, 18, 12, 8, 7, 5],
                    backgroundColor: [
                        '#8B4513', // Brown for chocolate
                        '#F5DEB3', // Wheat for vanilla
                        '#DC143C', // Crimson for red velvet
                        '#FFD700', // Gold for lemon
                        '#FFB6C1', // Light pink for strawberry
                        '#D2691E', // Chocolate for caramel
                        '#DDA0DD'  // Plum for others
                    ],
                    borderColor: '#fff',
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 14,
                                family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                            },
                            color: '#333'
                        }
                    },
                    title: {
                        display: true,
                        text: 'Best Selling Cake Flavors (2024)',
                        font: {
                            size: 20,
                            weight: 'bold',
                            family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                        },
                        color: '#2c1810',
                        padding: {
                            bottom: 30
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 105, 180, 0.9)',
                        titleFont: {
                            size: 16
                        },
                        bodyFont: {
                            size: 14
                        },
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '% of orders';
                            }
                        }
                    }
                }
            }
        });
    }
});
