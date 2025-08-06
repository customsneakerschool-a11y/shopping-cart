# ⚡ Quick Setup Guide

**Complete step-by-step setup for Custom Sneaker School Shopping Cart**

## 🎯 **What You'll Accomplish**

By following this guide, you'll have:
- ✅ **Fully functional shopping cart** deployed on Vercel
- ✅ **Systeme.io integration** with webhooks and email automation
- ✅ **Square payments** processing
- ✅ **MoonPay crypto payments** with off-ramp
- ✅ **Automated course access** and subscription management
- ✅ **Design consultation forms** with payment processing
- ✅ **Invoice creation** and payment links

---

## 📋 **Step 1: Account Setup (30 minutes)**

### **1.1 Systeme.io Account**
1. **Go to [Systeme.io](https://systeme.io)**
2. **Sign up** with `customsneakerschool@gmail.com`
3. **Complete account setup**
4. **Go to Settings → API**
5. **Generate API Key** - copy this for later

### **1.2 Square Developer Account**
1. **Go to [Square Developer](https://developer.squareup.com)**
2. **Sign up** with `customsneakerschool@gmail.com`
3. **Create new application**
4. **Get Application ID, Access Token, and Location ID**
5. **Copy these for later**

### **1.3 MoonPay Account**
1. **Go to [MoonPay Dashboard](https://dashboard.moonpay.com)**
2. **Sign up** with `customsneakerschool@gmail.com`
3. **Create new project**
4. **Get Public Key and Secret Key**
5. **Set your wallet address** (XRP or Bitcoin)
6. **Copy these for later**

### **1.4 Vercel Account**
1. **Go to [Vercel.com](https://vercel.com)**
2. **Sign up** with your GitHub account
3. **Connect GitHub** to Vercel

---

## 🚀 **Step 2: Deploy to Vercel (15 minutes)**

### **2.1 Upload to GitHub**
1. **Create new repository** on GitHub
2. **Name it**: `custom-sneaker-school-shopping-cart`
3. **Upload all files** from this folder
4. **Commit and push**

### **2.2 Deploy on Vercel**
1. **Go to Vercel dashboard**
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Click "Deploy"**
5. **Wait for deployment** (2-3 minutes)
6. **Copy your app URL** (e.g., `https://your-app.vercel.app`)

---

## ⚙️ **Step 3: Configure Environment Variables (20 minutes)**

### **3.1 In Vercel Dashboard**
1. **Go to your project settings**
2. **Click "Environment Variables"**
3. **Add each variable** from the list below:

### **3.2 Required Variables**
```bash
# Systeme.io
SYSTEME_API_KEY=your_systeme_api_key
SYSTEME_WEBHOOK_SECRET=your_webhook_secret
SYSTEME_COURSE_ID=your_course_id

# Square
SQUARE_APPLICATION_ID=your_square_app_id
SQUARE_ACCESS_TOKEN=your_square_access_token
SQUARE_LOCATION_ID=your_square_location_id

# MoonPay
MOONPAY_PUBLIC_KEY=your_moonpay_public_key
MOONPAY_SECRET_KEY=your_moonpay_secret_key
MOONPAY_WALLET_ADDRESS=your_wallet_address

# App URLs
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments
```

### **3.3 Redeploy**
1. **Save all variables**
2. **Redeploy** your project
3. **Wait for deployment** to complete

---

## 🔗 **Step 4: Configure Systeme.io Webhooks (15 minutes)**

### **4.1 Create Webhook**
1. **Login to Systeme.io**
2. **Go to Settings → Integrations → Webhooks**
3. **Click "Add New Webhook"**
4. **Set URL**: `https://your-app.vercel.app/api/webhook`
5. **Select Events**:
   - ✅ `payment.success`
   - ✅ `subscription.created`
   - ✅ `subscription.updated`
   - ✅ `subscription.cancelled`
   - ✅ `email.sent`
6. **Save webhook**

### **4.2 Test Webhook**
1. **Make a test purchase** on your site
2. **Check Vercel logs** for webhook events
3. **Verify** email delivery

---

## 🧪 **Step 5: Testing (20 minutes)**

### **5.1 Basic Functionality Test**
1. **Visit your deployed URL**
2. **Add a sneaker** to cart
3. **Test checkout** process
4. **Verify** payment processing

### **5.2 Subscription Test**
1. **Add a course subscription** to cart
2. **Complete checkout**
3. **Verify** course access granted
4. **Check** welcome email

### **5.3 Design Form Test**
1. **Click "Get Consultation"**
2. **Fill out design form**
3. **Complete payment**
4. **Verify** form submission to email

### **5.4 Invoice Test**
1. **Create an invoice**
2. **Generate payment link**
3. **Test payment** via link
4. **Verify** invoice delivery

---

## 🎉 **Step 6: Go Live (5 minutes)**

### **6.1 Final Checks**
- ✅ **All payments working**
- ✅ **Emails sending**
- ✅ **Course access granted**
- ✅ **Webhooks receiving events**
- ✅ **Forms submitting**

### **6.2 Production Settings**
1. **Switch Square to production**
2. **Switch MoonPay to production**
3. **Update environment variables**
4. **Redeploy**

---

## 📞 **Support & Troubleshooting**

### **Common Issues:**
- **Webhook not working**: Check URL and redeploy
- **Payment errors**: Verify API keys
- **Email not sending**: Check SMTP settings
- **Course access issues**: Verify Systeme.io integration

### **Need Help?**
1. **Check logs** in Vercel dashboard
2. **Review troubleshooting guide** in `/docs/TROUBLESHOOTING.md`
3. **Test individual components** separately

---

## 🎯 **What You Now Have**

✅ **Complete shopping cart** with 19 custom sneakers  
✅ **Subscription management** with trial periods  
✅ **Design consultation forms** with payment  
✅ **Invoice creation** and payment links  
✅ **Square & MoonPay** payment processing  
✅ **Systeme.io integration** with automation  
✅ **Email notifications** and course access  
✅ **Mobile responsive** design  
✅ **Professional UI/UX**  

**Your shopping cart is now live and ready for customers! 🚀** 