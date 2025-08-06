// Payment Processing API for Vercel
// Handles Square and MoonPay payments

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are accepted'
    });
  }

  try {
    const { paymentMethod, paymentData, orderData } = req.body;
    
    console.log(`Processing ${paymentMethod} payment for order:`, orderData);

    let paymentResult;

    switch (paymentMethod) {
      case 'square':
        paymentResult = await processSquarePayment(paymentData, orderData);
        break;
        
      case 'moonpay':
        paymentResult = await processMoonPayPayment(paymentData, orderData);
        break;
        
      case 'moonpay-offramp':
        paymentResult = await processMoonPayOffRamp(paymentData, orderData);
        break;
        
      default:
        return res.status(400).json({ 
          error: 'Invalid payment method',
          message: 'Supported methods: square, moonpay, moonpay-offramp'
        });
    }

    // Process successful payment
    if (paymentResult.success) {
      await handleSuccessfulPayment(paymentResult, orderData);
    }

    res.status(200).json(paymentResult);

  } catch (error) {
    console.error('Payment processing error:', error);
    res.status(500).json({ 
      error: 'Payment processing failed',
      message: error.message 
    });
  }
}

// Square Payment Processing
async function processSquarePayment(paymentData, orderData) {
  try {
    const { sourceId, amount, currency = 'USD' } = paymentData;
    
    // Square API call would go here
    // For now, we'll simulate a successful payment
    const paymentResult = {
      success: true,
      transactionId: generateTransactionId(),
      amount: amount,
      currency: currency,
      method: 'square',
      timestamp: new Date().toISOString()
    };

    console.log('Square payment processed:', paymentResult);
    return paymentResult;

  } catch (error) {
    console.error('Square payment error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

// MoonPay Payment Processing
async function processMoonPayPayment(paymentData, orderData) {
  try {
    const { transactionId, amount, currency = 'USD' } = paymentData;
    
    // MoonPay API call would go here
    // For now, we'll simulate a successful payment
    const paymentResult = {
      success: true,
      transactionId: transactionId || generateTransactionId(),
      amount: amount,
      currency: currency,
      method: 'moonpay',
      timestamp: new Date().toISOString()
    };

    console.log('MoonPay payment processed:', paymentResult);
    return paymentResult;

  } catch (error) {
    console.error('MoonPay payment error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

// MoonPay Off-Ramp Processing
async function processMoonPayOffRamp(paymentData, orderData) {
  try {
    const { transactionId, amount, cryptoAmount, cryptoCurrency } = paymentData;
    
    // MoonPay Off-Ramp API call would go here
    // For now, we'll simulate a successful off-ramp
    const paymentResult = {
      success: true,
      transactionId: transactionId || generateTransactionId(),
      amount: amount,
      currency: 'USD',
      cryptoAmount: cryptoAmount,
      cryptoCurrency: cryptoCurrency,
      method: 'moonpay-offramp',
      timestamp: new Date().toISOString()
    };

    console.log('MoonPay Off-Ramp payment processed:', paymentResult);
    return paymentResult;

  } catch (error) {
    console.error('MoonPay Off-Ramp payment error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

// Handle Successful Payment
async function handleSuccessfulPayment(paymentResult, orderData) {
  const { customer, items, total, orderType } = orderData;
  
  console.log(`Payment successful for ${customer.email}: $${total}`);

  // Create order record
  const order = {
    id: generateOrderId(),
    customer: customer,
    items: items,
    total: total,
    payment: paymentResult,
    orderType: orderType,
    status: 'paid',
    createdAt: new Date().toISOString()
  };

  // Handle different order types
  switch (orderType) {
    case 'sneaker':
      await handleSneakerOrder(order);
      break;
      
    case 'subscription':
      await handleSubscriptionOrder(order);
      break;
      
    case 'service':
      await handleServiceOrder(order);
      break;
      
    case 'design-form':
      await handleDesignFormOrder(order);
      break;
      
    case 'invoice':
      await handleInvoiceOrder(order);
      break;
  }

  // Send confirmation email
  await sendOrderConfirmationEmail(order);
}

// Handle Sneaker Order
async function handleSneakerOrder(order) {
  console.log('Processing sneaker order:', order.id);
  
  // Update inventory
  for (const item of order.items) {
    await updateInventory(item.productId, item.quantity);
  }
  
  // Send order confirmation
  await sendSneakerOrderEmail(order);
}

// Handle Subscription Order
async function handleSubscriptionOrder(order) {
  console.log('Processing subscription order:', order.id);
  
  const subscription = {
    id: generateSubscriptionId(),
    customer: order.customer,
    plan: order.items[0].subscriptionType,
    monthlyPrice: order.items[0].monthlyPrice,
    trialDays: order.items[0].trialDays,
    status: 'active',
    startDate: new Date().toISOString(),
    nextBillingDate: calculateNextBillingDate(order.items[0].trialDays)
  };
  
  // Grant course access
  await grantCourseAccess(order.customer, subscription);
  
  // Send welcome email
  await sendSubscriptionWelcomeEmail(order.customer, subscription);
  
  // Schedule trial reminder if applicable
  if (subscription.trialDays) {
    await scheduleTrialReminder(order.customer, subscription);
  }
}

// Handle Service Order
async function handleServiceOrder(order) {
  console.log('Processing service order:', order.id);
  
  // Send service confirmation
  await sendServiceOrderEmail(order);
}

// Handle Design Form Order
async function handleDesignFormOrder(order) {
  console.log('Processing design form order:', order.id);
  
  // Process design form submission
  const formData = order.formData;
  
  // Send design consultation email
  await sendDesignConsultationEmail(order.customer, formData);
  
  // Send notification to admin
  await sendDesignFormNotification(formData);
}

// Handle Invoice Order
async function handleInvoiceOrder(order) {
  console.log('Processing invoice order:', order.id);
  
  // Generate invoice PDF
  const invoicePdf = await generateInvoicePDF(order);
  
  // Send invoice to customer
  await sendInvoiceEmail(order.customer, order, invoicePdf);
  
  // Send payment confirmation
  await sendInvoicePaymentConfirmation(order);
}

// Helper Functions
function generateTransactionId() {
  return 'txn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function generateOrderId() {
  return 'ord_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function generateSubscriptionId() {
  return 'sub_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function calculateNextBillingDate(trialDays) {
  const nextBilling = new Date();
  nextBilling.setDate(nextBilling.getDate() + (trialDays || 30));
  return nextBilling.toISOString();
}

async function updateInventory(productId, quantity) {
  console.log(`Updating inventory: Product ${productId}, Quantity: ${quantity}`);
  // Inventory update logic would go here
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

async function sendOrderConfirmationEmail(order) {
  const emailData = {
    to: order.customer.email,
    template: 'order-confirmation',
    data: {
      name: order.customer.name,
      orderId: order.id,
      total: order.total,
      items: order.items,
      orderType: order.orderType
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendSneakerOrderEmail(order) {
  const emailData = {
    to: order.customer.email,
    template: 'sneaker-order',
    data: {
      name: order.customer.name,
      orderId: order.id,
      items: order.items,
      total: order.total
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendSubscriptionWelcomeEmail(customer, subscription) {
  const emailData = {
    to: customer.email,
    template: 'subscription-welcome',
    data: {
      name: customer.name,
      plan: subscription.plan,
      monthlyPrice: subscription.monthlyPrice,
      trialDays: subscription.trialDays,
      loginUrl: process.env.SYSTEME_LOGIN_URL,
      courseUrl: process.env.SYSTEME_COURSE_URL
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendServiceOrderEmail(order) {
  const emailData = {
    to: order.customer.email,
    template: 'service-order',
    data: {
      name: order.customer.name,
      orderId: order.id,
      service: order.items[0].name,
      total: order.total
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendDesignConsultationEmail(customer, formData) {
  const emailData = {
    to: customer.email,
    template: 'design-consultation',
    data: {
      name: customer.name,
      formData: formData
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendDesignFormNotification(formData) {
  const emailData = {
    to: 'customsneakerschool@gmail.com',
    template: 'design-form-notification',
    data: {
      formData: formData,
      timestamp: new Date().toISOString()
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function generateInvoicePDF(order) {
  // PDF generation logic would go here
  console.log('Generating invoice PDF for order:', order.id);
  return 'invoice.pdf';
}

async function sendInvoiceEmail(customer, order, invoicePdf) {
  const emailData = {
    to: customer.email,
    template: 'invoice-payment',
    data: {
      name: customer.name,
      orderId: order.id,
      total: order.total,
      invoicePdf: invoicePdf
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function sendInvoicePaymentConfirmation(order) {
  const emailData = {
    to: order.customer.email,
    template: 'invoice-payment-confirmation',
    data: {
      name: order.customer.name,
      orderId: order.id,
      total: order.total
    }
  };
  
  await sendToSystemeAPI('emails/send', emailData);
}

async function scheduleTrialReminder(customer, subscription) {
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