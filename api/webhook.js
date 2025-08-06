// Systeme.io Webhook Handler for Vercel
// This endpoint receives webhooks from Systeme.io

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are accepted'
    });
  }

  try {
    const { event, data, signature } = req.body;
    
    // Verify webhook signature (optional but recommended)
    // const expectedSignature = crypto
    //   .createHmac('sha256', process.env.SYSTEME_WEBHOOK_SECRET)
    //   .update(JSON.stringify(req.body))
    //   .digest('hex');
    
    // if (signature !== expectedSignature) {
    //   return res.status(401).json({ error: 'Invalid signature' });
    // }

    console.log(`Received webhook event: ${event}`, data);

    // Handle different webhook events
    switch (event) {
      case 'payment.success':
        await handlePaymentSuccess(data);
        break;
        
      case 'subscription.created':
        await handleSubscriptionCreated(data);
        break;
        
      case 'subscription.updated':
        await handleSubscriptionUpdated(data);
        break;
        
      case 'subscription.cancelled':
        await handleSubscriptionCancelled(data);
        break;
        
      case 'email.sent':
        await handleEmailSent(data);
        break;
        
      case 'course.access.granted':
        await handleCourseAccessGranted(data);
        break;
        
      case 'trial.reminder':
        await handleTrialReminder(data);
        break;
        
      default:
        console.log(`Unhandled event: ${event}`);
    }

    res.status(200).json({ 
      success: true, 
      message: 'Webhook processed successfully',
      event: event
    });

  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}

// Payment Success Handler
async function handlePaymentSuccess(data) {
  const { customer, payment, subscription, product } = data;
  
  console.log(`Payment successful for ${customer.email}: $${payment.amount}`);
  
  // Send welcome email
  await sendWelcomeEmail(customer, payment, subscription);
  
  // Grant course access if applicable
  if (subscription && subscription.plan) {
    await grantCourseAccess(customer, subscription);
  }
  
  // Update inventory if it's a sneaker purchase
  if (product && product.type === 'sneaker') {
    await updateInventory(product.id);
  }
}

// Subscription Created Handler
async function handleSubscriptionCreated(data) {
  const { customer, subscription } = data;
  
  console.log(`Subscription created for ${customer.email}: ${subscription.plan}`);
  
  // Send welcome email with course access
  await sendWelcomeEmail(customer, null, subscription);
  
  // Grant course access
  await grantCourseAccess(customer, subscription);
  
  // Schedule trial reminder (6th day)
  if (subscription.trialDays) {
    await scheduleTrialReminder(customer, subscription);
  }
}

// Subscription Updated Handler
async function handleSubscriptionUpdated(data) {
  const { customer, subscription, changes } = data;
  
  console.log(`Subscription updated for ${customer.email}: ${subscription.plan}`);
  
  // Handle upgrades/downgrades
  if (changes && changes.plan) {
    await handlePlanChange(customer, subscription, changes);
  }
}

// Subscription Cancelled Handler
async function handleSubscriptionCancelled(data) {
  const { customer, subscription } = data;
  
  console.log(`Subscription cancelled for ${customer.email}`);
  
  // Send cancellation email
  await sendCancellationEmail(customer, subscription);
  
  // Revoke course access
  await revokeCourseAccess(customer, subscription);
}

// Email Sent Handler
async function handleEmailSent(data) {
  const { email, template, customer } = data;
  
  console.log(`Email sent to ${customer.email}: ${template}`);
  
  // Log email delivery for tracking
  await logEmailDelivery(email, template, customer);
}

// Course Access Granted Handler
async function handleCourseAccessGranted(data) {
  const { customer, course, accessLevel } = data;
  
  console.log(`Course access granted to ${customer.email}: ${course.name}`);
  
  // Send course access email
  await sendCourseAccessEmail(customer, course, accessLevel);
}

// Trial Reminder Handler
async function handleTrialReminder(data) {
  const { customer, subscription } = data;
  
  console.log(`Sending trial reminder to ${customer.email}`);
  
  // Send 6th day trial reminder
  await sendTrialReminderEmail(customer, subscription);
}

// Helper Functions
async function sendWelcomeEmail(customer, payment, subscription) {
  const emailData = {
    to: customer.email,
    template: 'welcome',
    data: {
      name: customer.name,
      plan: subscription?.plan || 'trial',
      amount: payment?.amount || 7.00,
      loginUrl: process.env.SYSTEME_LOGIN_URL,
      courseUrl: process.env.SYSTEME_COURSE_URL
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function grantCourseAccess(customer, subscription) {
  const accessData = {
    customer: customer,
    subscription: subscription,
    courseId: process.env.SYSTEME_COURSE_ID,
    accessLevel: subscription.plan === 'vip' ? 'vip' : 'standard'
  };
  
  await sendToSystemeAPI('courses/grant-access', accessData);
}

async function sendCancellationEmail(customer, subscription) {
  const emailData = {
    to: customer.email,
    template: 'cancellation',
    data: {
      name: customer.name,
      plan: subscription.plan,
      reactivateUrl: process.env.SYSTEME_REACTIVATE_URL
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function revokeCourseAccess(customer, subscription) {
  const accessData = {
    customer: customer,
    subscription: subscription,
    courseId: process.env.SYSTEME_COURSE_ID
  };
  
  await sendToSystemeAPI('courses/revoke-access', accessData);
}

async function sendTrialReminderEmail(customer, subscription) {
  const emailData = {
    to: customer.email,
    template: 'trial-reminder',
    data: {
      name: customer.name,
      trialEndDate: subscription.trialEndDate,
      upgradeUrl: process.env.SYSTEME_UPGRADE_URL,
      cancelUrl: process.env.SYSTEME_CANCEL_URL
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function handlePlanChange(customer, subscription, changes) {
  const emailData = {
    to: customer.email,
    template: 'plan-change',
    data: {
      name: customer.name,
      oldPlan: changes.plan.from,
      newPlan: changes.plan.to,
      newAmount: subscription.monthlyPrice
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendCourseAccessEmail(customer, course, accessLevel) {
  const emailData = {
    to: customer.email,
    template: 'course-access',
    data: {
      name: customer.name,
      courseName: course.name,
      accessLevel: accessLevel,
      loginUrl: process.env.SYSTEME_LOGIN_URL,
      courseUrl: course.url
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function logEmailDelivery(email, template, customer) {
  // Log email delivery for analytics
  console.log(`Email delivered: ${template} to ${customer.email}`);
}

async function updateInventory(productId) {
  // Update inventory count for sneaker purchases
  console.log(`Updating inventory for product: ${productId}`);
}

async function scheduleTrialReminder(customer, subscription) {
  // Schedule 6th day reminder
  const reminderData = {
    customer: customer,
    subscription: subscription,
    scheduledDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000) // 6 days from now
  };
  
  await sendToSystemeAPI('reminders/schedule', reminderData);
}

// Systeme.io API Helper
async function sendToSystemeAPI(endpoint, data) {
  try {
    const response = await fetch(`${process.env.SYSTEME_API_URL}/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SYSTEME_API_KEY}`
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(`Systeme.io API error: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Systeme.io API error:', error);
    throw error;
  }
} 