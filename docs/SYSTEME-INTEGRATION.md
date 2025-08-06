# 🌐 Systeme.io Integration Guide

**Complete guide for integrating Custom Sneaker School Shopping Cart with Systeme.io**

## 📋 **Overview**

Systeme.io is a powerful all-in-one platform for creating online courses, membership sites, and sales funnels. This guide will help you integrate your shopping cart with Systeme.io for:

- **Course Access Management**
- **Email Automation**
- **Subscription Management**
- **Payment Processing**
- **Webhook Integration**

---

## 🚀 **Step 1: Systeme.io Account Setup**

### **1.1 Create Account**
1. **Go to [systeme.io](https://systeme.io)**
2. **Click "Start Free Trial"**
3. **Complete registration process**
4. **Verify your email address**
5. **Complete account setup**

### **1.2 Account Verification**
- **Business Information**: Add your business details
- **Payment Method**: Add payment method for subscriptions
- **Domain Setup**: Configure your custom domain (optional)
- **Email Setup**: Configure email sending settings

---

## 📚 **Step 2: Course Structure Setup**

### **2.1 Create Course Categories**
```
📚 Custom Sneaker School
├── 🎯 Trial Course (7-day access)
├── 📖 Standard Course ($47/month)
└── 👑 VIP Course ($97/month)
```

### **2.2 Course Configuration**

#### **Trial Course Setup**
1. **Create New Course**
   - Name: `Custom Sneaker School - Trial`
   - Description: `7-day trial access to our complete course`
   - Price: `$7.00`
   - Duration: `7 days`

2. **Course Content**
   ```
   📖 Trial Course Content
   ├── 🎬 Welcome Video
   ├── 📋 Course Overview
   ├── 🎨 Basic Design Principles
   ├── 🛠️ Tools Introduction
   └── 📝 Trial Feedback Form
   ```

#### **Standard Course Setup**
1. **Create New Course**
   - Name: `Custom Sneaker School - Standard`
   - Description: `Complete custom sneaker design course`
   - Price: `$47.00/month`
   - Duration: `Ongoing`

2. **Course Content**
   ```
   📖 Standard Course Content
   ├── 🎬 Welcome Module
   ├── 🎨 Design Fundamentals
   ├── 🛠️ Advanced Techniques
   ├── 💡 Creative Process
   ├── 🎯 Project Work
   └── 🏆 Certification
   ```

#### **VIP Course Setup**
1. **Create New Course**
   - Name: `Custom Sneaker School - VIP`
   - Description: `Premium course with exclusive content and support`
   - Price: `$97.00/month`
   - Duration: `Ongoing`

2. **Course Content**
   ```
   👑 VIP Course Content
   ├── 🎬 VIP Welcome
   ├── 🎨 Advanced Design Techniques
   ├── 🛠️ Professional Tools
   ├── 💡 Industry Secrets
   ├── 🎯 Live Workshops
   ├── 👥 Community Access
   └── 🏆 VIP Certification
   ```

### **2.3 Course URLs Configuration**
```javascript
// Update in config.js
courseUrls: {
    trial: 'https://customsneakerschool.systeme.io/trial-course',
    standard: 'https://customsneakerschool.systeme.io/standard-course',
    vip: 'https://customsneakerschool.systeme.io/vip-course'
}
```

---

## 📧 **Step 3: Email Templates Setup**

### **3.1 Welcome Email Template**

#### **Template Settings**
- **Subject**: `Welcome to Custom Sneaker School!`
- **From Name**: `Custom Sneaker School`
- **From Email**: `customsneakerschool@gmail.com`

#### **Email Content**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Welcome to Custom Sneaker School</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #667eea;">Welcome to Custom Sneaker School!</h1>
        
        <p>Hi {{firstName}},</p>
        
        <p>Welcome to Custom Sneaker School! Your course access is now active and you're ready to start your journey into custom sneaker design.</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Your Course Access</h3>
            <p><strong>Login URL:</strong> <a href="{{loginUrl}}">{{loginUrl}}</a></p>
            <p><strong>Username:</strong> {{email}}</p>
            <p><strong>Password:</strong> {{password}}</p>
        </div>
        
        <p>Here's what you can expect:</p>
        <ul>
            <li>🎨 Learn professional design techniques</li>
            <li>🛠️ Master custom sneaker tools</li>
            <li>💡 Discover creative processes</li>
            <li>🏆 Earn your certification</li>
        </ul>
        
        <p>If you have any questions, feel free to reach out to us at <a href="mailto:customsneakerschool@gmail.com">customsneakerschool@gmail.com</a>.</p>
        
        <p>Best regards,<br>
        The Custom Sneaker School Team</p>
    </div>
</body>
</html>
```

### **3.2 Trial Reminder Email Template**

#### **Template Settings**
- **Subject**: `Your trial ends tomorrow!`
- **From Name**: `Custom Sneaker School`
- **From Email**: `customsneakerschool@gmail.com`

#### **Email Content**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Trial Ending Soon</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #ff4757;">Your trial ends tomorrow!</h1>
        
        <p>Hi {{firstName}},</p>
        
        <p>Your 7-day trial at Custom Sneaker School ends in 24 hours. Don't lose access to all the amazing content you've been learning!</p>
        
        <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
            <h3 style="margin-top: 0;">What happens next?</h3>
            <p>You'll be automatically enrolled in our $47/month Standard Course, giving you continued access to:</p>
            <ul>
                <li>📚 Complete course library</li>
                <li>🎨 Advanced design techniques</li>
                <li>🛠️ Professional tools training</li>
                <li>💡 Creative process insights</li>
            </ul>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
            <a href="{{upgradeUrl}}" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Upgrade to VIP ($97/month)</a>
        </div>
        
        <p>If you'd prefer to cancel, you can do so anytime before your trial ends: <a href="{{cancelUrl}}">Cancel Subscription</a></p>
        
        <p>Questions? Contact us at <a href="mailto:customsneakerschool@gmail.com">customsneakerschool@gmail.com</a></p>
        
        <p>Best regards,<br>
        The Custom Sneaker School Team</p>
    </div>
</body>
</html>
```

### **3.3 Design Consultation Email Template**

#### **Template Settings**
- **Subject**: `New Design Consultation Request`
- **From Name**: `Custom Sneaker School`
- **From Email**: `customsneakerschool@gmail.com`

#### **Email Content**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Design Consultation</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #667eea;">New Design Consultation Request</h1>
        
        <p>A new design consultation request has been submitted and payment has been received.</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Client Information</h3>
            <p><strong>Name:</strong> {{clientName}}</p>
            <p><strong>Email:</strong> {{clientEmail}}</p>
            <p><strong>Phone:</strong> {{clientPhone}}</p>
            
            <h4>Sneaker Details</h4>
            <p><strong>Brand/Model:</strong> {{brandModel}}</p>
            <p><strong>Size Type:</strong> {{sizeType}}</p>
            <p><strong>Gender:</strong> {{gender}}</p>
            <p><strong>Size:</strong> {{size}}</p>
            
            <h4>Design Preferences</h4>
            <p><strong>Color Scheme:</strong> {{colorScheme}}</p>
            <p><strong>Themes:</strong> {{themes}}</p>
            <p><strong>Placement:</strong> {{placement}}</p>
            
            <h4>Personalization</h4>
            <p><strong>Custom Text:</strong> {{customText}}</p>
            <p><strong>Font Style:</strong> {{fontStyle}}</p>
            <p><strong>Detail Level:</strong> {{detailLevel}}</p>
            <p><strong>Story:</strong> {{story}}</p>
            
            <h4>Budget</h4>
            <p><strong>Budget Range:</strong> {{budgetRange}}</p>
            
            <h4>Additional Notes</h4>
            <p>{{notes}}</p>
        </div>
        
        <p><strong>Payment Amount:</strong> $19.99</p>
        <p><strong>Submission Date:</strong> {{submissionDate}}</p>
        
        <p>Please review this request and contact the client within 24 hours.</p>
        
        <p>Best regards,<br>
        Custom Sneaker School System</p>
    </div>
</body>
</html>
```

---

## 🔗 **Step 4: Webhook Configuration**

### **4.1 Webhook Endpoint Setup**

#### **Create Webhook URL**
```javascript
// Your webhook endpoint
const webhookUrl = 'https://your-domain.com/api/systeme-webhook';
```

#### **Webhook Events to Handle**
```javascript
const webhookEvents = [
    'payment.received',
    'subscription.created',
    'subscription.cancelled',
    'subscription.updated',
    'course.access.granted',
    'course.access.revoked',
    'email.sent',
    'email.bounced'
];
```

### **4.2 Webhook Handler Implementation**

#### **Webhook Handler Function**
```javascript
async function handleSystemeWebhook(event, data) {
    console.log('Systeme.io webhook received:', event, data);
    
    try {
        switch (event) {
            case 'payment.received':
                await handlePaymentReceived(data);
                break;
                
            case 'subscription.created':
                await handleSubscriptionCreated(data);
                break;
                
            case 'subscription.cancelled':
                await handleSubscriptionCancelled(data);
                break;
                
            case 'subscription.updated':
                await handleSubscriptionUpdated(data);
                break;
                
            case 'course.access.granted':
                await handleCourseAccessGranted(data);
                break;
                
            case 'course.access.revoked':
                await handleCourseAccessRevoked(data);
                break;
                
            case 'email.sent':
                await handleEmailSent(data);
                break;
                
            case 'email.bounced':
                await handleEmailBounced(data);
                break;
                
            default:
                console.log('Unknown webhook event:', event);
        }
        
        return { success: true, message: 'Webhook processed successfully' };
    } catch (error) {
        console.error('Webhook processing error:', error);
        return { success: false, error: error.message };
    }
}
```

#### **Payment Received Handler**
```javascript
async function handlePaymentReceived(data) {
    const { customer, payment, course } = data;
    
    // Log payment
    console.log('Payment received:', {
        customerId: customer.id,
        customerEmail: customer.email,
        amount: payment.amount,
        currency: payment.currency,
        courseId: course.id
    });
    
    // Send welcome email
    await sendWelcomeEmail(customer, course);
    
    // Grant course access
    await grantCourseAccess(customer, course);
    
    // Update local storage
    const subscriptions = loadSubscriptions();
    subscriptions.push({
        id: generateId(),
        customerId: customer.id,
        customerEmail: customer.email,
        courseId: course.id,
        courseName: course.name,
        amount: payment.amount,
        currency: payment.currency,
        status: 'active',
        createdAt: new Date().toISOString()
    });
    saveSubscriptions(subscriptions);
}
```

#### **Subscription Created Handler**
```javascript
async function handleSubscriptionCreated(data) {
    const { customer, subscription, course } = data;
    
    console.log('Subscription created:', {
        customerId: customer.id,
        subscriptionId: subscription.id,
        courseId: course.id,
        amount: subscription.amount,
        interval: subscription.interval
    });
    
    // Send subscription confirmation email
    await sendSubscriptionConfirmationEmail(customer, subscription, course);
    
    // Update subscription in local storage
    updateSubscriptionStatus(subscription.id, 'active');
}
```

#### **Subscription Cancelled Handler**
```javascript
async function handleSubscriptionCancelled(data) {
    const { customer, subscription, course } = data;
    
    console.log('Subscription cancelled:', {
        customerId: customer.id,
        subscriptionId: subscription.id,
        courseId: course.id
    });
    
    // Send cancellation email
    await sendCancellationEmail(customer, subscription, course);
    
    // Revoke course access
    await revokeCourseAccess(customer, course);
    
    // Update subscription in local storage
    updateSubscriptionStatus(subscription.id, 'cancelled');
}
```

### **4.3 Webhook Security**

#### **Verify Webhook Signature**
```javascript
function verifyWebhookSignature(payload, signature, secret) {
    const crypto = require('crypto');
    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');
    
    return crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSignature)
    );
}
```

---

## 🔑 **Step 5: API Key Configuration**

### **5.1 Get API Key**
1. **Login to Systeme.io**
2. **Go to Settings → API**
3. **Generate new API key**
4. **Copy and secure the key**

### **5.2 API Configuration**
```javascript
// Update in config.js
systeme: {
    enabled: true,
    apiKey: 'YOUR_SYSTEME_API_KEY',
    webhookUrl: 'YOUR_WEBHOOK_URL',
    webhookSecret: 'YOUR_WEBHOOK_SECRET',
    courseUrls: {
        trial: 'https://customsneakerschool.systeme.io/trial-course',
        standard: 'https://customsneakerschool.systeme.io/standard-course',
        vip: 'https://customsneakerschool.systeme.io/vip-course'
    },
    emailTemplates: {
        welcome: 'welcome_email_template_id',
        trialReminder: 'trial_reminder_template_id',
        designConsultation: 'design_consultation_template_id'
    }
}
```

### **5.3 API Functions**

#### **Send to Systeme.io API**
```javascript
async function sendToSystemeAPI(endpoint, data) {
    try {
        const response = await fetch(`https://api.systeme.io/${endpoint}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CONFIG.systeme.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Systeme.io API error:', error);
        throw error;
    }
}
```

#### **Grant Course Access**
```javascript
async function grantCourseAccess(customer, course) {
    try {
        const data = {
            customerId: customer.id,
            courseId: course.id,
            accessType: 'full',
            expiresAt: null // No expiration for paid access
        };
        
        const result = await sendToSystemeAPI('course-access/grant', data);
        console.log('Course access granted:', result);
        return result;
    } catch (error) {
        console.error('Failed to grant course access:', error);
        throw error;
    }
}
```

#### **Send Email**
```javascript
async function sendSystemeEmail(templateId, customer, data) {
    try {
        const emailData = {
            templateId: templateId,
            customerId: customer.id,
            customerEmail: customer.email,
            data: data
        };
        
        const result = await sendToSystemeAPI('emails/send', emailData);
        console.log('Email sent:', result);
        return result;
    } catch (error) {
        console.error('Failed to send email:', error);
        throw error;
    }
}
```

---

## 📊 **Step 6: Testing & Validation**

### **6.1 Webhook Testing**

#### **Test Webhook Endpoint**
```bash
# Test webhook with curl
curl -X POST https://your-domain.com/api/systeme-webhook \
  -H "Content-Type: application/json" \
  -H "X-Systeme-Signature: test-signature" \
  -d '{
    "event": "payment.received",
    "data": {
      "customer": {
        "id": "test-customer-id",
        "email": "test@example.com",
        "firstName": "Test",
        "lastName": "User"
      },
      "payment": {
        "id": "test-payment-id",
        "amount": 47.00,
        "currency": "USD"
      },
      "course": {
        "id": "test-course-id",
        "name": "Standard Course"
      }
    }
  }'
```

#### **Verify Webhook Processing**
```javascript
// Check webhook logs
function checkWebhookLogs() {
    const logs = loadWebhookLogs();
    console.log('Recent webhook events:', logs);
    
    // Check for failed webhooks
    const failedWebhooks = logs.filter(log => !log.success);
    if (failedWebhooks.length > 0) {
        console.error('Failed webhooks:', failedWebhooks);
    }
}
```

### **6.2 Email Testing**

#### **Test Email Templates**
```javascript
// Test welcome email
async function testWelcomeEmail() {
    const testCustomer = {
        id: 'test-customer-id',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User'
    };
    
    const testCourse = {
        id: 'test-course-id',
        name: 'Standard Course'
    };
    
    await sendWelcomeEmail(testCustomer, testCourse);
}
```

### **6.3 Course Access Testing**

#### **Test Course Access**
```javascript
// Test course access grant
async function testCourseAccess() {
    const testCustomer = {
        id: 'test-customer-id',
        email: 'test@example.com'
    };
    
    const testCourse = {
        id: 'test-course-id',
        name: 'Standard Course'
    };
    
    await grantCourseAccess(testCustomer, testCourse);
    
    // Verify access was granted
    const accessStatus = await checkCourseAccess(testCustomer.id, testCourse.id);
    console.log('Course access status:', accessStatus);
}
```

---

## 🔧 **Step 7: Troubleshooting**

### **Common Issues**

#### **Webhook Not Receiving Events**
```javascript
// Check webhook configuration
function checkWebhookConfig() {
    console.log('Webhook URL:', CONFIG.systeme.webhookUrl);
    console.log('Webhook enabled:', CONFIG.systeme.enabled);
    
    // Test webhook endpoint
    fetch(CONFIG.systeme.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ test: 'data' })
    }).then(response => {
        console.log('Webhook endpoint status:', response.status);
    }).catch(error => {
        console.error('Webhook endpoint error:', error);
    });
}
```

#### **Email Not Sending**
```javascript
// Check email configuration
function checkEmailConfig() {
    console.log('API Key configured:', !!CONFIG.systeme.apiKey);
    console.log('Email templates configured:', CONFIG.systeme.emailTemplates);
    
    // Test email sending
    testWelcomeEmail().then(() => {
        console.log('Email test successful');
    }).catch(error => {
        console.error('Email test failed:', error);
    });
}
```

#### **Course Access Issues**
```javascript
// Check course access
async function checkCourseAccess(customerId, courseId) {
    try {
        const response = await fetch(`https://api.systeme.io/course-access/check`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CONFIG.systeme.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ customerId, courseId })
        });
        
        return await response.json();
    } catch (error) {
        console.error('Course access check failed:', error);
        return null;
    }
}
```

### **Debug Commands**
```javascript
// Enable debug logging
const DEBUG = true;

function debugLog(message, data = null) {
    if (DEBUG) {
        console.log(`[Systeme.io Debug] ${message}`, data);
    }
}

// Test all integrations
async function testAllIntegrations() {
    debugLog('Testing Systeme.io integrations...');
    
    // Test webhook
    await testWebhook();
    
    // Test email
    await testEmail();
    
    // Test course access
    await testCourseAccess();
    
    debugLog('All tests completed');
}
```

---

## 📈 **Step 8: Monitoring & Analytics**

### **8.1 Webhook Monitoring**
```javascript
// Monitor webhook delivery
function monitorWebhooks() {
    const webhookLogs = loadWebhookLogs();
    const recentLogs = webhookLogs.filter(log => 
        new Date(log.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
    );
    
    console.log('Webhooks in last 24 hours:', recentLogs.length);
    console.log('Successful webhooks:', recentLogs.filter(log => log.success).length);
    console.log('Failed webhooks:', recentLogs.filter(log => !log.success).length);
}
```

### **8.2 Email Analytics**
```javascript
// Track email metrics
function trackEmailMetrics() {
    const emailLogs = loadEmailLogs();
    const recentEmails = emailLogs.filter(log => 
        new Date(log.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
    );
    
    console.log('Emails sent in last 24 hours:', recentEmails.length);
    console.log('Email types sent:', [...new Set(recentEmails.map(log => log.type))]);
}
```

### **8.3 Course Access Analytics**
```javascript
// Track course access
function trackCourseAccess() {
    const accessLogs = loadAccessLogs();
    const recentAccess = accessLogs.filter(log => 
        new Date(log.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
    );
    
    console.log('Course access grants in last 24 hours:', recentAccess.length);
    console.log('Active subscriptions:', accessLogs.filter(log => log.status === 'active').length);
}
```

---

## 🎯 **Next Steps**

After completing Systeme.io integration:

1. **Test All Features** - Verify webhooks, emails, and course access
2. **Monitor Performance** - Track delivery rates and response times
3. **Optimize Workflows** - Refine email templates and automation
4. **Scale Operations** - Add more courses and advanced features

---

**Status: ✅ Systeme.io Integration Complete**

Your shopping cart is now fully integrated with Systeme.io for automated course management, email marketing, and subscription handling. 