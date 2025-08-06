# Complete Systeme.io Integration Tutorial
## Shopping Cart with Square & MoonPay Payments

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Step 1: Download & Extract Files](#step-1-download--extract-files)
3. [Step 2: Configure Payment Gateways](#step-2-configure-payment-gateways)
4. [Step 3: Upload to Web Server](#step-3-upload-to-web-server)
5. [Step 4: Systeme.io Integration](#step-4-systemeio-integration)
6. [Step 5: Testing & Troubleshooting](#step-5-testing--troubleshooting)
7. [Step 6: Customization](#step-6-customization)
8. [Step 7: Going Live](#step-7-going-live)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [FAQ](#faq)

---

## 🎯 Prerequisites

Before starting, ensure you have:

- ✅ A Systeme.io account
- ✅ A web hosting service (like Netlify, Vercel, or traditional hosting)
- ✅ Square Developer account (for card payments)
- ✅ MoonPay account (for crypto payments)
- ✅ Basic knowledge of HTML/CSS/JavaScript
- ✅ File upload access to your web server

---

## 📦 Step 1: Download & Extract Files

### 1.1 File Structure
Your shopping cart package contains:
```
systeme-shopping-cart/
├── index.html              # Main HTML file
├── config.js              # Configuration file
├── css/
│   └── styles.css         # Main stylesheet
├── js/
│   ├── products.js        # Product data
│   ├── cart.js           # Cart functionality
│   ├── payments.js       # Payment processing
│   └── app.js            # Main application
├── images/                # Product images (if using)
├── server.js              # Local development server
├── package.json           # Node.js dependencies
├── README.md             # Documentation
├── SETUP.md              # Quick setup guide
└── SYSTEME.IO-INTEGRATION-TUTORIAL.md # This file
```

### 1.2 Verify Files
Ensure all files are present and not corrupted:
- `index.html` should be ~5.5KB
- `css/styles.css` should be ~10KB
- `js/` folder should contain 4 JavaScript files
- `config.js` should be ~4.4KB

---

## 🔧 Step 2: Configure Payment Gateways

### 2.1 Square Setup

#### A. Create Square Developer Account
1. Go to [developer.squareup.com](https://developer.squareup.com)
2. Click "Sign Up" and create an account
3. Verify your email address

#### B. Create Application
1. Log into Square Developer Dashboard
2. Click "New Application"
3. Name your app (e.g., "My Shopping Cart")
4. Select "Web Payments" as the application type
5. Click "Create Application"

#### C. Get Credentials
1. In your application dashboard, note your **Application ID**
2. Go to "Locations" tab
3. Create a new location or use existing one
4. Note your **Location ID**

#### D. Configure Sandbox (Testing)
1. In your app dashboard, go to "Credentials"
2. Copy your **Sandbox Application ID**
3. Copy your **Sandbox Location ID**

### 2.2 MoonPay Setup

#### A. Create MoonPay Account
1. Go to [moonpay.com](https://moonpay.com)
2. Click "Sign Up" and create an account
3. Complete KYC verification

#### B. Get API Keys
1. Log into MoonPay Dashboard
2. Go to "API Keys" section
3. Create a new API key
4. Copy your **Public Key**

#### C. Configure Wallet
1. Add your cryptocurrency wallet address
2. Note your wallet address for configuration

### 2.3 Update Configuration

#### A. Edit config.js
Open `config.js` and update these sections:

```javascript
// Square Configuration
square: {
    applicationId: 'YOUR_SQUARE_APPLICATION_ID', // Replace with your actual App ID
    locationId: 'YOUR_SQUARE_LOCATION_ID',       // Replace with your actual Location ID
    environment: 'sandbox',                       // Change to 'production' for live
    currencyCode: 'USD',
    countryCode: 'US'
},

// MoonPay Configuration
moonpay: {
    publicKey: 'YOUR_MOONPAY_PUBLIC_KEY',        // Replace with your actual public key
    environment: 'sandbox',                       // Change to 'production' for live
    walletAddress: 'YOUR_WALLET_ADDRESS',        // Replace with your wallet address
    defaultCurrencyCode: 'ETH',
    supportedCurrencies: ['ETH', 'BTC', 'USDC', 'USDT']
}
```

#### B. Test Configuration
1. Open `index.html` in your browser
2. Add items to cart
3. Try the checkout process
4. Check browser console for errors

---

## 🌐 Step 3: Upload to Web Server

### 3.1 Choose Hosting Service

#### Option A: Netlify (Recommended - Free)
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Drag and drop your `systeme-shopping-cart` folder
4. Wait for deployment
5. Note your site URL (e.g., `https://your-site.netlify.app`)

#### Option B: Vercel (Free)
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your project
4. Deploy automatically
5. Note your site URL

#### Option C: Traditional Hosting
1. Upload files via FTP/SFTP
2. Ensure all files are in the correct directory
3. Test the site URL

### 3.2 Verify Upload
1. Visit your hosted URL
2. Check that all features work:
   - Product display
   - Cart functionality
   - Payment buttons
3. Test on mobile devices

---

## 🎨 Step 4: Systeme.io Integration

### 4.1 Method 1: Iframe Embed (Recommended)

#### A. Create New Page in Systeme.io
1. Log into your Systeme.io account
2. Go to "Pages" → "Add Page"
3. Choose "Blank Page" or "Sales Page"
4. Name your page (e.g., "Shop")

#### B. Add HTML Element
1. In the page editor, click "Add Element"
2. Search for "HTML" element
3. Drag and drop HTML element to your page
4. Click on the HTML element to edit

#### C. Embed Shopping Cart
In the HTML element, paste this code:

```html
<iframe 
    src="https://your-site-url.com/" 
    width="100%" 
    height="800px" 
    frameborder="0" 
    scrolling="no"
    style="border: none; max-width: 100%;">
</iframe>
```

**Replace `https://your-site-url.com/` with your actual hosted URL**

#### D. Configure Iframe Settings
1. Set width to 100%
2. Set height to 800px (adjust as needed)
3. Enable "Responsive" option
4. Save the element

### 4.2 Method 2: Direct HTML Integration

#### A. Prepare Files
1. Upload CSS and JS files to your server
2. Note the URLs of your uploaded files
3. Update file paths in HTML

#### B. Copy HTML Content
1. Open `index.html` in a text editor
2. Copy the entire content
3. In Systeme.io, add HTML element
4. Paste the HTML content

#### C. Update File Paths
Replace local paths with your hosted URLs:
```html
<!-- Change from: -->
<link rel="stylesheet" href="css/styles.css">
<script src="js/products.js"></script>

<!-- To: -->
<link rel="stylesheet" href="https://your-domain.com/css/styles.css">
<script src="https://your-domain.com/js/products.js"></script>
```

### 4.3 Method 3: Custom Domain Integration

#### A. Set Up Custom Domain
1. In Systeme.io, go to "Settings" → "Domains"
2. Add your custom domain
3. Configure DNS settings

#### B. Upload to Custom Domain
1. Upload shopping cart files to your domain
2. Test the integration
3. Configure SSL certificate

---

## 🧪 Step 5: Testing & Troubleshooting

### 5.1 Pre-Launch Checklist

#### ✅ Technical Testing
- [ ] All products display correctly
- [ ] Cart adds/removes items properly
- [ ] Search functionality works
- [ ] Category filters work
- [ ] Payment buttons appear
- [ ] Mobile responsiveness works
- [ ] No JavaScript errors in console

#### ✅ Payment Testing
- [ ] Square payment button responds
- [ ] MoonPay payment button responds
- [ ] Test with sandbox credentials
- [ ] Verify payment callbacks

#### ✅ Systeme.io Testing
- [ ] Page loads without errors
- [ ] Iframe displays correctly
- [ ] Responsive design works
- [ ] Navigation functions properly

### 5.2 Common Issues & Solutions

#### Issue: Payment buttons not working
**Solution:**
1. Check browser console for errors
2. Verify API keys are correct
3. Ensure SDKs are loading
4. Test in incognito mode

#### Issue: Cart not saving
**Solution:**
1. Check localStorage is enabled
2. Clear browser cache
3. Test in different browsers
4. Check for JavaScript errors

#### Issue: Products not showing
**Solution:**
1. Verify file paths are correct
2. Check for JavaScript errors
3. Ensure all files are uploaded
4. Test file accessibility

#### Issue: Iframe not displaying
**Solution:**
1. Check iframe URL is correct
2. Verify site is accessible
3. Check for CORS issues
4. Test with different browsers

---

## 🎨 Step 6: Customization

### 6.1 Branding Customization

#### A. Change Colors
Edit `config.js` theme colors:
```javascript
theme: {
    primaryColor: '#667eea',    // Main brand color
    secondaryColor: '#764ba2',  // Secondary color
    accentColor: '#ff4757',     // Accent color
    successColor: '#27ae60',    // Success messages
    errorColor: '#e74c3c',      // Error messages
    warningColor: '#f39c12'     // Warning messages
}
```

#### B. Change Store Name
Edit `config.js`:
```javascript
store: {
    name: 'Your Store Name',
    description: 'Your store description',
    currency: 'USD',
    currencySymbol: '$'
}
```

### 6.2 Product Customization

#### A. Add New Products
Edit `js/products.js`:
```javascript
{
    id: 21,
    name: "Your New Product",
    category: "electronics",
    price: 99.99,
    description: "Product description",
    image: "📱",  // Use emoji or image URL
    stock: 10
}
```

#### B. Modify Categories
Edit categories in `js/products.js`:
```javascript
const categories = [
    { value: "electronics", label: "Electronics" },
    { value: "clothing", label: "Fashion" },
    { value: "home", label: "Home & Garden" },
    { value: "sports", label: "Sports & Fitness" },
    { value: "books", label: "Books & Media" }
];
```

### 6.3 Layout Customization

#### A. Change Layout
Edit `css/styles.css`:
- Modify grid layouts
- Adjust spacing
- Change typography
- Update animations

#### B. Add Custom CSS
Add custom styles to `css/styles.css`:
```css
/* Your custom styles */
.custom-header {
    background: linear-gradient(135deg, #your-color1, #your-color2);
}

.custom-button {
    background-color: #your-brand-color;
    border-radius: 25px;
}
```

---

## 🚀 Step 7: Going Live

### 7.1 Production Checklist

#### ✅ Technical Setup
- [ ] Switch to production API keys
- [ ] Configure SSL certificate
- [ ] Set up monitoring
- [ ] Test all payment flows
- [ ] Verify webhook endpoints

#### ✅ Business Setup
- [ ] Configure tax rates
- [ ] Set up shipping options
- [ ] Add return policy
- [ ] Configure customer support
- [ ] Set up analytics

#### ✅ Legal Compliance
- [ ] Privacy policy
- [ ] Terms of service
- [ ] Cookie policy
- [ ] GDPR compliance (if applicable)

### 7.2 Performance Optimization

#### A. Image Optimization
1. Compress product images
2. Use WebP format
3. Implement lazy loading
4. Optimize file sizes

#### B. Code Optimization
1. Minify CSS and JavaScript
2. Enable GZIP compression
3. Use CDN for static assets
4. Implement caching

### 7.3 Security Measures

#### A. API Security
1. Use HTTPS everywhere
2. Implement rate limiting
3. Validate all inputs
4. Monitor for suspicious activity

#### B. Payment Security
1. Use production API keys
2. Implement webhook verification
3. Monitor payment failures
4. Set up fraud detection

---

## 🔧 Troubleshooting Guide

### Common Error Messages

#### "Square SDK not loaded"
**Solution:**
1. Check internet connection
2. Verify Square SDK URL
3. Check browser console for errors
4. Try refreshing the page

#### "MoonPay widget failed to load"
**Solution:**
1. Verify MoonPay public key
2. Check network connectivity
3. Ensure wallet address is correct
4. Test in different browser

#### "Cart items not saving"
**Solution:**
1. Enable localStorage in browser
2. Clear browser cache
3. Check for JavaScript errors
4. Test in incognito mode

#### "Payment processing failed"
**Solution:**
1. Verify API credentials
2. Check payment limits
3. Ensure sandbox/production mode
4. Contact payment provider support

### Debug Mode

Enable debug mode by adding this to browser console:
```javascript
localStorage.setItem('debug', 'true');
```

### Performance Issues

#### Slow Loading
1. Optimize images
2. Minify code
3. Use CDN
4. Enable caching

#### Mobile Issues
1. Test on multiple devices
2. Check responsive design
3. Optimize touch interactions
4. Test mobile browsers

---

## ❓ FAQ

### Q: Can I use this without coding knowledge?
**A:** Yes! The iframe method requires no coding. Just upload files and embed the URL.

### Q: Is this compatible with all Systeme.io plans?
**A:** Yes, works with all plans that support HTML elements.

### Q: Can I customize the design completely?
**A:** Yes, you can modify CSS, colors, layout, and add custom styling.

### Q: Do I need both Square and MoonPay?
**A:** No, you can use either or both. Configure only what you need.

### Q: Is this mobile-friendly?
**A:** Yes, fully responsive and optimized for mobile devices.

### Q: Can I add more products?
**A:** Yes, easily add unlimited products by editing `js/products.js`.

### Q: Is this secure for payments?
**A:** Yes, uses industry-standard security practices and secure payment gateways.

### Q: Can I integrate with my existing Systeme.io funnel?
**A:** Yes, you can add this to any page in your funnel.

### Q: What if I need help?
**A:** Check the troubleshooting guide, contact payment providers, or refer to documentation.

---

## 📞 Support Resources

- **Square Support:** [developer.squareup.com/support](https://developer.squareup.com/support)
- **MoonPay Support:** [support.moonpay.com](https://support.moonpay.com)
- **Systeme.io Help:** [help.systeme.io](https://help.systeme.io)
- **Technical Documentation:** See README.md in the package

---

## 🎉 Congratulations!

You've successfully integrated a professional shopping cart with Square and MoonPay payments into your Systeme.io platform! 

**Next Steps:**
1. Test thoroughly in sandbox mode
2. Customize to match your brand
3. Configure production settings
4. Launch your store
5. Monitor performance and sales

**Remember:** Always test payments in sandbox mode before going live!

---

*This tutorial is part of the Systeme.io Shopping Cart package. For updates and support, refer to the documentation included in the package.* 