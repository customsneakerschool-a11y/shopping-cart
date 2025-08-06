# 📚 API Reference Documentation

**Complete API documentation for Custom Sneaker School Shopping Cart**

## 🏗️ **Architecture Overview**

### **Core Components:**
```
Frontend (Client-Side)
├── Shopping Cart Logic (cart.js)
├── Payment Processing (payments.js)
├── Product Management (products.js)
└── Application Controller (app.js)

Backend (Server-Side)
├── Payment Gateway APIs
├── Systeme.io Webhooks
└── Email Notifications
```

---

## 💳 **Payment Gateway APIs**

### **Square Payments API**

#### **Configuration**
```javascript
const squareConfig = {
    applicationId: 'YOUR_SQUARE_APP_ID',
    locationId: 'YOUR_SQUARE_LOCATION_ID',
    environment: 'sandbox', // or 'production'
    currencyCode: 'USD',
    countryCode: 'US'
};
```

#### **Initialize Square**
```javascript
// Initialize Square SDK
const payments = Square.payments(squareConfig.applicationId, squareConfig.locationId);
const card = payments.card();
```

#### **Process Payment**
```javascript
async function processSquarePayment(paymentData) {
    try {
        const result = await card.tokenize();
        if (result.status === 'OK') {
            // Send token to server for processing
            const response = await fetch('/api/payments/square', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    token: result.token,
                    amount: paymentData.amount,
                    currency: 'USD'
                })
            });
            return await response.json();
        }
    } catch (error) {
        console.error('Square payment error:', error);
        throw error;
    }
}
```

#### **Test Cards**
```javascript
// Square Test Cards
const testCards = {
    visa: '4111111111111111',
    mastercard: '5555555555554444',
    amex: '378282246310005',
    discover: '6011111111111117'
};
```

### **MoonPay API**

#### **Configuration**
```javascript
const moonpayConfig = {
    publicKey: 'YOUR_MOONPAY_PUBLIC_KEY',
    walletAddress: 'YOUR_WALLET_ADDRESS',
    environment: 'sandbox', // or 'production'
    defaultCurrencyCode: 'XRP',
    supportedCurrencies: ['ETH', 'BTC', 'USDC', 'USDT', 'XRP']
};
```

#### **On-Ramp (Fiat to Crypto)**
```javascript
async function initializeMoonPayOnRamp(amount, currency) {
    const moonpayWidget = MoonPay.init({
        publicKey: moonpayConfig.publicKey,
        environment: moonpayConfig.environment,
        walletAddress: moonpayConfig.walletAddress,
        defaultCurrencyCode: currency,
        amount: amount,
        onComplete: (data) => {
            console.log('Payment completed:', data);
            // Handle successful payment
        },
        onError: (error) => {
            console.error('Payment error:', error);
            // Handle payment error
        }
    });
    
    moonpayWidget.mount('#moonpay-container');
}
```

#### **Off-Ramp (Crypto to Fiat)**
```javascript
async function initializeMoonPayOffRamp(amount, currency) {
    const moonpayOffRampWidget = MoonPay.init({
        publicKey: moonpayConfig.publicKey,
        environment: moonpayConfig.environment,
        walletAddress: moonpayConfig.walletAddress,
        defaultCurrencyCode: currency,
        amount: amount,
        type: 'sell', // Off-ramp mode
        onComplete: (data) => {
            console.log('Sell completed:', data);
            // Handle successful sell
        },
        onError: (error) => {
            console.error('Sell error:', error);
            // Handle sell error
        }
    });
    
    moonpayOffRampWidget.mount('#moonpay-offramp-container');
}
```

---

## 🌐 **Systeme.io API**

### **Webhook Configuration**

#### **Webhook Endpoint**
```javascript
// Webhook URL for receiving events
const webhookUrl = 'https://your-domain.com/api/systeme-webhook';

// Webhook events to handle
const webhookEvents = [
    'payment.received',
    'subscription.created',
    'subscription.cancelled',
    'course.access.granted',
    'email.sent'
];
```

#### **Webhook Handler**
```javascript
async function handleSystemeWebhook(event, data) {
    switch (event) {
        case 'payment.received':
            await handlePaymentReceived(data);
            break;
        case 'subscription.created':
            await handleSubscriptionCreated(data);
            break;
        case 'subscription.cancelled':
            await handleSubscriptionCancelled(data);
            break;
        case 'course.access.granted':
            await handleCourseAccessGranted(data);
            break;
        default:
            console.log('Unknown webhook event:', event);
    }
}
```

### **API Authentication**

#### **API Key Configuration**
```javascript
const systemeConfig = {
    apiKey: 'YOUR_SYSTEME_API_KEY',
    webhookUrl: 'YOUR_WEBHOOK_URL',
    enabled: true
};
```

#### **API Request Example**
```javascript
async function sendToSystemeAPI(endpoint, data) {
    const response = await fetch(`https://api.systeme.io/${endpoint}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${systemeConfig.apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    
    return await response.json();
}
```

### **Email Templates**

#### **Welcome Email**
```javascript
const welcomeEmailTemplate = {
    subject: 'Welcome to Custom Sneaker School!',
    template: `
        Hi {{firstName}},
        
        Welcome to Custom Sneaker School! Your course access is now active.
        
        Login: {{loginUrl}}
        Password: {{password}}
        
        Best regards,
        Custom Sneaker School Team
    `
};
```

#### **Trial Reminder Email**
```javascript
const trialReminderTemplate = {
    subject: 'Your trial ends tomorrow!',
    template: `
        Hi {{firstName}},
        
        Your 7-day trial ends in 24 hours. You'll be automatically enrolled in our $47/month course.
        
        To cancel: {{cancelUrl}}
        To upgrade: {{upgradeUrl}}
        
        Best regards,
        Custom Sneaker School Team
    `
};
```

---

## 🛒 **Shopping Cart API**

### **Cart Management**

#### **Add Item to Cart**
```javascript
function addToCart(product, quantity = 1, options = {}) {
    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        type: product.type,
        options: options
    };
    
    // Add size/gender for sneakers
    if (product.type === 'sneaker') {
        cartItem.selectedSize = options.size;
        cartItem.selectedGender = options.gender;
    }
    
    // Add subscription details for courses
    if (product.type === 'subscription') {
        cartItem.subscriptionType = product.subscriptionType;
        cartItem.monthlyPrice = product.monthlyPrice;
        cartItem.trialDays = product.trialDays;
    }
    
    cart.items.push(cartItem);
    cart.saveCart();
    cart.updateCartDisplay();
}
```

#### **Remove Item from Cart**
```javascript
function removeFromCart(productId) {
    cart.items = cart.items.filter(item => item.id !== productId);
    cart.saveCart();
    cart.updateCartDisplay();
}
```

#### **Update Cart Item Quantity**
```javascript
function updateCartItemQuantity(productId, quantity) {
    const item = cart.items.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        cart.saveCart();
        cart.updateCartDisplay();
    }
}
```

#### **Get Cart Total**
```javascript
function getCartTotal() {
    return cart.items.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}
```

### **Checkout Process**

#### **Process Checkout**
```javascript
async function processCheckout() {
    const hasSneakers = cart.items.some(item => item.type === 'sneaker');
    const hasSubscriptions = cart.items.some(item => item.type === 'subscription');
    const hasServices = cart.items.some(item => item.type === 'service');
    
    if (hasSneakers && (hasSubscriptions || hasServices)) {
        showNotification('Please separate sneaker orders from subscriptions and services.', 'error');
        return;
    }
    
    if (hasSneakers) {
        showSneakerCheckout();
    } else if (hasSubscriptions) {
        showSubscriptionCheckout();
    } else if (hasServices) {
        showServiceCheckout();
    } else {
        showPaymentModal();
    }
}
```

---

## 📝 **Form Processing API**

### **Design Consultation Form**

#### **Form Data Structure**
```javascript
const designFormData = {
    // Basic Contact Info
    name: '',
    email: '',
    phone: '',
    
    // Sneaker Base Options
    brandModel: '',
    sizeType: 'adult', // 'adult' or 'child'
    gender: 'male', // 'male' or 'female'
    size: '',
    
    // Design Preferences
    colorScheme: '',
    themes: [],
    inspirationImages: [],
    placement: [],
    
    // Personalization
    customText: '',
    fontStyle: '',
    graphics: [],
    story: '',
    detailLevel: '',
    
    // Material Preferences
    finishes: [],
    
    // Budget
    budgetRange: '',
    
    // Additional Notes
    notes: '',
    
    // Consent
    termsAccepted: false,
    marketingConsent: false
};
```

#### **Form Validation**
```javascript
function validateDesignForm(formData) {
    const errors = [];
    
    // Required fields
    if (!formData.name) errors.push('Name is required');
    if (!formData.email) errors.push('Email is required');
    if (!formData.brandModel) errors.push('Brand/Model is required');
    if (!formData.size) errors.push('Size is required');
    if (!formData.colorScheme) errors.push('Color scheme is required');
    if (!formData.budgetRange) errors.push('Budget range is required');
    if (!formData.termsAccepted) errors.push('Terms must be accepted');
    
    // Email validation
    if (formData.email && !isValidEmail(formData.email)) {
        errors.push('Invalid email format');
    }
    
    // File validation
    if (formData.inspirationImages.length > 0) {
        for (let file of formData.inspirationImages) {
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                errors.push('File size must be less than 10MB');
            }
            if (!isAllowedFileType(file.name)) {
                errors.push('Invalid file type. Allowed: JPG, PNG, PDF');
            }
        }
    }
    
    return errors;
}
```

#### **Submit Form**
```javascript
async function submitDesignForm(formData) {
    try {
        // Validate form
        const errors = validateDesignForm(formData);
        if (errors.length > 0) {
            throw new Error(errors.join(', '));
        }
        
        // Process payment first
        const paymentResult = await processPayment({
            amount: 19.99,
            currency: 'USD',
            description: 'Digital Design Consultation'
        });
        
        if (paymentResult.success) {
            // Send form data to email
            await sendDesignFormEmail(formData);
            
            // Store form data
            const form = createDesignForm(formData);
            
            showNotification('Design consultation submitted successfully!', 'success');
            return { success: true, formId: form.id };
        } else {
            throw new Error('Payment failed');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        showNotification(error.message, 'error');
        return { success: false, error: error.message };
    }
}
```

### **Invoice Creator API**

#### **Invoice Data Structure**
```javascript
const invoiceData = {
    // Client Information
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientAddress: '',
    
    // Invoice Details
    invoiceNumber: '',
    invoiceDate: '',
    dueDate: '',
    paymentTerms: '',
    
    // Items
    items: [
        {
            description: '',
            quantity: 1,
            unitPrice: 0,
            total: 0
        }
    ],
    
    // Totals
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    
    // Notes
    notes: '',
    
    // Payment
    paymentMethod: 'square', // 'square' or 'moonpay'
    paymentLink: ''
};
```

#### **Generate Invoice**
```javascript
async function generateInvoice(invoiceData) {
    try {
        // Calculate totals
        const subtotal = invoiceData.items.reduce((sum, item) => {
            return sum + (item.quantity * item.unitPrice);
        }, 0);
        
        const total = subtotal + invoiceData.tax + invoiceData.shipping;
        
        // Generate payment link
        const paymentLink = await generatePaymentLink({
            amount: total,
            currency: 'USD',
            description: `Invoice #${invoiceData.invoiceNumber}`,
            method: invoiceData.paymentMethod
        });
        
        // Create invoice
        const invoice = {
            ...invoiceData,
            subtotal,
            total,
            paymentLink,
            status: 'pending',
            createdAt: new Date().toISOString()
        };
        
        // Store invoice
        saveInvoice(invoice);
        
        // Send invoice email
        await sendInvoiceEmail(invoice);
        
        return { success: true, invoice };
    } catch (error) {
        console.error('Invoice generation error:', error);
        return { success: false, error: error.message };
    }
}
```

---

## 🔧 **Utility Functions**

### **Configuration Helper**
```javascript
const ConfigHelper = {
    // Get sneaker sizes for gender
    getSneakerSizes(gender) {
        return gender === 'male' 
            ? ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13']
            : ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11'];
    },
    
    // Get budget ranges
    getBudgetRanges(type) {
        if (type === 'adult') {
            return [
                { label: '$299.99 - $414.99', value: '299.99-414.99' },
                { label: '$415.00 - $514.99', value: '415.00-514.99' },
                { label: '$515.00 - $600.00', value: '515.00-600.00' }
            ];
        } else {
            return [
                { label: '$149.99 - $189.00', value: '149.99-189.00' },
                { label: '$190.00 - $249.99', value: '190.00-249.99' },
                { label: '$250.00 - $299.99', value: '250.00-299.99' }
            ];
        }
    },
    
    // Validate email
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },
    
    // Validate phone
    validatePhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    },
    
    // Get file size in MB
    getFileSizeMB(bytes) {
        return (bytes / (1024 * 1024)).toFixed(2);
    },
    
    // Check if file type is allowed
    isFileTypeAllowed(filename) {
        const allowedTypes = ['jpg', 'jpeg', 'png', 'pdf'];
        const extension = filename.split('.').pop().toLowerCase();
        return allowedTypes.includes(extension);
    },
    
    // Generate invoice number
    generateInvoiceNumber() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `INV-${year}${month}-${random}`;
    }
};
```

### **Local Storage Management**
```javascript
const StorageManager = {
    // Save data to localStorage
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Storage save error:', error);
            return false;
        }
    },
    
    // Load data from localStorage
    load(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Storage load error:', error);
            return defaultValue;
        }
    },
    
    // Remove data from localStorage
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage remove error:', error);
            return false;
        }
    },
    
    // Clear all data
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Storage clear error:', error);
            return false;
        }
    }
};
```

---

## 📊 **Error Handling**

### **Error Types**
```javascript
const ErrorTypes = {
    PAYMENT_FAILED: 'PAYMENT_FAILED',
    NETWORK_ERROR: 'NETWORK_ERROR',
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    STORAGE_ERROR: 'STORAGE_ERROR',
    WEBHOOK_ERROR: 'WEBHOOK_ERROR',
    API_ERROR: 'API_ERROR'
};
```

### **Error Handler**
```javascript
function handleError(error, type = 'API_ERROR') {
    console.error(`${type}:`, error);
    
    // Log error for monitoring
    if (CONFIG.monitoring.enabled) {
        logError(type, error);
    }
    
    // Show user-friendly message
    const messages = {
        PAYMENT_FAILED: 'Payment processing failed. Please try again.',
        NETWORK_ERROR: 'Network connection error. Please check your internet connection.',
        VALIDATION_ERROR: 'Please check your input and try again.',
        STORAGE_ERROR: 'Unable to save data. Please try again.',
        WEBHOOK_ERROR: 'Integration error. Please contact support.',
        API_ERROR: 'Service temporarily unavailable. Please try again.'
    };
    
    showNotification(messages[type] || messages.API_ERROR, 'error');
}
```

---

## 🔒 **Security Considerations**

### **API Key Protection**
```javascript
// Never expose API keys in client-side code
// Use environment variables in production
const CONFIG = {
    payments: {
        square: {
            applicationId: process.env.SQUARE_APP_ID,
            locationId: process.env.SQUARE_LOCATION_ID
        },
        moonpay: {
            publicKey: process.env.MOONPAY_PUBLIC_KEY,
            walletAddress: process.env.MOONPAY_WALLET_ADDRESS
        }
    }
};
```

### **Input Validation**
```javascript
function sanitizeInput(input) {
    return input
        .replace(/[<>]/g, '') // Remove HTML tags
        .trim()
        .substring(0, 1000); // Limit length
}
```

### **CSRF Protection**
```javascript
// Add CSRF token to requests
function addCSRFToken(headers) {
    const token = document.querySelector('meta[name="csrf-token"]')?.content;
    if (token) {
        headers['X-CSRF-Token'] = token;
    }
    return headers;
}
```

---

## 📈 **Performance Optimization**

### **Lazy Loading**
```javascript
// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}
```

### **Debouncing**
```javascript
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced search
const debouncedSearch = debounce((query) => {
    filterProducts(query);
}, 300);
```

---

**Status: ✅ API Reference Complete**

This API reference provides comprehensive documentation for all integrations and functions in the Custom Sneaker School shopping cart system. 