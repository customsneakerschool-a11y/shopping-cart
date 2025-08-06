# 🚀 Complete Deployment Guide

**Step-by-step instructions for deploying your Custom Sneaker School Shopping Cart**

## 📋 **Pre-Deployment Checklist**

### ✅ **Before You Start:**
- [ ] All API keys obtained (Square, MoonPay, Systeme.io)
- [ ] Systeme.io account set up with courses
- [ ] Payment gateway accounts configured
- [ ] Local testing completed
- [ ] Files organized and ready

## 🎯 **Deployment Options**

### **Option 1: Vercel (Recommended)**

#### **Step 1: Prepare Your Project**
```bash
# Ensure all files are in the project folder
custom-sneaker-school-shopping-cart/
├── index.html
├── config.js
├── package.json
├── README.md
├── css/styles.css
├── js/products.js
├── js/cart.js
├── js/payments.js
└── js/app.js
```

#### **Step 2: Deploy to Vercel**
1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with GitHub account
3. **Click "New Project"**
4. **Import your repository** or upload files
5. **Configure project settings:**
   - Framework Preset: `Other`
   - Build Command: `echo "No build required"`
   - Output Directory: `.`
   - Install Command: `echo "No install required"`

#### **Step 3: Configure Environment Variables**
In Vercel dashboard → Settings → Environment Variables:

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

# Store Configuration
STORE_NAME=Custom Sneaker School
STORE_EMAIL=customsneakerschool@gmail.com
STORE_CURRENCY=USD
```

#### **Step 4: Deploy**
1. **Click "Deploy"**
2. **Wait for deployment** (usually 1-2 minutes)
3. **Get your live URL** (e.g., `https://your-project.vercel.app`)

#### **Step 5: Configure Custom Domain**
1. **Go to Settings → Domains**
2. **Add your custom domain**
3. **Update DNS records** as instructed
4. **Wait for DNS propagation** (up to 48 hours)

### **Option 2: Netlify**

#### **Step 1: Prepare Files**
```bash
# Create a zip file of your project
zip -r custom-sneaker-cart.zip custom-sneaker-school-shopping-cart/
```

#### **Step 2: Deploy to Netlify**
1. **Go to [netlify.com](https://netlify.com)**
2. **Sign up/Login**
3. **Drag & drop** your project folder
4. **Wait for deployment**

#### **Step 3: Configure Environment Variables**
In Netlify dashboard → Site settings → Environment variables:

```bash
# Same environment variables as Vercel
SQUARE_APP_ID=your_square_application_id
SQUARE_LOCATION_ID=your_square_location_id
# ... (all other variables)
```

#### **Step 4: Configure Custom Domain**
1. **Go to Domain management**
2. **Add custom domain**
3. **Update DNS settings**

### **Option 3: GitHub Pages**

#### **Step 1: Push to GitHub**
```bash
# Initialize git repository
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/yourusername/custom-sneaker-cart.git
git push -u origin main
```

#### **Step 2: Enable GitHub Pages**
1. **Go to repository settings**
2. **Scroll to "Pages" section**
3. **Select source branch** (main)
4. **Save settings**

#### **Step 3: Configure Environment**
Since GitHub Pages doesn't support environment variables, you'll need to:
1. **Update config.js** with your actual API keys
2. **Use a different deployment method** for production

## 🔧 **Post-Deployment Configuration**

### **Step 1: Update Configuration**
Update your `config.js` with production settings:

```javascript
// Change from sandbox to production
payments: {
    square: {
        environment: 'production' // Change this
    },
    moonpay: {
        environment: 'production' // Change this
    }
}
```

### **Step 2: Test All Features**

#### **Payment Testing:**
```bash
# Test Square payments
- Use test card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

# Test MoonPay
- Use test wallet addresses
- Test both on-ramp and off-ramp
```

#### **Form Testing:**
```bash
# Test design consultation form
- Fill out complete form
- Upload test images
- Submit with payment
- Verify email delivery

# Test invoice creator
- Create test invoice
- Generate payment link
- Send to test email
- Verify payment processing
```

#### **Systeme.io Testing:**
```bash
# Test webhook delivery
- Complete test purchase
- Check webhook logs
- Verify course access
- Test email notifications
```

### **Step 3: Monitor Performance**

#### **Check These Metrics:**
- ✅ Page load times
- ✅ Payment success rates
- ✅ Form completion rates
- ✅ Email delivery rates
- ✅ Webhook delivery status

#### **Set Up Monitoring:**
```javascript
// Add to your config.js
monitoring: {
    enabled: true,
    trackPayments: true,
    trackForms: true,
    trackErrors: true
}
```

## 🛠️ **Troubleshooting**

### **Common Deployment Issues:**

#### **1. Environment Variables Not Working**
```bash
# Check in Vercel/Netlify dashboard
# Ensure variables are set correctly
# Restart deployment if needed
```

#### **2. Payment Gateway Issues**
```javascript
// Verify API keys are correct
// Check environment settings
// Test with sandbox first
```

#### **3. Systeme.io Integration Problems**
```javascript
// Verify webhook URL is correct
// Check API key permissions
// Test webhook delivery
```

#### **4. File Upload Issues**
```javascript
// Check file size limits
// Verify allowed file types
// Test with smaller files first
```

### **Debug Commands:**
```bash
# Check deployment status
curl -I https://your-domain.com

# Test webhook endpoint
curl -X POST https://your-domain.com/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'

# Check environment variables
echo $SQUARE_APP_ID
echo $MOONPAY_PUBLIC_KEY
```

## 📊 **Performance Optimization**

### **Pre-Deployment Optimization:**
1. **Minify CSS and JavaScript**
2. **Optimize images**
3. **Enable compression**
4. **Set up caching**

### **Post-Deployment Optimization:**
1. **Monitor Core Web Vitals**
2. **Optimize based on metrics**
3. **Set up CDN if needed**
4. **Implement lazy loading**

## 🔒 **Security Checklist**

### **Pre-Launch Security:**
- [ ] HTTPS enabled
- [ ] API keys secured
- [ ] Form validation implemented
- [ ] XSS protection enabled
- [ ] CSRF protection active

### **Ongoing Security:**
- [ ] Regular security updates
- [ ] Monitor for vulnerabilities
- [ ] Backup data regularly
- [ ] Monitor access logs

## 📈 **Analytics Setup**

### **Google Analytics:**
```javascript
// Add to your HTML
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### **Custom Analytics:**
```javascript
// Track important events
function trackEvent(eventName, data) {
    // Send to your analytics service
    console.log('Event:', eventName, data);
}
```

## 🎯 **Go Live Checklist**

### **Final Pre-Launch:**
- [ ] All payment gateways tested
- [ ] Systeme.io integration verified
- [ ] Email notifications working
- [ ] Forms submitting correctly
- [ ] Mobile responsiveness confirmed
- [ ] Cross-browser compatibility tested
- [ ] Performance optimized
- [ ] Security measures in place

### **Launch Steps:**
1. **Change to production mode**
2. **Update all API keys**
3. **Test live payments**
4. **Monitor for 24 hours**
5. **Announce launch**

## 📞 **Support Resources**

### **Documentation:**
- 📖 [README.md](README.md) - Main documentation
- 📖 [SETUP.md](SETUP.md) - Setup instructions
- 📖 [API-REFERENCE.md](docs/API-REFERENCE.md) - API docs

### **External Resources:**
- [Square Developer Docs](https://developer.squareup.com/docs)
- [MoonPay Developer Docs](https://docs.moonpay.com)
- [Systeme.io Help Center](https://help.systeme.io)
- [Vercel Documentation](https://vercel.com/docs)

### **Getting Help:**
1. **Check documentation first**
2. **Test locally to isolate issues**
3. **Check browser console for errors**
4. **Verify API key configurations**
5. **Contact support if needed**

---

**Status: ✅ Ready for Production Deployment**

Your shopping cart system is now ready for professional deployment with full payment gateway integration and Systeme.io automation. 