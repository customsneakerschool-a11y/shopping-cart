# 🔧 Troubleshooting Guide

**Complete troubleshooting guide for Custom Sneaker School Shopping Cart**

## 📋 **Quick Diagnosis**

### **Common Issues Checklist:**
- [ ] Payment gateway not working
- [ ] Cart not saving items
- [ ] Forms not submitting
- [ ] Systeme.io integration failing
- [ ] Mobile responsiveness issues
- [ ] Performance problems
- [ ] Security concerns

---

## 💳 **Payment Gateway Issues**

### **Square Payments Problems**

#### **Issue: Square payment buttons not working**
```javascript
// Check Square configuration
console.log('Square App ID:', CONFIG.payments.square.applicationId);
console.log('Square Location ID:', CONFIG.payments.square.locationId);
console.log('Square Environment:', CONFIG.payments.square.environment);
```

**Solutions:**
1. **Verify API Keys**
   ```javascript
   // Ensure these are set correctly
   CONFIG.payments.square.applicationId = 'YOUR_ACTUAL_APP_ID';
   CONFIG.payments.square.locationId = 'YOUR_ACTUAL_LOCATION_ID';
   ```

2. **Check Environment**
   ```javascript
   // Use sandbox for testing, production for live
   CONFIG.payments.square.environment = 'sandbox'; // or 'production'
   ```

3. **Verify SDK Loading**
   ```html
   <!-- Ensure Square SDK is loaded -->
   <script src="https://sandbox.web.squarecdn.com/v1/square.js"></script>
   ```

#### **Issue: Square payment processing fails**
```javascript
// Test Square payment
async function testSquarePayment() {
    try {
        const result = await card.tokenize();
        console.log('Tokenization result:', result);
        return result;
    } catch (error) {
        console.error('Square payment error:', error);
        return null;
    }
}
```

**Solutions:**
1. **Use Test Cards**
   ```javascript
   // Square test cards
   const testCards = {
       visa: '4111111111111111',
       mastercard: '5555555555554444',
       amex: '378282246310005'
   };
   ```

2. **Check Network Requests**
   ```javascript
   // Monitor network requests in browser DevTools
   // Network tab → Filter by "square"
   ```

### **MoonPay Issues**

#### **Issue: MoonPay widget not loading**
```javascript
// Check MoonPay configuration
console.log('MoonPay Public Key:', CONFIG.payments.moonpay.publicKey);
console.log('MoonPay Wallet Address:', CONFIG.payments.moonpay.walletAddress);
console.log('MoonPay Environment:', CONFIG.payments.moonpay.environment);
```

**Solutions:**
1. **Verify Public Key**
   ```javascript
   // Ensure public key is correct
   CONFIG.payments.moonpay.publicKey = 'YOUR_ACTUAL_PUBLIC_KEY';
   ```

2. **Check Wallet Address**
   ```javascript
   // Verify wallet address format
   CONFIG.payments.moonpay.walletAddress = 'YOUR_WALLET_ADDRESS';
   ```

3. **Test MoonPay Widget**
   ```javascript
   // Test MoonPay initialization
   async function testMoonPay() {
       try {
           const moonpayWidget = MoonPay.init({
               publicKey: CONFIG.payments.moonpay.publicKey,
               environment: CONFIG.payments.moonpay.environment
           });
           console.log('MoonPay widget initialized');
           return moonpayWidget;
       } catch (error) {
           console.error('MoonPay initialization error:', error);
           return null;
       }
   }
   ```

#### **Issue: MoonPay off-ramp not working**
```javascript
// Test MoonPay off-ramp
async function testMoonPayOffRamp() {
    try {
        const moonpayOffRampWidget = MoonPay.init({
            publicKey: CONFIG.payments.moonpay.publicKey,
            environment: CONFIG.payments.moonpay.environment,
            type: 'sell', // Off-ramp mode
            defaultCurrencyCode: 'XRP'
        });
        console.log('MoonPay off-ramp initialized');
        return moonpayOffRampWidget;
    } catch (error) {
        console.error('MoonPay off-ramp error:', error);
        return null;
    }
}
```

---

## 🛒 **Shopping Cart Issues**

### **Cart Not Saving Items**

#### **Issue: Items disappear on page refresh**
```javascript
// Check localStorage
function checkLocalStorage() {
    console.log('Cart items:', localStorage.getItem('cart'));
    console.log('localStorage available:', typeof(Storage) !== "undefined");
    console.log('localStorage enabled:', localStorage.getItem('test') !== null);
}
```

**Solutions:**
1. **Enable localStorage**
   ```javascript
   // Test localStorage
   try {
       localStorage.setItem('test', 'test');
       localStorage.removeItem('test');
       console.log('localStorage working');
   } catch (error) {
       console.error('localStorage not available:', error);
   }
   ```

2. **Check Cart Save Function**
   ```javascript
   // Verify cart save function
   function saveCart() {
       try {
           localStorage.setItem('cart', JSON.stringify(cart.items));
           console.log('Cart saved successfully');
       } catch (error) {
           console.error('Cart save error:', error);
       }
   }
   ```

### **Cart Calculation Errors**

#### **Issue: Total calculation incorrect**
```javascript
// Debug cart calculation
function debugCartCalculation() {
    console.log('Cart items:', cart.items);
    console.log('Item totals:', cart.items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity
    })));
    console.log('Cart total:', cart.getTotal());
}
```

**Solutions:**
1. **Fix Price Calculation**
   ```javascript
   // Ensure price is a number
   function getCartTotal() {
       return cart.items.reduce((total, item) => {
           const price = parseFloat(item.price) || 0;
           const quantity = parseInt(item.quantity) || 0;
           return total + (price * quantity);
       }, 0);
   }
   ```

2. **Validate Item Data**
   ```javascript
   // Validate item data
   function validateCartItem(item) {
       if (!item.price || isNaN(item.price)) {
           console.error('Invalid price:', item.price);
           return false;
       }
       if (!item.quantity || isNaN(item.quantity)) {
           console.error('Invalid quantity:', item.quantity);
           return false;
       }
       return true;
   }
   ```

---

## 📝 **Form Submission Issues**

### **Design Consultation Form**

#### **Issue: Form not submitting**
```javascript
// Debug form submission
function debugFormSubmission() {
    const form = document.getElementById('designForm');
    console.log('Form found:', !!form);
    console.log('Form action:', form.action);
    console.log('Form method:', form.method);
    
    // Check form validation
    const formData = collectDesignFormData();
    console.log('Form data:', formData);
    
    const errors = validateDesignForm(formData);
    console.log('Validation errors:', errors);
}
```

**Solutions:**
1. **Fix Form Validation**
   ```javascript
   // Enhanced form validation
   function validateDesignForm(formData) {
       const errors = [];
       
       // Required fields
       const requiredFields = ['name', 'email', 'brandModel', 'size', 'colorScheme', 'budgetRange'];
       requiredFields.forEach(field => {
           if (!formData[field] || formData[field].trim() === '') {
               errors.push(`${field} is required`);
           }
       });
       
       // Email validation
       if (formData.email && !isValidEmail(formData.email)) {
           errors.push('Invalid email format');
       }
       
       // File validation
       if (formData.inspirationImages && formData.inspirationImages.length > 0) {
           formData.inspirationImages.forEach(file => {
               if (file.size > 10 * 1024 * 1024) {
                   errors.push('File size must be less than 10MB');
               }
               if (!isAllowedFileType(file.name)) {
                   errors.push('Invalid file type. Allowed: JPG, PNG, PDF');
               }
           });
       }
       
       return errors;
   }
   ```

2. **Fix File Upload**
   ```javascript
   // Enhanced file upload handling
   function handleFileUpload(input) {
       const files = Array.from(input.files);
       const validFiles = files.filter(file => {
           const isValidType = isAllowedFileType(file.name);
           const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB
           
           if (!isValidType) {
               showNotification('Invalid file type. Allowed: JPG, PNG, PDF', 'error');
           }
           if (!isValidSize) {
               showNotification('File size must be less than 10MB', 'error');
           }
           
           return isValidType && isValidSize;
       });
       
       return validFiles;
   }
   ```

### **Invoice Creator Form**

#### **Issue: Invoice generation fails**
```javascript
// Debug invoice generation
function debugInvoiceGeneration() {
    const invoiceData = collectInvoiceFormData();
    console.log('Invoice data:', invoiceData);
    
    // Check required fields
    const requiredFields = ['clientName', 'clientEmail', 'items'];
    requiredFields.forEach(field => {
        if (!invoiceData[field]) {
            console.error(`Missing required field: ${field}`);
        }
    });
    
    // Check items
    if (invoiceData.items && invoiceData.items.length > 0) {
        invoiceData.items.forEach((item, index) => {
            if (!item.description || !item.unitPrice) {
                console.error(`Invalid item at index ${index}:`, item);
            }
        });
    }
}
```

**Solutions:**
1. **Fix Invoice Calculation**
   ```javascript
   // Enhanced invoice calculation
   function calculateInvoiceTotal(items, tax = 0, shipping = 0) {
       const subtotal = items.reduce((sum, item) => {
           const price = parseFloat(item.unitPrice) || 0;
           const quantity = parseInt(item.quantity) || 0;
           return sum + (price * quantity);
       }, 0);
       
       const taxAmount = (subtotal * parseFloat(tax)) / 100;
       const total = subtotal + taxAmount + parseFloat(shipping);
       
       return {
           subtotal: subtotal,
           tax: taxAmount,
           shipping: parseFloat(shipping),
           total: total
       };
   }
   ```

2. **Fix Payment Link Generation**
   ```javascript
   // Enhanced payment link generation
   async function generatePaymentLink(invoice) {
       try {
           const paymentData = {
               amount: invoice.total,
               currency: 'USD',
               description: `Invoice #${invoice.invoiceNumber}`,
               method: invoice.paymentMethod
           };
           
           if (paymentData.method === 'square') {
               return await generateSquarePaymentLink(paymentData);
           } else if (paymentData.method === 'moonpay') {
               return await generateMoonPayPaymentLink(paymentData);
           } else {
               throw new Error('Invalid payment method');
           }
       } catch (error) {
           console.error('Payment link generation error:', error);
           throw error;
       }
   }
   ```

---

## 🌐 **Systeme.io Integration Issues**

### **Webhook Problems**

#### **Issue: Webhooks not receiving events**
```javascript
// Debug webhook configuration
function debugWebhookConfig() {
    console.log('Webhook URL:', CONFIG.systeme.webhookUrl);
    console.log('Webhook enabled:', CONFIG.systeme.enabled);
    console.log('API Key configured:', !!CONFIG.systeme.apiKey);
}
```

**Solutions:**
1. **Test Webhook Endpoint**
   ```javascript
   // Test webhook endpoint
   async function testWebhookEndpoint() {
       try {
           const response = await fetch(CONFIG.systeme.webhookUrl, {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ test: 'data' })
           });
           
           console.log('Webhook endpoint status:', response.status);
           return response.ok;
       } catch (error) {
           console.error('Webhook endpoint error:', error);
           return false;
       }
   }
   ```

2. **Verify Webhook Handler**
   ```javascript
   // Enhanced webhook handler
   async function handleSystemeWebhook(event, data) {
       console.log('Webhook received:', event, data);
       
       try {
           // Verify webhook signature
           if (!verifyWebhookSignature(data, event.signature, CONFIG.systeme.webhookSecret)) {
               throw new Error('Invalid webhook signature');
           }
           
           // Process webhook based on event type
           switch (event.type) {
               case 'payment.received':
                   await handlePaymentReceived(data);
                   break;
               case 'subscription.created':
                   await handleSubscriptionCreated(data);
                   break;
               case 'subscription.cancelled':
                   await handleSubscriptionCancelled(data);
                   break;
               default:
                   console.log('Unknown webhook event:', event.type);
           }
           
           return { success: true };
       } catch (error) {
           console.error('Webhook processing error:', error);
           return { success: false, error: error.message };
       }
   }
   ```

### **Email Issues**

#### **Issue: Emails not sending**
```javascript
// Debug email configuration
function debugEmailConfig() {
    console.log('Email templates configured:', CONFIG.systeme.emailTemplates);
    console.log('API Key available:', !!CONFIG.systeme.apiKey);
}
```

**Solutions:**
1. **Test Email Sending**
   ```javascript
   // Test email sending
   async function testEmailSending() {
       try {
           const testData = {
               templateId: CONFIG.systeme.emailTemplates.welcome,
               customerId: 'test-customer-id',
               customerEmail: 'test@example.com',
               data: {
                   firstName: 'Test',
                   loginUrl: 'https://example.com/login',
                   password: 'test123'
               }
           };
           
           const result = await sendToSystemeAPI('emails/send', testData);
           console.log('Email test result:', result);
           return result;
       } catch (error) {
           console.error('Email test error:', error);
           return null;
       }
   }
   ```

2. **Verify Email Templates**
   ```javascript
   // Check email template configuration
   function verifyEmailTemplates() {
       const templates = CONFIG.systeme.emailTemplates;
       const requiredTemplates = ['welcome', 'trialReminder', 'designConsultation'];
       
       requiredTemplates.forEach(template => {
           if (!templates[template]) {
               console.error(`Missing email template: ${template}`);
           } else {
               console.log(`Email template configured: ${template}`);
           }
       });
   }
   ```

### **Course Access Issues**

#### **Issue: Course access not granted**
```javascript
// Debug course access
function debugCourseAccess() {
    console.log('Course URLs configured:', CONFIG.systeme.courseUrls);
    console.log('API Key available:', !!CONFIG.systeme.apiKey);
}
```

**Solutions:**
1. **Test Course Access Grant**
   ```javascript
   // Test course access grant
   async function testCourseAccessGrant() {
       try {
           const testData = {
               customerId: 'test-customer-id',
               courseId: 'test-course-id',
               accessType: 'full',
               expiresAt: null
           };
           
           const result = await sendToSystemeAPI('course-access/grant', testData);
           console.log('Course access test result:', result);
           return result;
       } catch (error) {
           console.error('Course access test error:', error);
           return null;
       }
   }
   ```

2. **Verify Course URLs**
   ```javascript
   // Check course URL configuration
   function verifyCourseUrls() {
       const urls = CONFIG.systeme.courseUrls;
       const requiredUrls = ['trial', 'standard', 'vip'];
       
       requiredUrls.forEach(url => {
           if (!urls[url]) {
               console.error(`Missing course URL: ${url}`);
           } else {
               console.log(`Course URL configured: ${url} -> ${urls[url]}`);
           }
       });
   }
   ```

---

## 📱 **Mobile Responsiveness Issues**

### **Layout Problems**

#### **Issue: Elements overlapping on mobile**
```css
/* Fix mobile layout issues */
@media (max-width: 768px) {
    .product-card {
        width: 100%;
        margin: 10px 0;
    }
    
    .cart-sidebar {
        width: 100%;
        right: -100%;
    }
    
    .modal {
        padding: 10px;
    }
    
    .form-group {
        margin-bottom: 15px;
    }
}
```

**Solutions:**
1. **Fix CSS Grid**
   ```css
   /* Responsive grid */
   .products-grid {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
       gap: 20px;
       padding: 20px;
   }
   
   @media (max-width: 768px) {
       .products-grid {
           grid-template-columns: 1fr;
           gap: 15px;
           padding: 15px;
       }
   }
   ```

2. **Fix Modal Responsiveness**
   ```css
   /* Responsive modals */
   .modal-content {
       width: 90%;
       max-width: 600px;
       max-height: 90vh;
       overflow-y: auto;
   }
   
   @media (max-width: 768px) {
       .modal-content {
           width: 95%;
           margin: 10px;
       }
   }
   ```

### **Touch Interaction Issues**

#### **Issue: Buttons not responding to touch**
```css
/* Fix touch interactions */
button, .btn {
    min-height: 44px;
    min-width: 44px;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}

input, select, textarea {
    font-size: 16px; /* Prevents zoom on iOS */
    touch-action: manipulation;
}
```

**Solutions:**
1. **Add Touch Event Handlers**
   ```javascript
   // Enhanced touch event handling
   function addTouchHandlers() {
       const buttons = document.querySelectorAll('button, .btn');
       
       buttons.forEach(button => {
           button.addEventListener('touchstart', function(e) {
               this.style.transform = 'scale(0.95)';
           });
           
           button.addEventListener('touchend', function(e) {
               this.style.transform = 'scale(1)';
           });
       });
   }
   ```

2. **Fix Form Inputs**
   ```javascript
   // Fix form input issues on mobile
   function fixMobileInputs() {
       const inputs = document.querySelectorAll('input, select, textarea');
       
       inputs.forEach(input => {
           // Prevent zoom on focus (iOS)
           input.addEventListener('focus', function() {
               this.style.fontSize = '16px';
           });
           
           // Add touch-friendly styling
           input.style.minHeight = '44px';
           input.style.padding = '12px';
       });
   }
   ```

---

## ⚡ **Performance Issues**

### **Slow Loading**

#### **Issue: Page loads slowly**
```javascript
// Performance monitoring
function monitorPerformance() {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log('Page load time:', loadTime + 'ms');
    
    if (loadTime > 3000) {
        console.warn('Page load time is slow:', loadTime + 'ms');
    }
}
```

**Solutions:**
1. **Optimize Images**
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

2. **Minimize JavaScript**
   ```javascript
   // Debounce expensive operations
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

### **Memory Leaks**

#### **Issue: Memory usage increases over time**
```javascript
// Memory leak detection
function checkMemoryUsage() {
    if (performance.memory) {
        console.log('Memory usage:', {
            used: performance.memory.usedJSHeapSize,
            total: performance.memory.totalJSHeapSize,
            limit: performance.memory.jsHeapSizeLimit
        });
    }
}
```

**Solutions:**
1. **Clean Up Event Listeners**
   ```javascript
   // Proper event listener cleanup
   function addEventListeners() {
       const elements = document.querySelectorAll('.add-to-cart-btn');
       
       elements.forEach(element => {
           const handler = (e) => addToCart(e.target.dataset.productId);
           element.addEventListener('click', handler);
           
           // Store handler for cleanup
           element._handler = handler;
       });
   }
   
   function removeEventListeners() {
       const elements = document.querySelectorAll('.add-to-cart-btn');
       
       elements.forEach(element => {
           if (element._handler) {
               element.removeEventListener('click', element._handler);
               delete element._handler;
           }
       });
   }
   ```

2. **Clear Intervals and Timeouts**
   ```javascript
   // Track and clear intervals/timeouts
   const intervals = [];
   const timeouts = [];
   
   function setTrackedInterval(func, delay) {
       const interval = setInterval(func, delay);
       intervals.push(interval);
       return interval;
   }
   
   function setTrackedTimeout(func, delay) {
       const timeout = setTimeout(func, delay);
       timeouts.push(timeout);
       return timeout;
   }
   
   function clearAllTimers() {
       intervals.forEach(clearInterval);
       timeouts.forEach(clearTimeout);
       intervals.length = 0;
       timeouts.length = 0;
   }
   ```

---

## 🔒 **Security Issues**

### **API Key Exposure**

#### **Issue: API keys visible in client-side code**
```javascript
// Check for exposed API keys
function checkAPIKeySecurity() {
    const config = JSON.stringify(CONFIG);
    const sensitiveKeys = ['applicationId', 'publicKey', 'apiKey', 'secret'];
    
    sensitiveKeys.forEach(key => {
        if (config.includes(key) && config.includes('YOUR_')) {
            console.warn(`API key not configured: ${key}`);
        }
    });
}
```

**Solutions:**
1. **Use Environment Variables**
   ```javascript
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
       },
       systeme: {
           apiKey: process.env.SYSTEME_API_KEY,
           webhookUrl: process.env.SYSTEME_WEBHOOK_URL
       }
   };
   ```

2. **Server-Side API Calls**
   ```javascript
   // Move sensitive operations to server
   async function processPaymentServerSide(paymentData) {
       const response = await fetch('/api/payments/process', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(paymentData)
       });
       
       return await response.json();
   }
   ```

### **Input Validation**

#### **Issue: Form inputs not validated**
```javascript
// Enhanced input validation
function validateInput(input, type) {
    const value = input.value.trim();
    
    switch (type) {
        case 'email':
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        case 'phone':
            return /^[\+]?[1-9][\d]{0,15}$/.test(value.replace(/\s/g, ''));
        case 'number':
            return !isNaN(value) && value > 0;
        case 'required':
            return value.length > 0;
        default:
            return true;
    }
}
```

**Solutions:**
1. **Sanitize Inputs**
   ```javascript
   // Sanitize user inputs
   function sanitizeInput(input) {
       return input
           .replace(/[<>]/g, '') // Remove HTML tags
           .trim()
           .substring(0, 1000); // Limit length
   }
   ```

2. **Add CSRF Protection**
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

## 🛠️ **Debug Tools**

### **Debug Console**
```javascript
// Comprehensive debug function
function debugAll() {
    console.group('🔧 Debug Information');
    
    // Check configuration
    console.log('Configuration:', CONFIG);
    
    // Check cart state
    console.log('Cart items:', cart.items);
    console.log('Cart total:', cart.getTotal());
    
    // Check payment gateways
    console.log('Square configured:', !!CONFIG.payments.square.applicationId);
    console.log('MoonPay configured:', !!CONFIG.payments.moonpay.publicKey);
    
    // Check Systeme.io
    console.log('Systeme.io enabled:', CONFIG.systeme.enabled);
    console.log('Webhook URL:', CONFIG.systeme.webhookUrl);
    
    // Check localStorage
    console.log('localStorage available:', typeof(Storage) !== "undefined");
    
    // Check performance
    if (performance.memory) {
        console.log('Memory usage:', performance.memory.usedJSHeapSize);
    }
    
    console.groupEnd();
}
```

### **Error Tracking**
```javascript
// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    
    // Send to monitoring service
    if (CONFIG.monitoring && CONFIG.monitoring.enabled) {
        logError('GLOBAL_ERROR', e.error);
    }
});

// Unhandled promise rejection
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    
    // Send to monitoring service
    if (CONFIG.monitoring && CONFIG.monitoring.enabled) {
        logError('PROMISE_REJECTION', e.reason);
    }
});
```

---

## 📞 **Getting Help**

### **Support Resources**
1. **Check Documentation** - Review setup guides and API references
2. **Test Locally** - Use local development server to isolate issues
3. **Check Console** - Browser developer tools for error messages
4. **Verify Configuration** - Ensure all API keys and settings are correct
5. **Contact Support** - Reach out for technical assistance

### **Contact Information**
- **Technical Support**: customsneakerschool@gmail.com
- **Square Support**: [developer.squareup.com/support](https://developer.squareup.com/support)
- **MoonPay Support**: [support.moonpay.com](https://support.moonpay.com)
- **Systeme.io Support**: [help.systeme.io](https://help.systeme.io)

---

**Status: ✅ Troubleshooting Guide Complete**

This comprehensive troubleshooting guide covers all common issues and provides step-by-step solutions for resolving problems with your Custom Sneaker School shopping cart system. 