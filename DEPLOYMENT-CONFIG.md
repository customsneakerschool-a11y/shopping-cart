# 🚀 Deployment Configuration Guide

**Complete environment variables and API keys setup for Custom Sneaker School Shopping Cart**

## 📋 **Required Environment Variables**

### **Systeme.io Configuration**
```bash
SYSTEME_API_URL=https://api.systeme.io/v1
SYSTEME_API_KEY=your_systeme_api_key_here
SYSTEME_WEBHOOK_SECRET=your_webhook_secret_here
SYSTEME_COURSE_ID=your_course_id_here
SYSTEME_LOGIN_URL=https://customsneakerschool.systeme.io/login
SYSTEME_COURSE_URL=https://customsneakerschool.systeme.io/course
SYSTEME_REACTIVATE_URL=https://customsneakerschool.systeme.io/reactivate
SYSTEME_UPGRADE_URL=https://customsneakerschool.systeme.io/upgrade
SYSTEME_CANCEL_URL=https://customsneakerschool.systeme.io/cancel
```

### **Square Payments Configuration**
```bash
SQUARE_APPLICATION_ID=your_square_application_id_here
SQUARE_ACCESS_TOKEN=your_square_access_token_here
SQUARE_LOCATION_ID=your_square_location_id_here
SQUARE_ENVIRONMENT=sandbox
```

### **MoonPay Configuration**
```bash
MOONPAY_PUBLIC_KEY=your_moonpay_public_key_here
MOONPAY_SECRET_KEY=your_moonpay_secret_key_here
MOONPAY_WALLET_ADDRESS=your_wallet_address_here
MOONPAY_ENVIRONMENT=test
```

### **Email Configuration**
```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=customsneakerschool@gmail.com
SMTP_PASS=your_app_password_here
```

### **Application Configuration**
```bash
NODE_ENV=production
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments
```

### **Security**
```bash
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here
```

---

## 🔑 **How to Get API Keys**

### **1. Systeme.io API Key**
1. Login to [Systeme.io](https://systeme.io)
2. Go to **Settings → API**
3. Click **"Generate API Key"**
4. Copy the generated key
5. Set `SYSTEME_API_KEY=your_generated_key`

### **2. Square API Keys**
1. Go to [Square Developer Dashboard](https://developer.squareup.com)
2. Create a new application
3. Get your **Application ID**
4. Get your **Access Token**
5. Get your **Location ID**
6. Set the environment variables accordingly

### **3. MoonPay API Keys**
1. Go to [MoonPay Dashboard](https://dashboard.moonpay.com)
2. Create a new project
3. Get your **Public Key**
4. Get your **Secret Key**
5. Set your **Wallet Address**
6. Set the environment variables accordingly

### **4. Gmail App Password**
1. Go to [Google Account Settings](https://myaccount.google.com)
2. Enable **2-Factor Authentication**
3. Go to **Security → App Passwords**
4. Generate a new app password for "Mail"
5. Set `SMTP_PASS=your_generated_app_password`

---

## 🚀 **Vercel Deployment Steps**

### **Step 1: Prepare Your Project**
1. **Fork/Download** this repository
2. **Rename** the folder to `custom-sneaker-school-shopping-cart`
3. **Upload** to GitHub

### **Step 2: Deploy to Vercel**
1. Go to [Vercel.com](https://vercel.com)
2. **Sign up/Login** with your GitHub account
3. Click **"New Project"**
4. **Import** your GitHub repository
5. Click **"Deploy"**

### **Step 3: Configure Environment Variables**
1. In your Vercel dashboard, go to **Settings → Environment Variables**
2. **Add each variable** from the list above
3. **Set the values** according to your API keys
4. **Redeploy** the project

### **Step 4: Configure Systeme.io Webhooks**
1. Login to [Systeme.io](https://systeme.io)
2. Go to **Settings → Integrations → Webhooks**
3. **Add New Webhook**
4. Set **URL**: `https://your-app.vercel.app/api/webhook`
5. **Select Events**:
   - `payment.success`
   - `subscription.created`
   - `subscription.updated`
   - `subscription.cancelled`
   - `email.sent`
6. **Save** the webhook

---

## 🧪 **Testing Your Deployment**

### **Test 1: Basic Functionality**
1. Visit your deployed URL
2. **Add items** to cart
3. **Test checkout** process
4. **Verify** payment processing

### **Test 2: Webhook Testing**
1. **Make a test purchase**
2. **Check Vercel logs** for webhook events
3. **Verify** email delivery
4. **Confirm** course access

### **Test 3: Payment Gateway Testing**
1. **Test Square** payments (sandbox)
2. **Test MoonPay** payments (testnet)
3. **Verify** payment confirmations
4. **Check** inventory updates

---

## 🔧 **Troubleshooting**

### **Common Issues:**
- **Webhook not receiving events**: Check URL and signature verification
- **Payment processing errors**: Verify API keys and environment
- **Email not sending**: Check SMTP configuration
- **Course access not granted**: Verify Systeme.io integration

### **Debug Steps:**
1. **Check Vercel logs** for errors
2. **Verify environment variables** are set correctly
3. **Test API endpoints** individually
4. **Check Systeme.io webhook logs**

---

## 📞 **Support**

If you encounter issues:
1. **Check the troubleshooting guide** in `/docs/TROUBLESHOOTING.md`
2. **Review the API reference** in `/docs/API-REFERENCE.md`
3. **Contact support** with specific error messages

**Your shopping cart is now ready for production! 🎉** 