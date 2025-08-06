# 🔧 Environment Variables Setup

**Complete environment variables configuration for your shopping cart**

## 📋 **Systeme.io Configuration (Provided)**

Based on your Systeme.io account, here are the variables you need:

```bash
# Systeme.io Configuration
SYSTEME_API_KEY=y32jdni8c2wz7p926w7g7cxpoaix426mfjnk7mvx3pf3bwr7b3zbx9ke0vr022do
SYSTEME_COURSE_ID=Custom_Sneaker_course
SYSTEME_WEBHOOK_SECRET=your_webhook_secret_here
SYSTEME_LOGIN_URL=https://customsneakerschool.systeme.io/login
SYSTEME_COURSE_URL=https://customsneakerschool.systeme.io/course
SYSTEME_REACTIVATE_URL=https://customsneakerschool.systeme.io/reactivate
SYSTEME_UPGRADE_URL=https://customsneakerschool.systeme.io/upgrade
SYSTEME_CANCEL_URL=https://customsneakerschool.systeme.io/cancel
```

## 🚀 **Next Steps - Get Remaining API Keys**

### **1. Vercel Deployment**
1. **Login to [Vercel.com](https://vercel.com)** with `customsneakerschool@gmail.com`
2. **Deploy your project** and get your app URL
3. **Set these variables**:
```bash
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments
```

### **2. Square API Keys**
1. **Go to [Square Developer](https://developer.squareup.com)**
2. **Login** with `customsneakerschool@gmail.com`
3. **Create application** and get:
```bash
SQUARE_APPLICATION_ID=your_square_app_id
SQUARE_ACCESS_TOKEN=your_square_access_token
SQUARE_LOCATION_ID=your_square_location_id
SQUARE_ENVIRONMENT=sandbox
```

### **3. MoonPay API Keys**
1. **Go to [MoonPay Dashboard](https://dashboard.moonpay.com)**
2. **Login** with `customsneakerschool@gmail.com`
3. **Create project** and get:
```bash
MOONPAY_PUBLIC_KEY=your_moonpay_public_key
MOONPAY_SECRET_KEY=your_moonpay_secret_key
MOONPAY_WALLET_ADDRESS=your_wallet_address
MOONPAY_ENVIRONMENT=test
```

## 📋 **Complete Environment Variables List**

Copy this entire list to your Vercel environment variables:

```bash
# Systeme.io Configuration (PROVIDED)
SYSTEME_API_KEY=y32jdni8c2wz7p926w7g7cxpoaix426mfjnk7mvx3pf3bwr7b3zbx9ke0vr022do
SYSTEME_COURSE_ID=Custom_Sneaker_course
SYSTEME_WEBHOOK_SECRET=your_webhook_secret_here
SYSTEME_LOGIN_URL=https://customsneakerschool.systeme.io/login
SYSTEME_COURSE_URL=https://customsneakerschool.systeme.io/course
SYSTEME_REACTIVATE_URL=https://customsneakerschool.systeme.io/reactivate
SYSTEME_UPGRADE_URL=https://customsneakerschool.systeme.io/upgrade
SYSTEME_CANCEL_URL=https://customsneakerschool.systeme.io/cancel

# Square Payments Configuration (NEED TO GET)
SQUARE_APPLICATION_ID=your_square_application_id_here
SQUARE_ACCESS_TOKEN=your_square_access_token_here
SQUARE_LOCATION_ID=your_square_location_id_here
SQUARE_ENVIRONMENT=sandbox

# MoonPay Configuration (NEED TO GET)
MOONPAY_PUBLIC_KEY=your_moonpay_public_key_here
MOONPAY_SECRET_KEY=your_moonpay_secret_key_here
MOONPAY_WALLET_ADDRESS=your_wallet_address_here
MOONPAY_ENVIRONMENT=test

# Application Configuration (NEED TO GET)
NODE_ENV=production
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments

# Security (GENERATE)
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here
```

## 🔗 **Systeme.io Webhook Setup**

Once you have your Vercel URL, set up the webhook in Systeme.io:

1. **Login to [Systeme.io](https://systeme.io)**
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

## 🎯 **What You Have So Far**

✅ **Systeme.io API Key**: `y32jdni8c2wz7p926w7g7cxpoaix426mfjnk7mvx3pf3bwr7b3zbx9ke0vr022do`  
✅ **Systeme.io Course ID**: `Custom_Sneaker_course`  
⏳ **Vercel Deployment**: Need to deploy and get URL  
⏳ **Square API Keys**: Need to create Square Developer account  
⏳ **MoonPay API Keys**: Need to create MoonPay project  

**You're 25% complete! Just need to get the remaining API keys and deploy to Vercel. 🚀** 