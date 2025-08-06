// Enhanced Shopping Cart Class
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.subscriptions = this.loadSubscriptions();
        this.forms = this.loadForms();
        this.invoices = this.loadInvoices();
        this.updateCartCount();
    }

    // Load cart from localStorage
    loadCart() {
        const saved = localStorage.getItem('shoppingCart');
        return saved ? JSON.parse(saved) : [];
    }

    // Load subscriptions from localStorage
    loadSubscriptions() {
        const saved = localStorage.getItem('subscriptions');
        return saved ? JSON.parse(saved) : [];
    }

    // Load forms from localStorage
    loadForms() {
        const saved = localStorage.getItem('designForms');
        return saved ? JSON.parse(saved) : [];
    }

    // Load invoices from localStorage
    loadInvoices() {
        const saved = localStorage.getItem('invoices');
        return saved ? JSON.parse(saved) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    // Save subscriptions to localStorage
    saveSubscriptions() {
        localStorage.setItem('subscriptions', JSON.stringify(this.subscriptions));
    }

    // Save forms to localStorage
    saveForms() {
        localStorage.setItem('designForms', JSON.stringify(this.forms));
    }

    // Save invoices to localStorage
    saveInvoices() {
        localStorage.setItem('invoices', JSON.stringify(this.invoices));
    }

    // Add item to cart with size selection for sneakers
    addToCart(product, quantity = 1, options = {}) {
        const existingItem = this.items.find(item => {
            if (product.type === 'sneaker') {
                return item.id === product.id && 
                       item.selectedSize === options.size && 
                       item.selectedGender === options.gender;
            }
            return item.id === product.id;
        });

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            const cartItem = {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                type: product.type,
                options: options
            };

            // Add size and gender for sneakers
            if (product.type === 'sneaker') {
                cartItem.selectedSize = options.size;
                cartItem.selectedGender = options.gender;
                cartItem.conceptImage = product.conceptImage;
            }

            // Add subscription details for courses
            if (product.type === 'subscription') {
                cartItem.subscriptionType = product.subscriptionType;
                cartItem.monthlyPrice = product.monthlyPrice;
                cartItem.trialDays = product.trialDays;
            }

            this.items.push(cartItem);
        }

        this.saveCart();
        this.updateCartDisplay();
        this.showNotification(`${product.name} added to cart!`);
    }

    // Remove item from cart
    removeFromCart(index) {
        this.items.splice(index, 1);
        this.saveCart();
        this.updateCartDisplay();
    }

    // Update item quantity
    updateQuantity(index, quantity) {
        if (quantity <= 0) {
            this.removeFromCart(index);
        } else {
            this.items[index].quantity = quantity;
            this.saveCart();
            this.updateCartDisplay();
        }
    }

    // Get cart items
    getCartItems() {
        return this.items;
    }

    // Get cart total
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }

    // Get cart count
    getCartCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    // Update cart count display
    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            cartCount.textContent = this.getCartCount();
        }
    }

    // Update cart display
    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (!cartItems || !cartTotal) return;

        if (this.items.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
            cartTotal.textContent = '$0.00';
            return;
        }

        cartItems.innerHTML = this.items.map((item, index) => {
            let itemDisplay = `
                <div class="cart-item">
                    <div class="cart-item-image">${item.image || '📦'}</div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
            `;

            // Add size and gender info for sneakers
            if (item.type === 'sneaker' && item.selectedSize && item.selectedGender) {
                itemDisplay += `<p>Size: ${item.selectedSize} (${item.selectedGender})</p>`;
            }

            // Add subscription info for courses
            if (item.type === 'subscription') {
                if (item.subscriptionType === 'trial') {
                    itemDisplay += `<p>7-Day Trial → $${item.monthlyPrice}/month</p>`;
                } else if (item.subscriptionType === 'vip') {
                    itemDisplay += `<p>VIP Access - $${item.monthlyPrice}/month</p>`;
                } else {
                    itemDisplay += `<p>Monthly Access - $${item.monthlyPrice}/month</p>`;
                }
            }

            itemDisplay += `
                        <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" onclick="cart.updateQuantity(${index}, ${item.quantity - 1})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="cart.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                        <button class="remove-btn" onclick="cart.removeFromCart(${index})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;

            return itemDisplay;
        }).join('');

        cartTotal.textContent = `$${this.getTotal().toFixed(2)}`;
    }

    // Clear cart
    clearCart() {
        this.items = [];
        this.saveCart();
        this.updateCartDisplay();
    }

    // Process checkout
    async processCheckout() {
        if (this.items.length === 0) {
            this.showNotification('Your cart is empty!', 'error');
            return;
        }

        // Check for mixed product types
        const hasSneakers = this.items.some(item => item.type === 'sneaker');
        const hasSubscriptions = this.items.some(item => item.type === 'subscription');
        const hasServices = this.items.some(item => item.type === 'service');

        if (hasSneakers && (hasSubscriptions || hasServices)) {
            this.showNotification('Please separate sneaker orders from subscriptions and services.', 'error');
            return;
        }

        // Show appropriate checkout flow
        if (hasSneakers) {
            this.showSneakerCheckout();
        } else if (hasSubscriptions) {
            this.showSubscriptionCheckout();
        } else if (hasServices) {
            this.showServiceCheckout();
        } else {
            this.showPaymentModal();
        }
    }

    // Show sneaker checkout with size selection
    showSneakerCheckout() {
        const modal = document.getElementById('sneakerCheckoutModal');
        if (modal) {
            modal.classList.add('show');
            this.updateSneakerCheckoutDisplay();
        }
    }

    // Show subscription checkout
    showSubscriptionCheckout() {
        const modal = document.getElementById('subscriptionCheckoutModal');
        if (modal) {
            modal.classList.add('show');
            this.updateSubscriptionCheckoutDisplay();
        }
    }

    // Show service checkout
    showServiceCheckout() {
        const modal = document.getElementById('serviceCheckoutModal');
        if (modal) {
            modal.classList.add('show');
            this.updateServiceCheckoutDisplay();
        }
    }

    // Update sneaker checkout display
    updateSneakerCheckoutDisplay() {
        const orderItems = document.getElementById('sneakerOrderItems');
        const orderTotal = document.getElementById('sneakerOrderTotal');
        
        if (!orderItems || !orderTotal) return;

        orderItems.innerHTML = this.items.map(item => `
            <div class="order-item">
                <div class="order-item-info">
                    <span>${item.name}</span>
                    <span>Size: ${item.selectedSize} (${item.selectedGender})</span>
                </div>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        orderTotal.textContent = `$${this.getTotal().toFixed(2)}`;
    }

    // Update subscription checkout display
    updateSubscriptionCheckoutDisplay() {
        const orderItems = document.getElementById('subscriptionOrderItems');
        const orderTotal = document.getElementById('subscriptionOrderTotal');
        
        if (!orderItems || !orderTotal) return;

        orderItems.innerHTML = this.items.map(item => `
            <div class="order-item">
                <div class="order-item-info">
                    <span>${item.name}</span>
                    <span>${item.subscriptionType === 'trial' ? '7-Day Trial' : 'Monthly Access'}</span>
                </div>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `).join('');

        orderTotal.textContent = `$${this.getTotal().toFixed(2)}`;
    }

    // Update service checkout display
    updateServiceCheckoutDisplay() {
        const orderItems = document.getElementById('serviceOrderItems');
        const orderTotal = document.getElementById('serviceOrderTotal');
        
        if (!orderItems || !orderTotal) return;

        orderItems.innerHTML = this.items.map(item => `
            <div class="order-item">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `).join('');

        orderTotal.textContent = `$${this.getTotal().toFixed(2)}`;
    }

    // Create subscription
    createSubscription(userData, subscriptionData) {
        const subscription = {
            id: this.generateId(),
            userId: userData.email,
            type: subscriptionData.type,
            startDate: new Date(),
            trialEndDate: subscriptionData.type === 'trial' ? 
                new Date(Date.now() + (7 * 24 * 60 * 60 * 1000)) : null,
            monthlyPrice: subscriptionData.monthlyPrice,
            status: 'active',
            userData: userData
        };

        this.subscriptions.push(subscription);
        this.saveSubscriptions();

        // Send welcome email and course access
        this.sendWelcomeEmail(userData, subscription);
        this.grantCourseAccess(userData, subscription);

        return subscription;
    }

    // Create design form submission
    createDesignForm(formData) {
        const form = {
            id: this.generateId(),
            submittedAt: new Date(),
            status: 'pending',
            data: formData
        };

        this.forms.push(form);
        this.saveForms();

        return form;
    }

    // Create invoice
    createInvoice(invoiceData) {
        const invoice = {
            id: this.generateId(),
            invoiceNumber: this.generateInvoiceNumber(),
            createdDate: new Date(),
            dueDate: new Date(Date.now() + (30 * 24 * 60 * 60 * 1000)), // 30 days
            status: 'pending',
            data: invoiceData,
            total: this.calculateInvoiceTotal(invoiceData)
        };

        this.invoices.push(invoice);
        this.saveInvoices();

        return invoice;
    }

    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Generate invoice number
    generateInvoiceNumber() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const count = this.invoices.length + 1;
        return `INV-${year}${month}-${String(count).padStart(4, '0')}`;
    }

    // Calculate invoice total
    calculateInvoiceTotal(invoiceData) {
        const subtotal = invoiceData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08; // 8% tax
        const shipping = invoiceData.shippingCost || 0;
        return subtotal + tax + shipping;
    }

    // Send welcome email
    async sendWelcomeEmail(userData, subscription) {
        const emailData = {
            to: userData.email,
            subject: 'Welcome to Custom Sneaker School!',
            template: 'welcome-email',
            data: {
                name: userData.name,
                subscriptionType: subscription.type,
                courseAccess: subscription.type === 'trial' ? '7-day trial' : 'full access',
                loginUrl: 'https://customsneakerschool.systeme.io/login'
            }
        };

        // Send to Systeme.io webhook
        await this.sendToSystemeWebhook('email', emailData);
    }

    // Grant course access
    async grantCourseAccess(userData, subscription) {
        const accessData = {
            email: userData.email,
            name: userData.name,
            subscriptionType: subscription.type,
            courseId: subscription.type === 'vip' ? 'vip-course' : 'standard-course',
            accessLevel: subscription.type === 'vip' ? 'vip' : 'standard'
        };

        // Send to Systeme.io webhook
        await this.sendToSystemeWebhook('course-access', accessData);
    }

    // Send to Systeme.io webhook
    async sendToSystemeWebhook(type, data) {
        try {
            const webhookUrl = CONFIG.systeme.webhookUrl;
            if (!webhookUrl) return;

            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${CONFIG.systeme.apiKey}`
                },
                body: JSON.stringify({
                    type: type,
                    data: data,
                    timestamp: new Date().toISOString()
                })
            });

            if (!response.ok) {
                console.error('Webhook failed:', response.statusText);
            }
        } catch (error) {
            console.error('Webhook error:', error);
        }
    }

    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Show payment modal
    showPaymentModal() {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.add('show');
            this.updatePaymentModal();
        }
    }

    // Hide payment modal
    hidePaymentModal() {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }

    // Update payment modal
    updatePaymentModal() {
        const orderItems = document.getElementById('orderItems');
        const orderTotal = document.getElementById('orderTotal');
        
        if (!orderItems || !orderTotal) return;

        orderItems.innerHTML = this.items.map(item => `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        orderTotal.textContent = `$${this.getTotal().toFixed(2)}`;
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShoppingCart;
} 