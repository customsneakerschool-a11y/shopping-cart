# 🔑 API Keys Setup Guide

**Step-by-step instructions to get all API keys from your existing accounts**

## 📋 **What You Need to Get**

### **From Systeme.io Account**
- ✅ API Key
- ✅ Webhook Secret
- ✅ Course ID
- ✅ Email Templates

### **From Vercel Account**
- ✅ Deployed App URL
- ✅ Environment Variables Setup

### **From Square Developer Account**
- ✅ Application ID
- ✅ Access Token
- ✅ Location ID

### **From MoonPay Account**
- ✅ Public Key
- ✅ Secret Key
- ✅ Wallet Address

---

## 🚀 **Step 1: Systeme.io API Keys (10 minutes)**

### **1.1 Login to Systeme.io**
1. **Go to [Systeme.io](https://systeme.io)**
2. **Login** with: `customsneakerschool@gmail.com` / `Amaya2018@081418`
3. **Complete login**

### **1.2 Get API Key**
1. **Go to Settings** (bottom left)
2. **Click "API"** in the left sidebar
3. **Click "Generate API Key"**
4. **Copy the generated key** - save this for later
5. **Set `SYSTEME_API_KEY=your_generated_key`**

### **1.3 Get Course ID**
1. **Go to "Courses"** in the left sidebar
2. **Click on your course** (or create one if needed)
3. **Copy the Course ID** from the URL or settings
4. **Set `SYSTEME_COURSE_ID=your_course_id`**

### **1.4 Create Webhook Secret**
1. **Go to Settings → Integrations → Webhooks**
2. **Click "Add New Webhook"**
3. **Generate a secret** or use a secure random string
4. **Set `SYSTEME_WEBHOOK_SECRET=your_webhook_secret`**

---

## 🌐 **Step 2: Vercel Deployment (15 minutes)**

### **2.1 Login to Vercel**
1. **Go to [Vercel.com](https://vercel.com)**
2. **Login** with: `customsneakerschool@gmail.com` / `Amaya2018@081418`
3. **Complete login**

### **2.2 Deploy Your Project**
1. **Click "New Project"**
2. **Import from GitHub** (upload your files first)
3. **Click "Deploy"**
4. **Wait for deployment** (2-3 minutes)
5. **Copy your app URL** (e.g., `https://your-app.vercel.app`)

### **2.3 Set Environment Variables**
1. **Go to your project settings**
2. **Click "Environment Variables"**
3. **Add each variable** from the list below:

```bash
# Systeme.io
SYSTEME_API_KEY=your_systeme_api_key
SYSTEME_WEBHOOK_SECRET=your_webhook_secret
SYSTEME_COURSE_ID=your_course_id

# App URLs
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments
```

---

## 🏦 **Step 3: Square API Keys (15 minutes)**

### **3.1 Login to Square Developer**
1. **Go to [Square Developer](https://developer.squareup.com)**
2. **Login** with: `customsneakerschool@gmail.com`
3. **Complete login**

### **3.2 Create Application**
1. **Go to "Applications"**
2. **Click "New Application"**
3. **Name it**: "Custom Sneaker School Shopping Cart"
4. **Click "Create Application"**

### **3.3 Get API Keys**
1. **Click on your application**
2. **Go to "Credentials"**
3. **Copy these values**:
   - **Application ID** → `SQUARE_APPLICATION_ID`
   - **Access Token** → `SQUARE_ACCESS_TOKEN`
   - **Location ID** → `SQUARE_LOCATION_ID`

### **3.4 Set Environment Variables**
```bash
SQUARE_APPLICATION_ID=your_square_app_id
SQUARE_ACCESS_TOKEN=your_square_access_token
SQUARE_LOCATION_ID=your_square_location_id
SQUARE_ENVIRONMENT=sandbox
```

---

## 🌙 **Step 4: MoonPay API Keys (15 minutes)**

### **4.1 Login to MoonPay**
1. **Go to [MoonPay Dashboard](https://dashboard.moonpay.com)**
2. **Login** with: `customsneakerschool@gmail.com`
3. **Complete login**

### **4.2 Create Project**
1. **Click "New Project"**
2. **Name it**: "Custom Sneaker School"
3. **Select "Test" environment** for now
4. **Click "Create Project"**

### **4.3 Get API Keys**
1. **Go to "API Keys"**
2. **Copy these values**:
   - **Public Key** → `MOONPAY_PUBLIC_KEY`
   - **Secret Key** → `MOONPAY_SECRET_KEY`

### **4.4 Set Wallet Address**
1. **Go to "Wallet Settings"**
2. **Add your wallet address** (XRP or Bitcoin)
3. **Copy the wallet address** → `MOONPAY_WALLET_ADDRESS`

### **4.5 Set Environment Variables**
```bash
MOONPAY_PUBLIC_KEY=your_moonpay_public_key
MOONPAY_SECRET_KEY=your_moonpay_secret_key
MOONPAY_WALLET_ADDRESS=your_wallet_address
MOONPAY_ENVIRONMENT=test
```

---

## 🔗 **Step 5: Configure Systeme.io Webhooks (10 minutes)**

### **5.1 Back to Systeme.io**
1. **Login to Systeme.io** again
2. **Go to Settings → Integrations → Webhooks**

### **5.2 Create Webhook**
1. **Click "Add New Webhook"**
2. **Set URL**: `https://your-app.vercel.app/api/webhook`
3. **Select Events**:
   - ✅ `payment.success`
   - ✅ `subscription.created`
   - ✅ `subscription.updated`
   - ✅ `subscription.cancelled`
   - ✅ `email.sent`
4. **Click "Save"**

### **5.3 Test Webhook**
1. **Make a test purchase** on your site
2. **Check Vercel logs** for webhook events
3. **Verify** the webhook is working

---

## 🧪 **Step 6: Test Everything (20 minutes)**

### **6.1 Test Local Development**
```powershell
# Run the PowerShell script
.\start-server.ps1

# Or manually
python -m http.server 8000
```

### **6.2 Test Deployed Site**
1. **Visit your Vercel URL**
2. **Test all features**:
   - Add items to cart
   - Test checkout process
   - Test payment processing
   - Test form submissions

### **6.3 Test Webhooks**
1. **Make a test purchase**
2. **Check Vercel logs**
3. **Verify email delivery**
4. **Confirm course access**

---

## 📋 **Complete Environment Variables List**

Copy this entire list to your Vercel environment variables:

```bash
# Systeme.io Configuration
SYSTEME_API_KEY=your_systeme_api_key_here
SYSTEME_WEBHOOK_SECRET=your_webhook_secret_here
SYSTEME_COURSE_ID=your_course_id_here
SYSTEME_LOGIN_URL=https://customsneakerschool.systeme.io/login
SYSTEME_COURSE_URL=https://customsneakerschool.systeme.io/course
SYSTEME_REACTIVATE_URL=https://customsneakerschool.systeme.io/reactivate
SYSTEME_UPGRADE_URL=https://customsneakerschool.systeme.io/upgrade
SYSTEME_CANCEL_URL=https://customsneakerschool.systeme.io/cancel

# Square Payments Configuration
SQUARE_APPLICATION_ID=your_square_application_id_here
SQUARE_ACCESS_TOKEN=your_square_access_token_here
SQUARE_LOCATION_ID=your_square_location_id_here
SQUARE_ENVIRONMENT=sandbox

# MoonPay Configuration
MOONPAY_PUBLIC_KEY=your_moonpay_public_key_here
MOONPAY_SECRET_KEY=your_moonpay_secret_key_here
MOONPAY_WALLET_ADDRESS=your_wallet_address_here
MOONPAY_ENVIRONMENT=test

# Application Configuration
NODE_ENV=production
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments

# Security
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here
```

---

## 🎯 **What You'll Have When Complete**

✅ **Fully functional shopping cart** deployed on Vercel  
✅ **Systeme.io integration** with webhooks and email automation  
✅ **Square payments** processing  
✅ **MoonPay crypto payments** with off-ramp  
✅ **Automated course access** and subscription management  
✅ **Design consultation forms** with payment processing  
✅ **Invoice creation** and payment links  
✅ **Mobile responsive** design  
✅ **Professional UI/UX**  

**Your shopping cart will be live and ready for customers! 🚀**

---

## 📞 **Need Help?**

If you encounter any issues:
1. **Check the troubleshooting guide** in `/docs/TROUBLESHOOTING.md`
2. **Review the API reference** in `/docs/API-REFERENCE.md`
3. **Test individual components** separately
4. **Check Vercel logs** for errors

**Follow this guide step-by-step and you'll have everything set up! 🎉** 