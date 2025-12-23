// Products data
        const products = [
            { 
                id: 1, 
                name: "Skateboarding Sneakers", 
                price: 19.99, 
                category: "shoes", 
                image: "https://zandokh.com/image/cache/catalog/products/2025-12/53132505011/ZD__9357-cr-450x672.jpg", 
                description: "Timeless and versatile, this premium cotton white T-shirt is perfect for everyday wear. Soft, breathable, and durable – a wardrobe essential that pairs well with anything.",
                features: [
                    "100% Premium Cotton",
                    "Soft and Breathable Fabric",
                    "Regular Fit for Comfort",
                    "Machine Washable",
                    "Unisex Design for All"
                ]
            },
            { 
                id: 2, 
                name: "Duffle Bag", 
                price: 24.99, 
                category: "bags", 
                image: "https://zandokh.com/image/catalog/products/2025-11/2522506893/ZD__9447.jpg", 
                description: "Stand out with bold, artistic prints. Made from high-quality fabric with vibrant, long-lasting colors that won't fade. Express your unique personality with this eye-catching design.",
                features: [
                    "Vibrant Graphic Print",
                    "High-Quality Cotton Blend",
                    "Modern Slim Fit",
                    "Color Fast Technology",
                    "Unique Artistic Design"
                ]
            },
            { 
                id: 3, 
                name: "Performance Running Sneakers", 
                price: 22.99, 
                category: "shoes", 
                image: "https://zandokh.com/image/catalog/products/2025-12/5162512126/VSAL1692.jpg", 
                description: "Sleek black V-neck T-shirt with a modern fit that flatters every body type. Ideal for layering or wearing alone. Super soft and comfortable for all-day wear.",
                features: [
                    "Classic V-Neck Design",
                    "Slim Modern Fit",
                    "Premium Cotton Blend",
                    "Versatile for Layering",
                    "All-Day Comfort"
                ]
            },
            { 
                id: 4, 
                name: "Protective Running Sneaker", 
                price: 29.99, 
                category: "shoes", 
                image: "https://zandokh.com/image/catalog/products/2025-12/5162505110/TAKK8994.jpg", 
                description: "Nautical-inspired stripes in a relaxed fit. Lightweight and breathable fabric makes it perfect for summer outings or casual days. Effortlessly stylish and comfortable.",
                features: [
                    "Navy & White Stripes",
                    "Relaxed Comfort Fit",
                    "Lightweight Breathable Fabric",
                    "Summer Ready Design",
                    "Casual Everyday Style"
                ]
            },
            { 
                id: 5, 
                name: "Cushion Running Sneakers", 
                price: 21.99, 
                category: "shoes", 
                image: "https://zandokh.com/image/catalog/products/2025-11/5162505116/TAKK8318.jpg", 
                description: "Classic chest pocket detail adds style and functionality to this everyday tee. Made from soft cotton blend with a relaxed, comfortable fit that you'll love wearing.",
                features: [
                    "Functional Chest Pocket",
                    "Relaxed Comfort Fit",
                    "Soft Cotton Blend",
                    "Everyday Versatility",
                    "Classic Casual Style"
                ]
            },
            { 
                id: 6, 
                name: "Regular Fitted Trouser", 
                price: 34.99, 
                category: "trousers", 
                image: "https://zandokh.com/image/cache/catalog/products/2025-11/4122505342/10F25PCA015_Black%20(2)-cr-450x672.jpg", 
                description: "Regular fitted trousers featuring belt loops, tailored pockets, and clean workwear detailing versatile office pants for polished everyday styling.",
                features: [
                    "Moisture Wicking Technology",
                    "Quick Dry Fabric",
                    "Athletic Performance Fit",
                    "Breathable Mesh Panels",
                    "Perfect for Sports"
                ]
            },
            { 
                id: 7, 
                name: "Starburst Wash T-Shirt", 
                price: 27.99, 
                category: "T-shirts", 
                image: "https://zandokh.com/image/catalog/products/Tag%20Space/10112510065/image_2025-12-23_11-25-40.jpg", 
                description: "Carefully pre-washed for that perfectly worn-in feel. Soft, faded look with authentic vintage style. Comfort meets retro cool in this unique design.",
                features: [
                    "Pre-Washed Vintage Look",
                    "Soft Faded Finish",
                    "Oversized Comfort Fit",
                    "Retro Style Details",
                    "Unique Vintage Appeal"
                ]
            },
            { 
                id: 8, 
                name: "Cross Body Bag", 
                price: 32.99, 
                category: "bags", 
                image: "https://zandokh.com/image/catalog/products/2025-12/5582505111/TAKK9259.jpg", 
                description: "Trendy oversized fit with bold graphic design for a statement look. Streetwear-inspired comfort and style for a relaxed, modern aesthetic.",
                features: [
                    "Trendy Oversized Fit",
                    "Streetwear Style",
                    "Bold Graphic Print",
                    "Comfortable Loose Fit",
                    "Modern Fashion Statement"
                ]
            },
            { 
                id: 9, 
                name: "Backpack", 
                price: 32.99, 
                category: "bags", 
                image: "https://zandokh.com/image/catalog/products/2025-09/5582503055/ZD__0056.jpg", 
                description: "Trendy oversized fit with bold graphic design for a statement look. Streetwear-inspired comfort and style for a relaxed, modern aesthetic.",
                features: [
                    "Trendy Oversized Fit",
                    "Streetwear Style",
                    "Bold Graphic Print",
                    "Comfortable Loose Fit",
                    "Modern Fashion Statement"
                ]
            },
            { 
                id: 10, 
                name: "Starburst Wash T-Shirt", 
                price: 27.99, 
                category: "T-shirts", 
                image: "https://zandokh.com/image/catalog/products/Tag%20Space/10112510065/image_2025-12-23_11-25-40.jpg", 
                description: "Carefully pre-washed for that perfectly worn-in feel. Soft, faded look with authentic vintage style. Comfort meets retro cool in this unique design.",
                features: [
                    "Pre-Washed Vintage Look",
                    "Soft Faded Finish",
                    "Oversized Comfort Fit",
                    "Retro Style Details",
                    "Unique Vintage Appeal"
                ]
            },
            { 
                id: 11, 
                name: "Starburst Wash T-Shirt", 
                price: 27.99, 
                category: "T-shirts", 
                image: "https://zandokh.com/image/catalog/products/Tag%20Space/10112510065/image_2025-12-23_11-25-40.jpg", 
                description: "Carefully pre-washed for that perfectly worn-in feel. Soft, faded look with authentic vintage style. Comfort meets retro cool in this unique design.",
                features: [
                    "Pre-Washed Vintage Look",
                    "Soft Faded Finish",
                    "Oversized Comfort Fit",
                    "Retro Style Details",
                    "Unique Vintage Appeal"
                ]
            },
        ];

    // Products data
    let cart = [];
    let currentCategory = 'all';
    let maxPrice = 50;
    let searchQuery = '';
    let recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];

    // Telegram Bot Configuration
    const TELEGRAM_BOT_TOKEN = '8446198692:AAGeWIg3977AidOZZt39qzW2jYaolOZUVvE';
    const TELEGRAM_CHAT_ID = '5562993440';

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
        renderProducts();
        updateCartUI();
        setupEventListeners();
    });

    // Setup event listeners
    function setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('searchInput');
        const clearSearchBtn = document.getElementById('clearSearchBtn');
        const searchSuggestions = document.getElementById('searchSuggestions');

        searchInput.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                clearSearchBtn.classList.remove('hidden');
                searchSuggestions.classList.remove('hidden');
            } else {
                clearSearchBtn.classList.add('hidden');
                searchSuggestions.classList.add('hidden');
            }
            
            searchQuery = this.value.trim().toLowerCase();
            if (searchQuery.length >= 2) {
                performSearch();
            } else if (searchQuery === '') {
                clearSearch();
            }
        });

        searchInput.addEventListener('focus', function() {
            if (this.value.trim() !== '') {
                searchSuggestions.classList.remove('hidden');
            }
            updateRecentSearchesDisplay();
        });

        clearSearchBtn.addEventListener('click', function() {
            searchInput.value = '';
            this.classList.add('hidden');
            searchSuggestions.classList.add('hidden');
            clearSearch();
        });

        // Price range
        document.getElementById('priceRange').addEventListener('input', function() {
            maxPrice = this.value;
            document.getElementById('priceValue').textContent = `$${maxPrice}`;
            renderProducts();
        });

        // Category filters
        document.querySelectorAll('.filter-category').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.filter-category').forEach(b => {
                    b.classList.remove('bg-primary', 'text-white');
                    b.classList.add('bg-gray-200', 'text-gray-800');
                });
                this.classList.remove('bg-gray-200', 'text-gray-800');
                this.classList.add('bg-primary', 'text-white');
                currentCategory = this.dataset.category;
                renderProducts();
            });
        });

        // Cart
        document.getElementById('cartBtn').addEventListener('click', () => {
            renderCart();
            document.getElementById('cartModal').classList.remove('hidden');
        });

        document.getElementById('closeCart').addEventListener('click', () => {
            document.getElementById('cartModal').classList.add('hidden');
        });

        // Close modals on outside click
        document.getElementById('cartModal').addEventListener('click', (e) => {
            if (e.target.id === 'cartModal') {
                document.getElementById('cartModal').classList.add('hidden');
            }
        });

        // Back to products
        document.getElementById('backToProducts').addEventListener('click', () => {
            document.getElementById('productDetail').classList.add('hidden');
            document.getElementById('mainContent').classList.remove('hidden');
        });

        // Logo click
        document.getElementById('logo').addEventListener('click', () => {
            document.getElementById('productDetail').classList.add('hidden');
            document.getElementById('mainContent').classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Render products
    function renderProducts() {
        const filtered = products.filter(p => {
            const categoryMatch = currentCategory === 'all' || p.category === currentCategory;
            const priceMatch = p.price <= maxPrice;
            let searchMatch = true;

            if (searchQuery.trim() !== '') {
                const query = searchQuery.toLowerCase();
                searchMatch = 
                    p.name.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query) ||
                    p.features.some(feature => feature.toLowerCase().includes(query));
            }

            return categoryMatch && priceMatch && searchMatch;
        });

        const grid = document.getElementById('productGrid');
        const noResults = document.getElementById('noResultsMessage');
        const noResultsText = document.getElementById('noResultsText');
        const searchHeader = document.getElementById('searchResultsHeader');
        const filtersSection = document.getElementById('filtersSection');

        grid.innerHTML = '';

        if (searchQuery.trim() !== '') {
            searchHeader.classList.remove('hidden');
            document.getElementById('searchQueryDisplay').textContent = searchQuery;
            document.getElementById('searchResultsCount').textContent = 
                `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`;
            filtersSection.classList.add('hidden');
        } else {
            searchHeader.classList.add('hidden');
            filtersSection.classList.remove('hidden');
        }

        if (filtered.length === 0) {
            noResults.classList.remove('hidden');
            if (searchQuery.trim() !== '') {
                noResultsText.textContent = `No products found for "${searchQuery}". Try different keywords like "white", "bags", or "shoes".`;
            } else {
                noResultsText.textContent = "No products match your current filters. Try adjusting the category or price range.";
            }
            return;
        }

        noResults.classList.add('hidden');

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300';
            card.innerHTML = `
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
                    <span class="absolute top-3 left-3 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full uppercase">
                        ${product.category}
                    </span>
                </div>
                <div class="p-5">
                    <h3 class="text-lg font-bold text-gray-800 mb-2 line-clamp-1">${product.name}</h3>
                    <p class="text-2xl font-bold text-primary mb-3">$${product.price.toFixed(2)}</p>
                    <p class="text-gray-600 mb-4 text-sm line-clamp-2">${product.description.substring(0, 80)}...</p>
                    <div class="flex flex-col space-y-2">
                        <button onclick="addToCart(${product.id})" 
                                class="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2">
                            <i class="fas fa-shopping-cart"></i> Add to Bag
                        </button>
                        <button onclick="viewDetail(${product.id})" 
                                class="w-full bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition flex items-center justify-center gap-2">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // View product detail
    function viewDetail(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        document.getElementById('detailImage').src = product.image;
        document.getElementById('detailName').textContent = product.name;
        document.getElementById('detailPrice').textContent = `$${product.price.toFixed(2)}`;
        document.getElementById('detailCategory').textContent = product.category;
        document.getElementById('detailDescription').textContent = product.description;

        const featuresContainer = document.getElementById('detailFeatures');
        featuresContainer.innerHTML = '';
        product.features.forEach(feature => {
            const li = document.createElement('li');
            li.className = 'flex items-center text-gray-700';
            li.innerHTML = `<i class="fas fa-check text-green-500 mr-3"></i> ${feature}`;
            featuresContainer.appendChild(li);
        });

        document.getElementById('detailAddToCart').onclick = () => {
            addToCart(id);
            showNotification(`${product.name} added to cart!`);
        };

        document.getElementById('buyNowBtn').onclick = () => {
            addToCart(id);
            renderCart();
            document.getElementById('cartModal').classList.remove('hidden');
        };

        document.getElementById('mainContent').classList.add('hidden');
        document.getElementById('productDetail').classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    // Add to cart
    function addToCart(id) {
        const product = products.find(p => p.id === id);
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        showNotification(`${product.name} added to your bag!`);
    }

    // Update cart UI
    function updateCartUI() {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = count;
    }

    // Render cart
    function renderCart() {
        const itemsDiv = document.getElementById('cartItems');
        const emptyMsg = document.getElementById('emptyCartMessage');
        const summary = document.getElementById('cartSummary');

        itemsDiv.innerHTML = '';

        if (cart.length === 0) {
            emptyMsg.classList.remove('hidden');
            summary.classList.add('hidden');
            return;
        }

        emptyMsg.classList.add('hidden');
        summary.classList.remove('hidden');

        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const div = document.createElement('div');
            div.className = 'flex items-center justify-between border-b py-4';
            div.innerHTML = `
                <div class="flex items-center">
                    <img src="${item.image.replace('w=800', 'w=100')}" alt="${item.name}" 
                         class="w-16 h-16 object-cover rounded-lg mr-4">
                    <div>
                        <h4 class="font-semibold">${item.name}</h4>
                        <p class="text-gray-600 text-sm">$${item.price.toFixed(2)} each</p>
                        <div class="flex items-center mt-2">
                            <button onclick="updateQuantity(${item.id}, -1)" 
                                    class="px-3 py-1 bg-gray-200 rounded-l hover:bg-gray-300">
                                -
                            </button>
                            <span class="px-4 py-1 bg-gray-100">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" 
                                    class="px-3 py-1 bg-gray-200 rounded-r hover:bg-gray-300">
                                +
                            </button>
                            <button onclick="removeFromCart(${item.id})" 
                                    class="ml-4 text-red-500 hover:text-red-700">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <p class="font-bold">$${itemTotal.toFixed(2)}</p>
            `;
            itemsDiv.appendChild(div);
        });

        document.getElementById('cartTotal').textContent = total.toFixed(2);
        
        // Update checkout button
        const checkoutBtn = document.querySelector('#cartSummary button[onclick="checkout()"]');
        if (checkoutBtn) {
            checkoutBtn.onclick = checkout;
        }
    }

    // Update quantity
    function updateQuantity(id, change) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== id);
            }
            updateCartUI();
            renderCart();
        }
    }

    // Remove from cart
    function removeFromCart(id) {
        const item = products.find(p => p.id === id);
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
        renderCart();
        showNotification(`${item.name} removed from cart`);
    }

    // Clear cart
    function clearCart() {
        cart = [];
        updateCartUI();
        renderCart();
        showNotification("Cart cleared");
    }

    // Checkout function
    function checkout() {
        if (cart.length === 0) {
            showNotification("Your cart is empty!");
            return;
        }

        // Show checkout modal
        showCheckoutModal();
    }

    // Show checkout modal
    function showCheckoutModal() {
        const modal = document.createElement('div');
        modal.id = 'checkoutModal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-xl p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-2xl font-bold">Checkout</h3>
                    <button onclick="closeCheckoutModal()" class="text-gray-500 hover:text-gray-700 text-2xl">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <!-- Order Summary -->
                <div class="mb-6">
                    <h4 class="text-lg font-semibold mb-3">Order Summary</h4>
                    ${cart.map(item => `
                        <div class="flex justify-between items-center mb-2">
                            <div>
                                <span class="font-medium">${item.name}</span>
                                <span class="text-gray-600 text-sm ml-2">x${item.quantity}</span>
                            </div>
                            <span class="font-medium">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                    <div class="border-t pt-3 mt-3">
                        <div class="flex justify-between font-bold text-lg">
                            <span>Total:</span>
                            <span>$${calculateTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                
                <!-- Customer Information Form -->
                <form id="checkoutForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input type="text" name="name" required 
                               class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                               placeholder="John Doe">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                        <input type="email" name="email" required 
                               class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                               placeholder="john@example.com">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                        <input type="tel" name="phone" required 
                               class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                               placeholder="+1 (555) 123-4567">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Shipping Address *</label>
                        <textarea name="address" required rows="3"
                                  class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                  placeholder="123 Main St, City, State, ZIP Code"></textarea>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Special Instructions (Optional)</label>
                        <textarea name="instructions" rows="2"
                                  class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                  placeholder="Any special delivery instructions..."></textarea>
                    </div>
                    
                    <div class="flex space-x-3 pt-4">
                        <button type="button" onclick="closeCheckoutModal()" 
                                class="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition font-medium">
                            Cancel
                        </button>
                        <button type="submit" 
                                class="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-blue-600 transition font-medium">
                            <i class="fas fa-paper-plane mr-2"></i>Place Order
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Handle form submission
        document.getElementById('checkoutForm').addEventListener('submit', handleOrderSubmission);
    }

    // Close checkout modal
    function closeCheckoutModal() {
        const modal = document.getElementById('checkoutModal');
        if (modal) {
            modal.remove();
        }
    }

    // Calculate total
    function calculateTotal() {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Handle order submission
    async function handleOrderSubmission(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const customerData = Object.fromEntries(formData.entries());
        
        // Disable submit button and show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Processing...';
        submitBtn.disabled = true;
        
        try {
            // Prepare order data
            const orderData = {
                customer: customerData,
                order: {
                    items: cart.map(item => ({
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        total: item.price * item.quantity,
                        category: item.category
                    })),
                    subtotal: calculateTotal(),
                    shipping: 0, // Free shipping
                    total: calculateTotal(),
                    date: new Date().toLocaleString(),
                    orderId: 'TS' + Date.now() + Math.floor(Math.random() * 1000)
                }
            };
            
            // Send order to Telegram
            const telegramMessage = formatTelegramMessage(orderData);
            const sent = await sendToTelegram(telegramMessage);
            
            if (sent) {
                // Success - show confirmation
                showOrderConfirmation(orderData);
                
                // Clear cart
                clearCart();
                closeCheckoutModal();
                
                // Close cart modal if open
                document.getElementById('cartModal').classList.add('hidden');
                
                showNotification("Order placed successfully! We will contact you soon.");
            } else {
                throw new Error('Failed to send order');
            }
            
        } catch (error) {
            console.error('Order submission error:', error);
            showNotification("Error placing order. Please try again or contact us directly.");
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Format message for Telegram
    function formatTelegramMessage(orderData) {
        const { customer, order } = orderData;
        
        let message = `🛍️ *NEW ORDER - T-Shirt Shop* 🛍️\n`;
        message += `═══════════════════════════════\n\n`;
        
        // Order Info
        message += `📋 *ORDER INFORMATION*\n`;
        message += `Order ID: ${order.orderId}\n`;
        message += `Date: ${order.date}\n`;
        message += `═══════════════════════════════\n\n`;
        
        // Customer Info
        message += `👤 *CUSTOMER INFORMATION*\n`;
        message += `• Name: ${customer.name}\n`;
        message += `• Email: ${customer.email}\n`;
        message += `• Phone: ${customer.phone}\n`;
        message += `• Address: ${customer.address}\n`;
        if (customer.instructions) {
            message += `• Instructions: ${customer.instructions}\n`;
        }
        message += `═══════════════════════════════\n\n`;
        
        // Order Items
        message += `🛒 *ORDER ITEMS*\n`;
        order.items.forEach((item, index) => {
            message += `${index + 1}. *${item.name}*\n`;
            message += `   └─ Category: ${item.category}\n`;
            message += `   └─ Quantity: ${item.quantity}\n`;
            message += `   └─ Price: $${item.price.toFixed(2)} each\n`;
            message += `   └─ Subtotal: $${item.total.toFixed(2)}\n\n`;
        });
        
        // Order Summary
        message += `💰 *ORDER SUMMARY*\n`;
        message += `Items: ${order.items.reduce((sum, item) => sum + item.quantity, 0)}\n`;
        message += `Subtotal: $${order.subtotal.toFixed(2)}\n`;
        message += `Shipping: $${order.shipping.toFixed(2)}\n`;
        message += `═══════════════════════════════\n`;
        message += `*TOTAL: $${order.total.toFixed(2)}*\n\n`;
        
        // Footer
        message += `✅ Order received at: ${new Date().toLocaleTimeString()}\n`;
        message += `📱 Customer needs to be contacted for payment confirmation.`;
        
        return message;
    }

    // Send message to Telegram
    async function sendToTelegram(message) {
        try {
            const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'Markdown',
                    disable_notification: false
                })
            });
            
            if (!response.ok) {
                throw new Error(`Telegram API error: ${response.status}`);
            }
            
            return true;
        } catch (error) {
            console.error('Telegram send error:', error);
            return false;
        }
    }

    // Show order confirmation
    function showOrderConfirmation(orderData) {
        const confirmation = document.createElement('div');
        confirmation.id = 'orderConfirmation';
        confirmation.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        confirmation.innerHTML = `
            <div class="bg-white rounded-xl p-6 max-w-md w-full mx-4">
                <div class="text-center mb-6">
                    <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-check text-green-600 text-2xl"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-800 mb-2">Order Confirmed!</h3>
                    <p class="text-gray-600 mb-4">Thank you for your purchase. Your order has been received.</p>
                </div>
                
                <div class="bg-gray-50 rounded-lg p-4 mb-6">
                    <div class="text-center mb-4">
                        <p class="text-sm text-gray-500">Order ID</p>
                        <p class="font-bold text-lg text-primary">${orderData.order.orderId}</p>
                    </div>
                    
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Customer:</span>
                            <span class="font-medium">${orderData.customer.name}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Email:</span>
                            <span class="font-medium">${orderData.customer.email}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Total Amount:</span>
                            <span class="font-bold">$${orderData.order.total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="text-center text-sm text-gray-500 mb-6">
                    <p>We will contact you shortly to confirm payment and shipping details.</p>
                </div>
                
                <button onclick="closeOrderConfirmation()" 
                        class="w-full bg-primary text-white py-3 rounded-lg hover:bg-blue-600 transition font-medium">
                    <i class="fas fa-shopping-bag mr-2"></i>Continue Shopping
                </button>
            </div>
        `;
        
        document.body.appendChild(confirmation);
    }

    // Close order confirmation
    function closeOrderConfirmation() {
        const confirmation = document.getElementById('orderConfirmation');
        if (confirmation) {
            confirmation.remove();
        }
    }

    // Perform search
    function performSearch() {
        if (searchQuery.trim() !== '' && !recentSearches.includes(searchQuery.toLowerCase())) {
            recentSearches.unshift(searchQuery.toLowerCase());
            recentSearches = recentSearches.slice(0, 5);
            localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
        }

        // Hide detail page if open
        document.getElementById('productDetail').classList.add('hidden');
        document.getElementById('mainContent').classList.remove('hidden');

        renderProducts();
        
        // Scroll to products
        if (searchQuery.trim() !== '') {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Quick search
    function quickSearch(term) {
        document.getElementById('searchInput').value = term;
        searchQuery = term.toLowerCase();
        performSearch();
        document.getElementById('searchSuggestions').classList.add('hidden');
    }

    // Clear search
    function clearSearch() {
        searchQuery = '';
        document.getElementById('searchInput').value = '';
        document.getElementById('searchSuggestions').classList.add('hidden');
        renderProducts();
    }

    // Update recent searches display
    function updateRecentSearchesDisplay() {
        const recentList = document.getElementById('recentSearchesList');
        const recentSection = document.getElementById('recentSearchesSection');

        if (recentSearches.length > 0) {
            recentSection.classList.remove('hidden');
            recentList.innerHTML = '';

            recentSearches.forEach(term => {
                const button = document.createElement('button');
                button.className = 'block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded';
                button.innerHTML = `<i class="fas fa-history text-gray-400 mr-2"></i> ${term}`;
                button.onclick = () => quickSearch(term);
                recentList.appendChild(button);
            });
        } else {
            recentSection.classList.add('hidden');
        }
    }

    // Show notification
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.replace('translate-x-full', 'translate-x-0'), 10);
        setTimeout(() => {
            notification.classList.replace('translate-x-0', 'translate-x-full');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });