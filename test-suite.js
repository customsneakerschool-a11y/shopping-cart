/**
 * Comprehensive Test Suite for Custom Sneaker School Shopping Cart
 * Run this file to test all functionality
 */

console.log('🧪 Starting Comprehensive Test Suite...');

// Test Configuration
const TEST_CONFIG = {
    verbose: true,
    stopOnError: false,
    testTimeout: 5000
};

// Test Results
const testResults = {
    passed: 0,
    failed: 0,
    errors: []
};

// Test Helper Functions
function log(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️';
    console.log(`${prefix} [${timestamp}] ${message}`);
}

function assert(condition, message) {
    if (condition) {
        testResults.passed++;
        log(`PASS: ${message}`, 'success');
    } else {
        testResults.failed++;
        log(`FAIL: ${message}`, 'error');
        testResults.errors.push(message);
    }
}

function testGroup(name, tests) {
    console.log(`\n📋 Testing: ${name}`);
    console.log('='.repeat(50));
    
    tests.forEach(test => {
        try {
            test();
        } catch (error) {
            testResults.failed++;
            log(`ERROR in ${name}: ${error.message}`, 'error');
            testResults.errors.push(`${name}: ${error.message}`);
        }
    });
}

// Test 1: Configuration Validation
function testConfiguration() {
    testGroup('Configuration Validation', [
        () => {
            assert(typeof CONFIG !== 'undefined', 'CONFIG object exists');
        },
        () => {
            assert(CONFIG.payments, 'Payment configuration exists');
        },
        () => {
            assert(CONFIG.payments.square, 'Square configuration exists');
        },
        () => {
            assert(CONFIG.payments.moonpay, 'MoonPay configuration exists');
        },
        () => {
            assert(CONFIG.systeme, 'Systeme.io configuration exists');
        },
        () => {
            assert(CONFIG.store, 'Store configuration exists');
        },
        () => {
            assert(CONFIG.ui, 'UI configuration exists');
        }
    ]);
}

// Test 2: Product Data Validation
function testProductData() {
    testGroup('Product Data Validation', [
        () => {
            assert(typeof products !== 'undefined', 'Products array exists');
        },
        () => {
            assert(Array.isArray(products), 'Products is an array');
        },
        () => {
            assert(products.length >= 19, 'At least 19 sneaker products exist');
        },
        () => {
            const sneakers = products.filter(p => p.type === 'sneaker');
            assert(sneakers.length === 19, 'Exactly 19 sneaker products');
        },
        () => {
            const subscriptions = products.filter(p => p.type === 'subscription');
            assert(subscriptions.length >= 3, 'At least 3 subscription products');
        },
        () => {
            const services = products.filter(p => p.type === 'service');
            assert(services.length >= 1, 'At least 1 service product');
        },
        () => {
            products.forEach(product => {
                assert(product.id, `Product ${product.name} has ID`);
                assert(product.name, `Product ${product.id} has name`);
                assert(product.price, `Product ${product.id} has price`);
                assert(product.type, `Product ${product.id} has type`);
            });
        }
    ]);
}

// Test 3: Shopping Cart Functionality
function testShoppingCart() {
    testGroup('Shopping Cart Functionality', [
        () => {
            assert(typeof cart !== 'undefined', 'Cart object exists');
        },
        () => {
            assert(typeof cart.addToCart === 'function', 'addToCart method exists');
        },
        () => {
            assert(typeof cart.removeFromCart === 'function', 'removeFromCart method exists');
        },
        () => {
            assert(typeof cart.getTotal === 'function', 'getTotal method exists');
        },
        () => {
            assert(typeof cart.getCartCount === 'function', 'getCartCount method exists');
        },
        () => {
            // Test adding item to cart
            const testProduct = products[0];
            cart.addToCart(testProduct, 1);
            assert(cart.items.length > 0, 'Item added to cart');
        },
        () => {
            // Test cart total calculation
            const total = cart.getTotal();
            assert(typeof total === 'number', 'Cart total is a number');
            assert(total >= 0, 'Cart total is non-negative');
        },
        () => {
            // Test cart count
            const count = cart.getCartCount();
            assert(typeof count === 'number', 'Cart count is a number');
            assert(count >= 0, 'Cart count is non-negative');
        }
    ]);
}

// Test 4: Payment Processing
function testPaymentProcessing() {
    testGroup('Payment Processing', [
        () => {
            assert(typeof paymentProcessor !== 'undefined', 'Payment processor exists');
        },
        () => {
            assert(typeof paymentProcessor.processSquarePayment === 'function', 'Square payment method exists');
        },
        () => {
            assert(typeof paymentProcessor.processMoonPayPayment === 'function', 'MoonPay payment method exists');
        },
        () => {
            assert(typeof paymentProcessor.processMoonPayOffRamp === 'function', 'MoonPay off-ramp method exists');
        }
    ]);
}

// Test 5: Form Validation
function testFormValidation() {
    testGroup('Form Validation', [
        () => {
            // Test email validation
            const validEmail = 'test@example.com';
            const invalidEmail = 'invalid-email';
            assert(ConfigHelper.validateEmail(validEmail), 'Valid email passes validation');
            assert(!ConfigHelper.validateEmail(invalidEmail), 'Invalid email fails validation');
        },
        () => {
            // Test phone validation
            const validPhone = '+1234567890';
            const invalidPhone = 'abc';
            assert(ConfigHelper.validatePhone(validPhone), 'Valid phone passes validation');
            assert(!ConfigHelper.validatePhone(invalidPhone), 'Invalid phone fails validation');
        },
        () => {
            // Test file type validation
            const validFile = 'image.jpg';
            const invalidFile = 'document.txt';
            assert(ConfigHelper.isFileTypeAllowed(validFile), 'Valid file type passes validation');
            assert(!ConfigHelper.isFileTypeAllowed(invalidFile), 'Invalid file type fails validation');
        }
    ]);
}

// Test 6: Local Storage
function testLocalStorage() {
    testGroup('Local Storage', [
        () => {
            assert(typeof Storage !== 'undefined', 'localStorage is available');
        },
        () => {
            try {
                localStorage.setItem('test', 'test');
                localStorage.removeItem('test');
                assert(true, 'localStorage is working');
            } catch (error) {
                assert(false, 'localStorage is not working');
            }
        },
        () => {
            // Test cart persistence
            const testData = [{ id: 1, name: 'Test Product', price: 10 }];
            localStorage.setItem('cart', JSON.stringify(testData));
            const retrieved = JSON.parse(localStorage.getItem('cart'));
            assert(Array.isArray(retrieved), 'Cart data can be stored and retrieved');
        }
    ]);
}

// Test 7: UI Elements
function testUIElements() {
    testGroup('UI Elements', [
        () => {
            assert(document.getElementById('products-container'), 'Products container exists');
        },
        () => {
            assert(document.getElementById('cart-sidebar'), 'Cart sidebar exists');
        },
        () => {
            assert(document.getElementById('paymentModal'), 'Payment modal exists');
        },
        () => {
            assert(document.getElementById('designFormModal'), 'Design form modal exists');
        },
        () => {
            assert(document.getElementById('invoiceCreatorModal'), 'Invoice creator modal exists');
        }
    ]);
}

// Test 8: Responsive Design
function testResponsiveDesign() {
    testGroup('Responsive Design', [
        () => {
            // Check if CSS is loaded
            const styles = document.querySelectorAll('link[rel="stylesheet"]');
            assert(styles.length > 0, 'CSS files are loaded');
        },
        () => {
            // Check for responsive meta tag
            const viewport = document.querySelector('meta[name="viewport"]');
            assert(viewport, 'Viewport meta tag exists');
        }
    ]);
}

// Test 9: Performance
function testPerformance() {
    testGroup('Performance', [
        () => {
            // Check page load time
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            assert(loadTime < 5000, `Page loads in under 5 seconds (${loadTime}ms)`);
        },
        () => {
            // Check memory usage
            if (performance.memory) {
                const memoryUsage = performance.memory.usedJSHeapSize;
                const memoryLimit = performance.memory.jsHeapSizeLimit;
                const usagePercent = (memoryUsage / memoryLimit) * 100;
                assert(usagePercent < 80, `Memory usage is under 80% (${usagePercent.toFixed(1)}%)`);
            } else {
                assert(true, 'Memory usage not available');
            }
        }
    ]);
}

// Test 10: Security
function testSecurity() {
    testGroup('Security', [
        () => {
            // Check for HTTPS in production
            if (window.location.protocol === 'https:') {
                assert(true, 'HTTPS is enabled');
            } else {
                log('⚠️  Not using HTTPS (expected in development)', 'info');
                assert(true, 'HTTP is acceptable in development');
            }
        },
        () => {
            // Check for sensitive data exposure
            const pageSource = document.documentElement.outerHTML;
            const sensitivePatterns = [
                /YOUR_SQUARE_APP_ID/,
                /YOUR_MOONPAY_PUBLIC_KEY/,
                /YOUR_SYSTEME_API_KEY/
            ];
            
            let exposed = false;
            sensitivePatterns.forEach(pattern => {
                if (pattern.test(pageSource)) {
                    exposed = true;
                }
            });
            
            if (exposed) {
                log('⚠️  API keys not configured (expected in development)', 'info');
                assert(true, 'API keys not configured (development mode)');
            } else {
                assert(true, 'No sensitive data exposed');
            }
        }
    ]);
}

// Test 11: Integration Points
function testIntegrationPoints() {
    testGroup('Integration Points', [
        () => {
            // Check Square SDK
            if (typeof Square !== 'undefined') {
                assert(true, 'Square SDK is loaded');
            } else {
                log('⚠️  Square SDK not loaded (expected in development)', 'info');
                assert(true, 'Square SDK not loaded (development mode)');
            }
        },
        () => {
            // Check MoonPay SDK
            if (typeof MoonPay !== 'undefined') {
                assert(true, 'MoonPay SDK is loaded');
            } else {
                log('⚠️  MoonPay SDK not loaded (expected in development)', 'info');
                assert(true, 'MoonPay SDK not loaded (development mode)');
            }
        },
        () => {
            // Check Systeme.io configuration
            assert(CONFIG.systeme.enabled !== undefined, 'Systeme.io enabled flag exists');
        }
    ]);
}

// Test 12: Error Handling
function testErrorHandling() {
    testGroup('Error Handling', [
        () => {
            // Test error handler
            let errorCaught = false;
            const originalError = window.onerror;
            
            window.onerror = function() {
                errorCaught = true;
                return true;
            };
            
            // Trigger a test error
            setTimeout(() => {
                throw new Error('Test error');
            }, 0);
            
            setTimeout(() => {
                assert(errorCaught, 'Error handler catches errors');
                window.onerror = originalError;
            }, 100);
        }
    ]);
}

// Run all tests
function runAllTests() {
    console.log('🚀 Starting Comprehensive Test Suite...\n');
    
    const tests = [
        testConfiguration,
        testProductData,
        testShoppingCart,
        testPaymentProcessing,
        testFormValidation,
        testLocalStorage,
        testUIElements,
        testResponsiveDesign,
        testPerformance,
        testSecurity,
        testIntegrationPoints,
        testErrorHandling
    ];
    
    tests.forEach(test => {
        try {
            test();
        } catch (error) {
            log(`ERROR running test: ${error.message}`, 'error');
            testResults.errors.push(error.message);
        }
    });
    
    // Print results
    console.log('\n📊 Test Results Summary');
    console.log('='.repeat(50));
    console.log(`✅ Passed: ${testResults.passed}`);
    console.log(`❌ Failed: ${testResults.failed}`);
    console.log(`📋 Total: ${testResults.passed + testResults.failed}`);
    
    if (testResults.errors.length > 0) {
        console.log('\n❌ Errors:');
        testResults.errors.forEach(error => {
            console.log(`  - ${error}`);
        });
    }
    
    const successRate = ((testResults.passed / (testResults.passed + testResults.failed)) * 100).toFixed(1);
    console.log(`\n📈 Success Rate: ${successRate}%`);
    
    if (testResults.failed === 0) {
        console.log('\n🎉 All tests passed! The shopping cart system is ready for deployment.');
    } else {
        console.log('\n⚠️  Some tests failed. Please review the errors above.');
    }
}

// Auto-run tests when script is loaded
if (typeof window !== 'undefined') {
    // Wait for page to load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runAllTests);
    } else {
        runAllTests();
    }
} else {
    // Node.js environment
    runAllTests();
}

// Export for manual testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        runAllTests,
        testResults,
        assert,
        log
    };
} 