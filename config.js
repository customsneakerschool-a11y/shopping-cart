// Enhanced Configuration for Systeme.io Shopping Cart
// Update these values according to your setup

const CONFIG = {
    // Payment Gateway Configuration
    payments: {
        // Square Configuration
        square: {
            applicationId: 'YOUR_SQUARE_APPLICATION_ID', // Replace with your Square App ID
            locationId: 'YOUR_SQUARE_LOCATION_ID', // Replace with your Square Location ID
            environment: 'sandbox', // Change to 'production' for live payments
            currencyCode: 'USD',
            countryCode: 'US'
        },
        
        // MoonPay Configuration
        moonpay: {
            publicKey: 'YOUR_MOONPAY_PUBLIC_KEY', // Replace with your MoonPay public key
            environment: 'sandbox', // Change to 'production' for live payments
            walletAddress: 'YOUR_WALLET_ADDRESS', // Replace with your wallet address
            defaultCurrencyCode: 'ETH',
            supportedCurrencies: ['ETH', 'BTC', 'USDC', 'USDT', 'XRP'],
            offRampEnabled: true, // Enable off-ramp functionality
            onRampEnabled: true   // Enable on-ramp functionality
        }
    },

    // Store Configuration
    store: {
        name: 'Custom Sneaker School',
        description: 'Professional custom sneaker design and courses',
        currency: 'USD',
        currencySymbol: '$',
        taxRate: 0.08, // 8% tax rate
        shippingCost: 9.99,
        freeShippingThreshold: 99.99,
        email: 'customsneakerschool@gmail.com'
    },

    // UI Configuration
    ui: {
        theme: {
            primaryColor: '#667eea',
            secondaryColor: '#764ba2',
            accentColor: '#ff4757',
            successColor: '#27ae60',
            errorColor: '#e74c3c',
            warningColor: '#f39c12'
        },
        animations: {
            enabled: true,
            duration: 300
        },
        cart: {
            autoClose: true,
            closeDelay: 3000
        },
        modals: {
            backdropBlur: true,
            closeOnOutsideClick: true
        }
    },

    // Product Configuration
    products: {
        showStock: true,
        showCategory: true,
        showDescription: true,
        maxQuantity: 99,
        lowStockThreshold: 5,
        imageZoom: true, // Enable image zoom for sneakers
        sizeSelection: true, // Enable size selection for sneakers
        genderSelection: true // Enable gender selection for sneakers
    },

    // Search Configuration
    search: {
        enabled: true,
        debounceDelay: 300,
        minQueryLength: 2
    },

    // Local Storage Configuration
    storage: {
        cartKey: 'shoppingCart',
        subscriptionsKey: 'subscriptions',
        formsKey: 'designForms',
        invoicesKey: 'invoices',
        settingsKey: 'storeSettings',
        maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    },

    // API Configuration
    api: {
        baseUrl: '/api',
        timeout: 10000,
        retryAttempts: 3
    },

    // Systeme.io Integration
    systeme: {
        enabled: true,
        webhookUrl: 'YOUR_SYSTEME_WEBHOOK_URL', // Replace with your webhook URL
        apiKey: 'YOUR_SYSTEME_API_KEY', // Replace with your API key
        iframeMode: true,
        responsiveHeight: true,
        parentOrigin: '*',
        courseUrls: {
            standard: 'https://customsneakerschool.systeme.io/course',
            vip: 'https://customsneakerschool.systeme.io/vip-course',
            trial: 'https://customsneakerschool.systeme.io/trial'
        },
        emailTemplates: {
            welcome: 'welcome-email-template',
            trialReminder: 'trial-reminder-template',
            subscriptionUpgrade: 'subscription-upgrade-template',
            designForm: 'design-form-template',
            invoice: 'invoice-template'
        }
    },

    // Subscription Configuration
    subscriptions: {
        trialDays: 7,
        monthlyPrice: 47.00,
        vipPrice: 97.00,
        billingDay: 17, // Day of month for billing
        autoRenew: true,
        cancelPolicy: 'immediate', // or 'end_of_period'
        upgradePolicy: 'immediate'
    },

    // Design Form Configuration
    designForm: {
        price: 19.99,
        emailNotification: true,
        autoResponse: true,
        maxFileSize: 10 * 1024 * 1024, // 10MB
        allowedFileTypes: ['jpg', 'jpeg', 'png', 'pdf'],
        budgetRanges: {
            adult: [
                { min: 299.99, max: 414.99, label: 'Basic ($299.99 - $414.99)' },
                { min: 415.00, max: 514.99, label: 'Standard ($415.00 - $514.99)' },
                { min: 515.00, max: 600.00, label: 'Premium ($515.00 - $600.00)' }
            ],
            child: [
                { min: 149.99, max: 189.00, label: 'Basic ($149.99 - $189.00)' },
                { min: 190.00, max: 249.99, label: 'Standard ($190.00 - $249.99)' },
                { min: 250.00, max: 299.99, label: 'Premium ($250.00 - $299.99)' }
            ]
        }
    },

    // Invoice Configuration
    invoice: {
        autoNumbering: true,
        prefix: 'INV',
        dueDays: 30,
        lateFee: 0.05, // 5% late fee
        currency: 'USD',
        taxRate: 0.08,
        logo: 'logo.png',
        companyInfo: {
            name: 'Custom Sneaker School',
            address: 'Your Business Address',
            phone: 'Your Phone Number',
            email: 'customsneakerschool@gmail.com',
            website: 'https://customsneakerschool.systeme.io'
        }
    },

    // Hosting Configuration
    hosting: {
        platform: 'vercel', // or 'netlify', 'github-pages'
        customDomain: false,
        ssl: true,
        cdn: true
    }
};

// Helper functions for configuration
const ConfigHelper = {
    // Get payment configuration
    getPaymentConfig(provider) {
        return CONFIG.payments[provider] || null;
    },

    // Get store configuration
    getStoreConfig() {
        return CONFIG.store;
    },

    // Get UI configuration
    getUIConfig() {
        return CONFIG.ui;
    },

    // Get product configuration
    getProductConfig() {
        return CONFIG.products;
    },

    // Get subscription configuration
    getSubscriptionConfig() {
        return CONFIG.subscriptions;
    },

    // Get design form configuration
    getDesignFormConfig() {
        return CONFIG.designForm;
    },

    // Get invoice configuration
    getInvoiceConfig() {
        return CONFIG.invoice;
    },

    // Check if feature is enabled
    isFeatureEnabled(feature) {
        const featureMap = {
            'search': CONFIG.search.enabled,
            'animations': CONFIG.ui.animations.enabled,
            'stock': CONFIG.products.showStock,
            'category': CONFIG.products.showCategory,
            'description': CONFIG.products.showDescription,
            'imageZoom': CONFIG.products.imageZoom,
            'sizeSelection': CONFIG.products.sizeSelection,
            'genderSelection': CONFIG.products.genderSelection,
            'systeme': CONFIG.systeme.enabled,
            'moonpayOffRamp': CONFIG.payments.moonpay.offRampEnabled,
            'moonpayOnRamp': CONFIG.payments.moonpay.onRampEnabled
        };
        return featureMap[feature] || false;
    },

    // Get theme colors
    getThemeColors() {
        return CONFIG.ui.theme;
    },

    // Format currency
    formatCurrency(amount) {
        const currency = CONFIG.store.currency;
        const symbol = CONFIG.store.currencySymbol;
        return `${symbol}${amount.toFixed(2)}`;
    },

    // Calculate tax
    calculateTax(subtotal) {
        return subtotal * CONFIG.store.taxRate;
    },

    // Calculate shipping
    calculateShipping(subtotal) {
        return subtotal >= CONFIG.store.freeShippingThreshold ? 0 : CONFIG.store.shippingCost;
    },

    // Calculate total
    calculateTotal(subtotal) {
        const tax = this.calculateTax(subtotal);
        const shipping = this.calculateShipping(subtotal);
        return subtotal + tax + shipping;
    },

    // Get sneaker sizes
    getSneakerSizes(gender) {
        const sizes = {
            male: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
            female: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"]
        };
        return sizes[gender] || sizes.male;
    },

    // Get budget ranges
    getBudgetRanges(type) {
        return CONFIG.designForm.budgetRanges[type] || [];
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate phone
    validatePhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/[\s\-\(\)]/g, ''));
    },

    // Get file size in MB
    getFileSizeMB(bytes) {
        return (bytes / (1024 * 1024)).toFixed(2);
    },

    // Check if file type is allowed
    isFileTypeAllowed(filename) {
        const extension = filename.split('.').pop().toLowerCase();
        return CONFIG.designForm.allowedFileTypes.includes(extension);
    },

    // Generate invoice number
    generateInvoiceNumber() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const count = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `${CONFIG.invoice.prefix}-${year}${month}-${count}`;
    }
};

// Export configuration for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, ConfigHelper };
} 