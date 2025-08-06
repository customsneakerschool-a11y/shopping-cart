# 🔧 Complete Setup Guide

**Step-by-step setup instructions for Custom Sneaker School Shopping Cart**

## 📋 **Setup Overview**

This guide will walk you through setting up:
1. **Payment Gateway Accounts** (Square & MoonPay)
2. **Systeme.io Integration**
3. **Local Development Environment**
4. **Configuration Files**
5. **Testing & Validation**

---

## 🏦 **Step 1: Payment Gateway Setup**

### **Square Payments Setup**

#### **1.1 Create Square Developer Account**
1. **Go to [developer.squareup.com](https://developer.squareup.com)**
2. **Click "Sign Up"**
3. **Complete registration process**
4. **Verify your email address**

#### **1.2 Create Application**
1. **Login to Square Developer Dashboard**
2. **Click "Create Application"**
3. **Enter Application Name**: `Custom Sneaker School`
4. **Select Capabilities**:
   - ✅ Web Payments
   - ✅ Card Payments
   - ✅ Digital Wallets
5. **Click "Create Application"**

#### **1.3 Get API Credentials**
1. **Copy Application ID** from dashboard
2. **Go to "Locations" tab**
3. **Copy Location ID**
4. **Note**: Keep these secure - you'll need them for configuration

#### **1.4 Configure Webhook (Optional)**
```javascript
// Webhook URL for production
https://your-domain.com/api/square-webhook
```

### **MoonPay Setup**

#### **1.5 Create MoonPay Account**
1. **Go to [moonpay.com](https://moonpay.com)**
2. **Click "Sign Up"**
3. **Complete business verification**
4. **Verify your identity (KYC)**

#### **1.6 Configure Wallet Addresses**
1. **Add XRP Wallet Address**
   ```
   Example: rXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```
2. **Add Bitcoin Wallet Address**
   ```
   Example: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
   ```
3. **Verify wallet ownership**

#### **1.7 Get API Keys**
1. **Navigate to API section**
2. **Copy Public Key**
3. **Note your wallet addresses**
4. **Configure allowed domains**

#### **1.8 Test MoonPay Integration**
```javascript
// Test with sandbox environment first
environment: 'sandbox'
```

---

## 🌐 **Step 2: Systeme.io Integration**

### **2.1 Create Systeme.io Account**
1. **Go to [systeme.io](https://systeme.io)**
2. **Sign up for account**
3. **Complete account setup**
4. **Verify email address**

### **2.2 Set Up Courses**
1. **Create Course Structure**:
   ```
   📚 Custom Sneaker School
   ├── 🎯 Trial Course (7-day access)
   ├── 📖 Standard Course ($47/month)
   └── 👑 VIP Course ($97/month)
   ```

2. **Configure Course URLs**:
   ```javascript
   courseUrls: {
       trial: 'https://customsneakerschool.systeme.io/trial',
       standard: 'https://customsneakerschool.systeme.io/course',
       vip: 'https://customsneakerschool.systeme.io/vip'
   }
   ```

### **2.3 Create Email Templates**
1. **Welcome Email Template**:
   ```html
   Subject: Welcome to Custom Sneaker School!
   
   Hi {{firstName}},
   
   Welcome to Custom Sneaker School! Your course access is now active.
   
   Login: {{loginUrl}}
   Password: {{password}}
   
   Best regards,
   Custom Sneaker School Team
   ```

2. **Trial Reminder Email**:
   ```html
   Subject: Your trial ends tomorrow!
   
   Hi {{firstName}},
   
   Your 7-day trial ends in 24 hours. You'll be automatically enrolled in our $47/month course.
   
   To cancel: {{cancelUrl}}
   To upgrade: {{upgradeUrl}}
   
   Best regards,
   Custom Sneaker School Team
   ```

### **2.4 Configure Webhooks**
1. **Go to Systeme.io Settings**
2. **Navigate to Integrations**
3. **Add Webhook URL**:
   ```
   https://your-domain.com/api/systeme-webhook
   ```
4. **Select Events**:
   - ✅ Payment received
   - ✅ Subscription created
   - ✅ Subscription cancelled
   - ✅ Course access granted

### **2.5 Get API Key**
1. **Go to API section**
2. **Generate new API key**
3. **Copy and secure the key**
4. **Configure permissions**

---

## 💻 **Step 3: Local Development Setup**

### **3.1 Prerequisites**
```bash
# Required software
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code, Sublime Text, etc.)
- Python 3.x (for local server)
- Git (optional, for version control)
```

### **3.2 Download Project**
```bash
# Option 1: Download ZIP
# Extract to your preferred directory

# Option 2: Git clone
git clone https://github.com/customsneakerschool/shopping-cart.git
cd custom-sneaker-school-shopping-cart
```

### **3.3 Start Local Server**
```bash
# Navigate to project directory
cd custom-sneaker-school-shopping-cart

# Start Python server
python -m http.server 8000

# Or use Node.js (if installed)
npx http-server -p 8000

# Open in browser
http://localhost:8000
```

### **3.4 Verify File Structure**
```
custom-sneaker-school-shopping-cart/
├── index.html              ✅ Main application
├── config.js               ✅ Configuration
├── package.json            ✅ Project metadata
├── README.md               ✅ Documentation
├── css/
│   └── styles.css          ✅ Styling
├── js/
│   ├── products.js         ✅ Product catalog
│   ├── cart.js            ✅ Shopping cart
│   ├── payments.js        ✅ Payment processing
│   └── app.js             ✅ Main logic
└── docs/                   ✅ Documentation
```

---

## ⚙️ **Step 4: Configuration Setup**

### **4.1 Update config.js**
```javascript
// Replace with your actual API keys
const CONFIG = {
    payments: {
        square: {
            applicationId: 'YOUR_SQUARE_APP_ID',
            locationId: 'YOUR_SQUARE_LOCATION_ID',
            environment: 'sandbox' // Change to 'production' for live
        },
        moonpay: {
            publicKey: 'YOUR_MOONPAY_PUBLIC_KEY',
            walletAddress: 'YOUR_WALLET_ADDRESS',
            environment: 'sandbox' // Change to 'production' for live
        }
    },
    systeme: {
        webhookUrl: 'YOUR_SYSTEME_WEBHOOK_URL',
        apiKey: 'YOUR_SYSTEME_API_KEY',
        enabled: true
    }
};
```

### **4.2 Environment Variables (For Production)**
```bash
# Square Configuration
SQUARE_APP_ID=your_square_application_id
SQUARE_LOCATION_ID=your_square_location_id
SQUARE_ENVIRONMENT=sandbox

# MoonPay Configuration
MOONPAY_PUBLIC_KEY=your_moonpay_public_key
MOONPAY_WALLET_ADDRESS=your_wallet_address
MOONPAY_ENVIRONMENT=sandbox

# Systeme.io Configuration
SYSTEME_WEBHOOK_URL=your_systeme_webhook_url
SYSTEME_API_KEY=your_systeme_api_key
SYSTEME_ENABLED=true
```

### **4.3 Customize Store Settings**
```javascript
// Update store information
store: {
    name: 'Custom Sneaker School',
    email: 'customsneakerschool@gmail.com',
    phone: '+1-555-123-4567',
    address: '123 Sneaker Street, Design City, DC 12345',
    currency: 'USD',
    country: 'US'
}
```

---

## 🧪 **Step 5: Testing & Validation**

### **5.1 Local Testing Checklist**

#### **Product Display Testing:**
- [ ] All 19 sneaker products display
- [ ] Size selection works (Male/Female)
- [ ] Gender dropdown functions
- [ ] Image zoom works
- [ ] Product descriptions show correctly

#### **Cart Functionality Testing:**
- [ ] Add items to cart
- [ ] Remove items from cart
- [ ] Update quantities
- [ ] Calculate totals correctly
- [ ] Cart persists on page refresh

#### **Payment Gateway Testing:**
```bash
# Square Test Card
Card: 4111 1111 1111 1111
Expiry: Any future date
CVV: Any 3 digits

# MoonPay Test
- Use sandbox environment
- Test with small amounts
- Verify crypto receipt
```

#### **Form Testing:**
- [ ] Design consultation form
- [ ] File upload functionality
- [ ] Form validation
- [ ] Email submission
- [ ] Payment integration

### **5.2 Integration Testing**

#### **Systeme.io Testing:**
```bash
# Test webhook delivery
curl -X POST https://your-domain.com/api/systeme-webhook \
  -H "Content-Type: application/json" \
  -d '{"event": "test", "data": "test"}'

# Verify course access
- Complete test purchase
- Check course enrollment
- Verify email delivery
```

#### **Payment Testing:**
```bash
# Test Square payments
- Use test card
- Verify payment success
- Check receipt generation

# Test MoonPay
- Test on-ramp (fiat to crypto)
- Test off-ramp (crypto to fiat)
- Verify wallet integration
```

### **5.3 Browser Compatibility Testing**
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers

### **5.4 Mobile Responsiveness Testing**
- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] Tablet browsers
- [ ] Touch interactions
- [ ] Form inputs

---

## 🚀 **Step 6: Production Preparation**

### **6.1 Security Checklist**
- [ ] HTTPS enabled
- [ ] API keys secured
- [ ] Form validation implemented
- [ ] XSS protection enabled
- [ ] CSRF protection active

### **6.2 Performance Optimization**
- [ ] Images optimized
- [ ] CSS minified
- [ ] JavaScript minified
- [ ] Caching configured
- [ ] CDN setup (optional)

### **6.3 Analytics Setup**
```javascript
// Google Analytics
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### **6.4 Error Monitoring**
```javascript
// Add error tracking
window.addEventListener('error', function(e) {
    console.error('Application Error:', e.error);
    // Send to monitoring service
});
```

---

## 🔧 **Step 7: Troubleshooting**

### **Common Setup Issues**

#### **Payment Gateway Issues:**
```bash
# Check API keys
console.log('Square App ID:', CONFIG.payments.square.applicationId);
console.log('MoonPay Key:', CONFIG.payments.moonpay.publicKey);

# Verify environment settings
console.log('Environment:', CONFIG.payments.square.environment);
```

#### **Systeme.io Issues:**
```bash
# Test webhook endpoint
curl -X POST https://your-webhook-url \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'

# Check API key permissions
- Verify API key is active
- Check domain restrictions
- Test with simple API call
```

#### **Local Development Issues:**
```bash
# Check server is running
curl http://localhost:8000

# Check browser console
- Open Developer Tools (F12)
- Check Console tab for errors
- Check Network tab for failed requests
```

### **Debug Commands**
```bash
# Test configuration
node -e "console.log(require('./config.js'))"

# Check file structure
ls -la

# Verify all files present
find . -name "*.js" -o -name "*.html" -o -name "*.css"
```

---

## 📞 **Support Resources**

### **Documentation:**
- 📖 [README.md](README.md) - Main documentation
- 📖 [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) - Deployment instructions
- 📖 [API-REFERENCE.md](docs/API-REFERENCE.md) - API documentation

### **External Resources:**
- [Square Developer Docs](https://developer.squareup.com/docs)
- [MoonPay Developer Docs](https://docs.moonpay.com)
- [Systeme.io Help Center](https://help.systeme.io)

### **Getting Help:**
1. **Check documentation first**
2. **Test locally to isolate issues**
3. **Check browser console for errors**
4. **Verify API key configurations**
5. **Contact support if needed**

---

## 🎯 **Next Steps**

After completing setup:

1. **Test Everything Locally** - Verify all features work
2. **Deploy to Staging** - Test on live server
3. **Configure Production** - Update API keys
4. **Go Live** - Launch your shopping cart
5. **Monitor & Optimize** - Track performance

---

**Status: ✅ Setup Complete**

Your Custom Sneaker School shopping cart is now configured and ready for testing and deployment! 