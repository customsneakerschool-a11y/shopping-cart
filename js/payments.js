// Enhanced Payment Processing Class with MoonPay Off-Ramp Integration
class PaymentProcessor {
    constructor() {
        this.squareApplicationId = CONFIG.payments.square.applicationId;
        this.squareLocationId = CONFIG.payments.square.locationId;
        this.moonpayPublicKey = CONFIG.payments.moonpay.publicKey;
        this.moonpayWalletAddress = CONFIG.payments.moonpay.walletAddress;
        this.initializeSquare();
        this.initializeMoonPay();
    }

    // Initialize Square Web Payments SDK
    initializeSquare() {
        if (typeof Square !== 'undefined' && this.squareApplicationId !== 'YOUR_SQUARE_APPLICATION_ID') {
            this.square = Square.payments(this.squareApplicationId, this.squareLocationId);
        }
    }

    // Initialize MoonPay SDK
    initializeMoonPay() {
        if (typeof MoonPay !== 'undefined' && this.moonpayPublicKey !== 'YOUR_MOONPAY_PUBLIC_KEY') {
            this.moonpay = MoonPay;
        }
    }

    // Show payment modal
    showPaymentModal() {
        const modal = document.getElementById('paymentModal');
        const orderItems = document.getElementById('orderItems');
        const orderTotal = document.getElementById('orderTotal');
        
        if (!modal || !orderItems || !orderTotal) return;

        // Populate order summary
        const cartItems = cart.getCartItems();
        const total = cart.getTotal();

        orderItems.innerHTML = cartItems.map(item => `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');

        orderTotal.textContent = `$${total.toFixed(2)}`;

        // Show modal
        modal.classList.add('show');
    }

    // Hide payment modal
    hidePaymentModal() {
        const modal = document.getElementById('paymentModal');
        if (modal) {
            modal.classList.remove('show');
        }
    }

    // Process Square payment
    async processSquarePayment() {
        try {
            this.showLoading(true);

            if (!this.square) {
                throw new Error('Square SDK not initialized. Please check your configuration.');
            }

            // Create payment request
            const paymentRequest = {
                countryCode: CONFIG.payments.square.countryCode,
                currencyCode: CONFIG.payments.square.currencyCode,
                total: {
                    amount: Math.round(cart.getTotal() * 100), // Convert to cents
                    currencyCode: CONFIG.payments.square.currencyCode
                }
            };

            // Create card payment method
            const card = await this.square.card({
                style: {
                    '.input-container': {
                        borderColor: '#E0E0E0'
                    },
                    '.input-container.is-focus': {
                        borderColor: '#006AFF'
                    },
                    '.input-container.is-error': {
                        borderColor: '#FF0000'
                    }
                }
            });

            // Attach card to DOM
            await card.attach('#card-container');

            // Create payment
            const result = await card.tokenize();
            
            if (result.status === 'OK') {
                // Send token to your server for processing
                await this.sendPaymentToServer('square', {
                    token: result.token,
                    amount: cart.getTotal(),
                    items: cart.getCartItems()
                });

                this.showSuccess('Payment processed successfully!');
                cart.clearCart();
                this.hidePaymentModal();
            } else {
                throw new Error('Payment tokenization failed');
            }

        } catch (error) {
            console.error('Square payment error:', error);
            this.showError('Payment failed: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    // Process MoonPay payment (On-Ramp)
    async processMoonPayPayment() {
        try {
            this.showLoading(true);

            if (!this.moonpay) {
                throw new Error('MoonPay SDK not initialized. Please check your configuration.');
            }

            const total = cart.getTotal();
            const cartItems = cart.getCartItems();

            // Create MoonPay on-ramp configuration
            const moonpayConfig = {
                publicKey: this.moonpayPublicKey,
                walletAddress: this.moonpayWalletAddress,
                currencyCode: CONFIG.payments.moonpay.defaultCurrencyCode,
                baseCurrencyAmount: total,
                baseCurrencyCode: 'USD',
                supportedCurrencyCodes: CONFIG.payments.moonpay.supportedCurrencies,
                environment: CONFIG.payments.moonpay.environment,
                theme: {
                    primaryColor: CONFIG.ui.theme.primaryColor,
                    secondaryColor: CONFIG.ui.theme.secondaryColor
                }
            };

            // Launch MoonPay on-ramp widget
            const moonpayWidget = this.moonpay.createWidget({
                ...moonpayConfig,
                onComplete: async (data) => {
                    try {
                        await this.sendPaymentToServer('moonpay', {
                            transactionId: data.transactionId,
                            amount: total,
                            currency: data.currencyCode,
                            items: cartItems
                        });

                        this.showSuccess('Crypto payment processed successfully!');
                        cart.clearCart();
                        this.hidePaymentModal();
                    } catch (error) {
                        this.showError('Payment processing failed: ' + error.message);
                    }
                },
                onError: (error) => {
                    this.showError('MoonPay error: ' + error.message);
                }
            });

            moonpayWidget.mount('#moonpay-container');

        } catch (error) {
            console.error('MoonPay payment error:', error);
            this.showError('Payment failed: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    // Process MoonPay Off-Ramp (Sell Crypto)
    async processMoonPayOffRamp() {
        try {
            this.showLoading(true);

            if (!this.moonpay) {
                throw new Error('MoonPay SDK not initialized. Please check your configuration.');
            }

            const total = cart.getTotal();
            const cartItems = cart.getCartItems();

            // Create MoonPay off-ramp configuration
            const moonpayOffRampConfig = {
                publicKey: this.moonpayPublicKey,
                walletAddress: this.moonpayWalletAddress,
                currencyCode: CONFIG.payments.moonpay.defaultCurrencyCode,
                baseCurrencyAmount: total,
                baseCurrencyCode: 'USD',
                supportedCurrencyCodes: CONFIG.payments.moonpay.supportedCurrencies,
                environment: CONFIG.payments.moonpay.environment,
                theme: {
                    primaryColor: CONFIG.ui.theme.primaryColor,
                    secondaryColor: CONFIG.ui.theme.secondaryColor
                }
            };

            // Launch MoonPay off-ramp widget
            const moonpayOffRampWidget = this.moonpay.createSellWidget({
                ...moonpayOffRampConfig,
                onComplete: async (data) => {
                    try {
                        await this.sendPaymentToServer('moonpay-offramp', {
                            transactionId: data.transactionId,
                            amount: total,
                            currency: data.currencyCode,
                            items: cartItems,
                            cryptoAmount: data.cryptoAmount,
                            fiatAmount: data.fiatAmount
                        });

                        this.showSuccess('Crypto sale completed successfully!');
                        cart.clearCart();
                        this.hidePaymentModal();
                    } catch (error) {
                        this.showError('Payment processing failed: ' + error.message);
                    }
                },
                onError: (error) => {
                    this.showError('MoonPay off-ramp error: ' + error.message);
                }
            });

            moonpayOffRampWidget.mount('#moonpay-offramp-container');

        } catch (error) {
            console.error('MoonPay off-ramp error:', error);
            this.showError('Payment failed: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    // Process subscription payment
    async processSubscriptionPayment(userData, subscriptionData) {
        try {
            this.showLoading(true);

            // Create subscription in cart system
            const subscription = cart.createSubscription(userData, subscriptionData);

            // Process payment based on selected method
            if (subscriptionData.paymentMethod === 'square') {
                await this.processSquareSubscriptionPayment(subscription);
            } else if (subscriptionData.paymentMethod === 'moonpay') {
                await this.processMoonPaySubscriptionPayment(subscription);
            }

            this.showSuccess('Subscription created successfully!');
            cart.clearCart();

        } catch (error) {
            console.error('Subscription payment error:', error);
            this.showError('Subscription failed: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    // Process design form payment
    async processDesignFormPayment(formData) {
        try {
            this.showLoading(true);

            // Create design form submission
            const form = cart.createDesignForm(formData);

            // Process payment
            await this.sendPaymentToServer('design-form', {
                formId: form.id,
                amount: 19.99,
                formData: formData
            });

            // Send form to email
            await this.sendDesignFormEmail(formData);

            this.showSuccess('Design consultation payment processed!');
            cart.clearCart();

        } catch (error) {
            console.error('Design form payment error:', error);
            this.showError('Payment failed: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    // Process invoice payment
    async processInvoicePayment(invoiceData) {
        try {
            this.showLoading(true);

            // Create invoice
            const invoice = cart.createInvoice(invoiceData);

            // Generate payment link
            const paymentLink = await this.generatePaymentLink(invoice);

            // Send invoice email
            await this.sendInvoiceEmail(invoice, paymentLink);

            this.showSuccess('Invoice created and sent successfully!');

        } catch (error) {
            console.error('Invoice payment error:', error);
            this.showError('Invoice creation failed: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    // Send payment to server
    async sendPaymentToServer(paymentMethod, paymentData) {
        const orderId = this.generateOrderId();
        
        const paymentRequest = {
            orderId: orderId,
            paymentMethod: paymentMethod,
            amount: paymentData.amount,
            currency: 'USD',
            items: paymentData.items,
            timestamp: new Date().toISOString(),
            ...paymentData
        };

        // Send to your server endpoint
        const response = await fetch('/api/payments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(paymentRequest)
        });

        if (!response.ok) {
            throw new Error('Payment processing failed');
        }

        return await response.json();
    }

    // Generate order ID
    generateOrderId() {
        return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // Generate payment link for invoices
    async generatePaymentLink(invoice) {
        const paymentData = {
            invoiceId: invoice.id,
            amount: invoice.total,
            currency: 'USD',
            description: `Invoice ${invoice.invoiceNumber}`
        };

        // Generate Square payment link
        if (this.square) {
            return await this.generateSquarePaymentLink(paymentData);
        }

        // Generate MoonPay payment link
        if (this.moonpay) {
            return await this.generateMoonPayPaymentLink(paymentData);
        }

        throw new Error('No payment gateway configured');
    }

    // Generate Square payment link
    async generateSquarePaymentLink(paymentData) {
        // Implementation for Square payment link generation
        return `https://square.link/1/${this.squareApplicationId}?amount=${paymentData.amount * 100}&currency=${paymentData.currency}`;
    }

    // Generate MoonPay payment link
    async generateMoonPayPaymentLink(paymentData) {
        const moonpayUrl = `https://buy.moonpay.com/?apiKey=${this.moonpayPublicKey}&currencyCode=eth&baseCurrencyAmount=${paymentData.amount}&baseCurrencyCode=usd`;
        return moonpayUrl;
    }

    // Send design form email
    async sendDesignFormEmail(formData) {
        const emailData = {
            to: 'customsneakerschool@gmail.com',
            subject: 'New Design Consultation Request',
            template: 'design-form-email',
            data: {
                formData: formData,
                submittedAt: new Date().toISOString()
            }
        };

        await this.sendToSystemeWebhook('email', emailData);
    }

    // Send invoice email
    async sendInvoiceEmail(invoice, paymentLink) {
        const emailData = {
            to: invoice.data.clientEmail,
            subject: `Invoice ${invoice.invoiceNumber} - Custom Sneaker School`,
            template: 'invoice-email',
            data: {
                invoice: invoice,
                paymentLink: paymentLink
            }
        };

        await this.sendToSystemeWebhook('email', emailData);
    }

    // Send to Systeme.io webhook
    async sendToSystemeWebhook(type, data) {
        try {
            const webhookUrl = CONFIG.systeme.webhookUrl;
            if (!webhookUrl) return;

            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${CONFIG.systeme.apiKey}`
                },
                body: JSON.stringify({
                    type: type,
                    data: data,
                    timestamp: new Date().toISOString()
                })
            });

            if (!response.ok) {
                console.error('Webhook failed:', response.statusText);
            }
        } catch (error) {
            console.error('Webhook error:', error);
        }
    }

    // Show loading spinner
    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.style.display = show ? 'flex' : 'none';
        }
    }

    // Show success message
    showSuccess(message) {
        this.showNotification(message, 'success');
    }

    // Show error message
    showError(message) {
        this.showNotification(message, 'error');
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
}

// Initialize payment processor
const paymentProcessor = new PaymentProcessor();

// Global payment functions
function showPaymentModal() {
    paymentProcessor.showPaymentModal();
}

function hidePaymentModal() {
    paymentProcessor.hidePaymentModal();
}

function processSquarePayment() {
    paymentProcessor.processSquarePayment();
}

function processMoonPayPayment() {
    paymentProcessor.processMoonPayPayment();
}

function processMoonPayOffRamp() {
    paymentProcessor.processMoonPayOffRamp();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PaymentProcessor;
} 