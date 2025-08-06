# ⚡ Quick Action Plan

**Get your shopping cart live in 30 minutes!**

## ✅ **What You Have**
- **Systeme.io API Key**: `y32jdni8c2wz7p926w7g7cxpoaix426mfjnk7mvx3pf3bwr7b3zbx9ke0vr022do`
- **Systeme.io Course ID**: `Custom_Sneaker_course`

## 🚀 **Next Steps (30 minutes total)**

### **Step 1: Deploy to Vercel (10 minutes)**
1. **Go to [Vercel.com](https://vercel.com)**
2. **Login** with `customsneakerschool@gmail.com` / `Amaya2018@081418`
3. **Click "New Project"**
4. **Upload your project files** (all files from this folder)
5. **Click "Deploy"**
6. **Copy your app URL** (e.g., `https://your-app.vercel.app`)

### **Step 2: Get Square API Keys (10 minutes)**
1. **Go to [Square Developer](https://developer.squareup.com)**
2. **Login** with `customsneakerschool@gmail.com`
3. **Click "Applications" → "New Application"**
4. **Name it**: "Custom Sneaker School Shopping Cart"
5. **Click "Create Application"**
6. **Go to "Credentials"** and copy:
   - Application ID
   - Access Token
   - Location ID

### **Step 3: Get MoonPay API Keys (10 minutes)**
1. **Go to [MoonPay Dashboard](https://dashboard.moonpay.com)**
2. **Login** with `customsneakerschool@gmail.com`
3. **Click "New Project"**
4. **Name it**: "Custom Sneaker School"
5. **Select "Test" environment**
6. **Go to "API Keys"** and copy:
   - Public Key
   - Secret Key
7. **Add your wallet address** (XRP or Bitcoin)

## 📋 **Environment Variables to Set**

Once you have all the API keys, set these in your Vercel project:

```bash
# Systeme.io (ALREADY HAVE)
SYSTEME_API_KEY=y32jdni8c2wz7p926w7g7cxpoaix426mfjnk7mvx3pf3bwr7b3zbx9ke0vr022do
SYSTEME_COURSE_ID=Custom_Sneaker_course
SYSTEME_WEBHOOK_SECRET=your_webhook_secret_here

# Vercel (GET FROM DEPLOYMENT)
VERCEL_URL=https://your-app.vercel.app
WEBHOOK_URL=https://your-app.vercel.app/api/webhook
PAYMENT_URL=https://your-app.vercel.app/api/payments

# Square (GET FROM DEVELOPER DASHBOARD)
SQUARE_APPLICATION_ID=your_square_app_id
SQUARE_ACCESS_TOKEN=your_square_access_token
SQUARE_LOCATION_ID=your_square_location_id
SQUARE_ENVIRONMENT=sandbox

# MoonPay (GET FROM DASHBOARD)
MOONPAY_PUBLIC_KEY=your_moonpay_public_key
MOONPAY_SECRET_KEY=your_moonpay_secret_key
MOONPAY_WALLET_ADDRESS=your_wallet_address
MOONPAY_ENVIRONMENT=test

# Security (GENERATE)
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here
```

## 🔗 **Final Step: Configure Webhook**

After deployment, go back to Systeme.io:
1. **Login to [Systeme.io](https://systeme.io)**
2. **Go to Settings → Integrations → Webhooks**
3. **Click "Add New Webhook"**
4. **Set URL**: `https://your-app.vercel.app/api/webhook`
5. **Select all events** and save

## 🎯 **What You'll Have**

✅ **Complete shopping cart** with 19 custom sneakers  
✅ **Automated subscription management** with trial periods  
✅ **Design consultation forms** with payment processing  
✅ **Invoice creation** and payment links  
✅ **Square & MoonPay** payment processing  
✅ **Systeme.io integration** with webhooks  
✅ **Email automation** and course access  
✅ **Mobile responsive** design  

**Your shopping cart will be live and ready for customers! 🚀**

## 📞 **Need Help?**

If you get stuck on any step:
1. **Check the detailed guide** in `API-KEYS-SETUP-GUIDE.md`
2. **Review troubleshooting** in `/docs/TROUBLESHOOTING.md`
3. **Test locally first** with `.\start-server.ps1`

**You're almost there! Just 3 more steps to go live! 🎉** 