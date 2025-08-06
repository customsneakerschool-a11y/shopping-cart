# 🎨 Custom Sneaker School Shopping Cart

**Complete E-commerce Solution with Square, MoonPay & Systeme.io Integration**

## 🚀 **Quick Start**

### **Deploy to Vercel (Recommended)**
1. **Fork/Download** this repository
2. **Upload to Vercel** - [vercel.com](https://vercel.com)
3. **Configure API Keys** in `config.js`
4. **Test & Go Live!**

### **Local Development**
```bash
# Clone repository
git clone https://github.com/customsneakerschool/shopping-cart.git

# Navigate to project
cd custom-sneaker-school-shopping-cart

# Start local server
python -m http.server 8000

# Open in browser
http://localhost:8000
```

## 📋 **Features Overview**

### ✅ **Complete Shopping Cart System**
- **19 Custom Sneaker Concepts** with size/gender selection
- **Subscription Management** ($7 trial → $47/month)
- **Digital Design Consultation** ($19.99)
- **Invoice Creator** with payment links
- **Course Access Integration** with Systeme.io

### ✅ **Payment Gateway Integration**
- **Square Payments** - Credit/Debit cards
- **MoonPay On-Ramp** - Fiat to Crypto
- **MoonPay Off-Ramp** - Crypto to Fiat
- **Independent Operation** - Use any combination

### ✅ **Systeme.io Integration**
- **Automated Email Notifications**
- **Course Access Management**
- **Subscription Tracking**
- **Webhook Integration**

## 🔧 **Configuration Setup**

### **1. Payment Gateway Configuration**

#### **Square Setup:**
```javascript
// In config.js
payments: {
    square: {
        applicationId: 'YOUR_SQUARE_APP_ID',
        locationId: 'YOUR_SQUARE_LOCATION_ID',
        environment: 'sandbox' // Change to 'production' for live
    }
}
```

#### **MoonPay Setup:**
```javascript
// In config.js
payments: {
    moonpay: {
        publicKey: 'YOUR_MOONPAY_PUBLIC_KEY',
        walletAddress: 'YOUR_WALLET_ADDRESS',
        environment: 'sandbox' // Change to 'production' for live
    }
}
```

### **2. Systeme.io Configuration**
```javascript
// In config.js
systeme: {
    webhookUrl: 'YOUR_SYSTEME_WEBHOOK_URL',
    apiKey: 'YOUR_SYSTEME_API_KEY',
    enabled: true
}
```

## 📁 **Project Structure**

```
custom-sneaker-school-shopping-cart/
├── index.html                    # Main application
├── config.js                     # Configuration settings
├── package.json                  # Project metadata
├── README.md                     # This file
├── DEPLOYMENT-GUIDE.md          # Detailed deployment guide
├── SETUP.md                     # Complete setup instructions
├── css/
│   └── styles.css               # Enhanced styling
├── js/
│   ├── products.js              # Product catalog (19 sneakers)
│   ├── cart.js                  # Shopping cart logic
│   ├── payments.js              # Payment processing
│   └── app.js                   # Main application logic
├── docs/
│   ├── API-REFERENCE.md         # API documentation
│   ├── SYSTEME-INTEGRATION.md   # Systeme.io setup guide
│   └── TROUBLESHOOTING.md       # Common issues & solutions
└── assets/
    ├── images/                  # Product images
    └── icons/                   # UI icons
```

## 🎯 **Product Catalog**

### **19 Custom Sneaker Concepts:**
1. **Spray Paint** - $329.00
2. **Purple Haze** - $309.00
3. **Lime Rush** - $309.00
4. **Cartoony** - $319.00
5. **Retro Love** - $309.00
6. **Toonish** - $319.00
7. **Pink Rainbow** - $309.00
8. **Bloom Harmony** - $409.00
9. **Heritage Craft** - $425.00
10. **Frozen Legacy** - $389.00
11. **Desert Warrior** - $425.00
12. **Astral Scrolls** - $410.00
13. **Celestial Navigator** - $455.00
14. **DNA Genesis** - $415.00
15. **Ocean Depths** - $325.00
16. **Game Overdrive** - $435.00
17. **Redline Rebellion** - $425.00
18. **Urban Oni** - $455.00
19. **Duality Light Shadow** - $405.00

### **Subscription Options:**
- **$7 Trial** → $47/month (7-day trial)
- **Exclusive Access** - $47/month
- **VIP Access** - $97/month

### **Services:**
- **Digital Design Consultation** - $19.99

## 🚀 **Deployment Options**

### **Option 1: Vercel (Recommended)**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import this repository
4. Configure environment variables
5. Deploy automatically

### **Option 2: Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop project folder
3. Configure custom domain
4. Set up environment variables

### **Option 3: GitHub Pages**
1. Push to GitHub repository
2. Enable GitHub Pages
3. Configure custom domain
4. Set up environment variables

## 🔑 **Environment Variables**

### **For Vercel/Netlify:**
```bash
SQUARE_APP_ID=your_square_app_id
SQUARE_LOCATION_ID=your_square_location_id
MOONPAY_PUBLIC_KEY=your_moonpay_public_key
MOONPAY_WALLET_ADDRESS=your_wallet_address
SYSTEME_WEBHOOK_URL=your_systeme_webhook_url
SYSTEME_API_KEY=your_systeme_api_key
```

## 🧪 **Testing Checklist**

### **Pre-Deployment Testing:**
- [ ] All 19 sneaker products display correctly
- [ ] Size/gender selection works
- [ ] Cart functionality (add/remove/update)
- [ ] Payment gateway integration
- [ ] Form submissions
- [ ] Email notifications
- [ ] Systeme.io integration
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility

### **Post-Deployment Testing:**
- [ ] Live payment processing
- [ ] Webhook delivery
- [ ] Email delivery
- [ ] Course access grants
- [ ] Subscription management
- [ ] Invoice generation

## 🛠️ **Customization**

### **UI Customization:**
```css
/* In css/styles.css */
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #ff4757;
}
```

### **Product Management:**
```javascript
// In js/products.js
const products = [
    {
        id: 1,
        name: "Your Custom Sneaker",
        price: 299.99,
        // ... other properties
    }
];
```

### **Payment Configuration:**
```javascript
// In config.js
payments: {
    square: {
        // Your Square settings
    },
    moonpay: {
        // Your MoonPay settings
    }
}
```

## 📞 **Support & Documentation**

### **Documentation Files:**
- 📖 [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) - Complete deployment instructions
- 📖 [SETUP.md](SETUP.md) - Detailed setup guide
- 📖 [docs/API-REFERENCE.md](docs/API-REFERENCE.md) - API documentation
- 📖 [docs/SYSTEME-INTEGRATION.md](docs/SYSTEME-INTEGRATION.md) - Systeme.io setup
- 📖 [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) - Common issues

### **Getting Help:**
1. **Check Documentation** - Review setup guides
2. **Test Locally** - Use local development server
3. **Verify Configuration** - Check API keys and settings
4. **Check Console** - Browser developer tools for errors

## 🔒 **Security Features**

- ✅ HTTPS enforcement
- ✅ Payment gateway security
- ✅ Form validation
- ✅ File upload restrictions
- ✅ API key protection
- ✅ Data encryption

## 📊 **Analytics & Monitoring**

- ✅ Payment success rates
- ✅ Cart abandonment tracking
- ✅ Form completion rates
- ✅ Email delivery rates
- ✅ Course access metrics

## 🎯 **Next Steps**

1. **Configure API Keys** - Update `config.js` with your credentials
2. **Test Locally** - Run `python -m http.server 8000`
3. **Deploy to Vercel** - Upload and configure environment variables
4. **Test All Features** - Verify payments, forms, and integrations
5. **Go Live** - Launch your enhanced shopping cart system

---

**Status: ✅ Complete and Ready for Deployment**

This shopping cart system provides a professional, secure, and user-friendly e-commerce experience with full payment gateway flexibility and Systeme.io integration.

**Need help?** Check the documentation files or contact support. 