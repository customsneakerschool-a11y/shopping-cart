// Enhanced Main Application Logic
class ShoppingCartApp {
    constructor() {
        this.currentProducts = [];
        this.filteredProducts = [];
        this.currentCategory = '';
        this.currentSort = 'name';
        this.initializeApp();
    }

    // Initialize the application
    initializeApp() {
        this.loadProducts();
        this.setupEventListeners();
        this.renderProducts();
        this.setupCartSidebar();
        this.setupModals();
        this.setupFormHandlers();
        this.setupAdminFunctionality();
    }

    // Load products from the products.js file
    loadProducts() {
        this.currentProducts = products;
        this.filteredProducts = [...this.currentProducts];
    }

    // Setup event listeners
    setupEventListeners() {
        // Category filter
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.currentCategory = e.target.value;
                this.filterProducts();
            });
        }

        // Sort filter
        const sortFilter = document.getElementById('sortFilter');
        if (sortFilter) {
            sortFilter.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.sortProducts();
            });
        }

        // Cart icon
        const cartIcon = document.getElementById('cartIcon');
        if (cartIcon) {
            cartIcon.addEventListener('click', () => {
                this.toggleCartSidebar();
            });
        }

        // Close cart button
        const closeCart = document.getElementById('closeCart');
        if (closeCart) {
            closeCart.addEventListener('click', () => {
                this.toggleCartSidebar();
            });
        }

        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                cart.processCheckout();
            });
        }
    }

    // Setup cart sidebar
    setupCartSidebar() {
        // Close cart when clicking outside
        document.addEventListener('click', (e) => {
            const cartSidebar = document.getElementById('cartSidebar');
            const cartIcon = document.getElementById('cartIcon');
            
            if (cartSidebar && !cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
                cartSidebar.classList.remove('open');
            }
        });
    }

    // Setup modals
    setupModals() {
        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('show');
            }
        });

        // Close modal buttons
        const closeButtons = document.querySelectorAll('.close-modal');
        closeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const modal = button.closest('.modal');
                if (modal) {
                    modal.classList.remove('show');
                }
            });
        });

        // Specific modal close buttons
        this.setupSpecificModalCloseButtons();
    }

    // Setup specific modal close buttons
    setupSpecificModalCloseButtons() {
        const modalCloseButtons = {
            'closeSneakerModal': 'sneakerCheckoutModal',
            'closeSubscriptionModal': 'subscriptionCheckoutModal',
            'closeServiceModal': 'serviceCheckoutModal',
            'closeDesignModal': 'designFormModal',
            'closeInvoiceModal': 'invoiceCreatorModal',
            'closeImageModal': 'imageZoomModal'
        };

        Object.entries(modalCloseButtons).forEach(([buttonId, modalId]) => {
            const button = document.getElementById(buttonId);
            const modal = document.getElementById(modalId);
            
            if (button && modal) {
                button.addEventListener('click', () => {
                    modal.classList.remove('show');
                });
            }
        });
    }

    // Setup form handlers
    setupFormHandlers() {
        // Design form submission
        const designForm = document.getElementById('designForm');
        if (designForm) {
            designForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleDesignFormSubmission();
            });
        }

        // Invoice form submission
        const invoiceForm = document.getElementById('invoiceForm');
        if (invoiceForm) {
            invoiceForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleInvoiceFormSubmission();
            });
        }

        // Subscription form submission
        const subscriptionForm = document.getElementById('subscriptionForm');
        if (subscriptionForm) {
            subscriptionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubscriptionFormSubmission();
            });
        }

        // Setup dynamic form elements
        this.setupDynamicFormElements();
    }

    // Setup dynamic form elements
    setupDynamicFormElements() {
        // Gender selection for design form
        const sneakerGender = document.getElementById('sneakerGender');
        const sneakerSize = document.getElementById('sneakerSize');
        
        if (sneakerGender && sneakerSize) {
            sneakerGender.addEventListener('change', () => {
                this.updateSizeOptions();
            });
        }

        // Budget range population
        this.populateBudgetRanges();
    }

    // Update size options based on gender selection
    updateSizeOptions() {
        const sneakerGender = document.getElementById('sneakerGender');
        const sneakerSize = document.getElementById('sneakerSize');
        
        if (!sneakerGender || !sneakerSize) return;

        const gender = sneakerGender.value;
        const sizes = ConfigHelper.getSneakerSizes(gender);
        
        sneakerSize.innerHTML = '<option value="">Select Size</option>';
        sizes.forEach(size => {
            const option = document.createElement('option');
            option.value = size;
            option.textContent = size;
            sneakerSize.appendChild(option);
        });
    }

    // Populate budget ranges
    populateBudgetRanges() {
        const budgetRange = document.getElementById('budgetRange');
        if (!budgetRange) return;

        const adultRanges = ConfigHelper.getBudgetRanges('adult');
        const childRanges = ConfigHelper.getBudgetRanges('child');
        
        budgetRange.innerHTML = '<option value="">Select Budget Range</option>';
        
        // Add adult ranges
        const adultGroup = document.createElement('optgroup');
        adultGroup.label = 'Adult Sizes';
        adultRanges.forEach(range => {
            const option = document.createElement('option');
            option.value = `${range.min}-${range.max}`;
            option.textContent = range.label;
            adultGroup.appendChild(option);
        });
        budgetRange.appendChild(adultGroup);
        
        // Add child ranges
        const childGroup = document.createElement('optgroup');
        childGroup.label = 'Child Sizes';
        childRanges.forEach(range => {
            const option = document.createElement('option');
            option.value = `${range.min}-${range.max}`;
            option.textContent = range.label;
            childGroup.appendChild(option);
        });
        budgetRange.appendChild(childGroup);
    }

    // Filter products
    filterProducts() {
        if (this.currentCategory) {
            this.filteredProducts = this.currentProducts.filter(product => 
                product.category === this.currentCategory
            );
        } else {
            this.filteredProducts = [...this.currentProducts];
        }
        this.sortProducts();
        this.renderProducts();
    }

    // Sort products
    sortProducts() {
        switch (this.currentSort) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
            default:
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
    }

    // Render products
    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        productsGrid.innerHTML = this.filteredProducts.map(product => {
            return this.createProductCard(product);
        }).join('');
    }

    // Create product card
    createProductCard(product) {
        let cardHTML = `
            <div class="product-card fade-in">
                <div class="product-image" onclick="app.showImageZoom('${product.conceptImage || product.image}')">
                    ${product.image}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
        `;

        // Add subscription info for courses
        if (product.type === 'subscription') {
            if (product.subscriptionType === 'trial') {
                cardHTML += `<div class="subscription-info">7-Day Trial → $${product.monthlyPrice}/month</div>`;
            } else if (product.subscriptionType === 'vip') {
                cardHTML += `<div class="subscription-info">VIP Access - $${product.monthlyPrice}/month</div>`;
            } else {
                cardHTML += `<div class="subscription-info">Monthly Access - $${product.monthlyPrice}/month</div>`;
            }
        }

        // Add size selection for sneakers
        if (product.type === 'sneaker') {
            cardHTML += `<div class="concept-badge">1 of 1 Concept</div>`;
        }

        cardHTML += `
                    <div class="product-actions">
        `;

        // Different buttons based on product type
        if (product.type === 'sneaker') {
            cardHTML += `
                <button class="add-to-cart-btn" onclick="app.addSneakerToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="view-details-btn" onclick="app.showImageZoom('${product.conceptImage}')">
                    <i class="fas fa-eye"></i> View Design
                </button>
            `;
        } else if (product.type === 'subscription') {
            cardHTML += `
                <button class="add-to-cart-btn" onclick="app.addSubscriptionToCart(${product.id})">
                    <i class="fas fa-graduation-cap"></i> Enroll Now
                </button>
            `;
        } else if (product.type === 'service') {
            cardHTML += `
                <button class="add-to-cart-btn" onclick="app.addServiceToCart(${product.id})">
                    <i class="fas fa-palette"></i> Get Consultation
                </button>
            `;
        }

        cardHTML += `
                    </div>
                </div>
            </div>
        `;

        return cardHTML;
    }

    // Add sneaker to cart with size selection
    addSneakerToCart(productId) {
        const product = this.currentProducts.find(p => p.id === productId);
        if (!product) return;

        this.showSizeSelectionModal(product);
    }

    // Add subscription to cart
    addSubscriptionToCart(productId) {
        const product = this.currentProducts.find(p => p.id === productId);
        if (!product) return;

        cart.addToCart(product, 1);
    }

    // Add service to cart
    addServiceToCart(productId) {
        const product = this.currentProducts.find(p => p.id === productId);
        if (!product) return;

        if (product.serviceType === 'digital-design') {
            this.showDesignFormModal();
        } else {
            cart.addToCart(product, 1);
        }
    }

    // Show size selection modal
    showSizeSelectionModal(product) {
        const modal = document.createElement('div');
        modal.className = 'size-selection-modal';
        modal.innerHTML = `
            <div class="size-selection-content">
                <div class="size-selection-header">
                    <h3>Select Size for ${product.name}</h3>
                    <button class="close-size-modal" onclick="app.closeSizeModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="size-options">
                    <div class="size-option-group">
                        <label>Gender</label>
                        <div class="gender-options">
                            <div class="gender-option" onclick="app.selectGender('male')">Male</div>
                            <div class="gender-option" onclick="app.selectGender('female')">Female</div>
                        </div>
                    </div>
                    <div class="size-option-group">
                        <label>Size (US)</label>
                        <select class="size-select" id="modalSizeSelect">
                            <option value="">Select Size</option>
                        </select>
                    </div>
                </div>
                <button class="add-to-cart-size-btn" onclick="app.addSneakerWithSize(${product.id})">
                    Add to Cart - $${product.price.toFixed(2)}
                </button>
            </div>
        `;

        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 10);
    }

    // Select gender in size modal
    selectGender(gender) {
        const genderOptions = document.querySelectorAll('.gender-option');
        genderOptions.forEach(option => option.classList.remove('selected'));
        event.target.classList.add('selected');
        
        // Update size options
        const sizes = ConfigHelper.getSneakerSizes(gender);
        const sizeSelect = document.getElementById('modalSizeSelect');
        sizeSelect.innerHTML = '<option value="">Select Size</option>';
        sizes.forEach(size => {
            const option = document.createElement('option');
            option.value = size;
            option.textContent = size;
            sizeSelect.appendChild(option);
        });
    }

    // Add sneaker with selected size
    addSneakerWithSize(productId) {
        const product = this.currentProducts.find(p => p.id === productId);
        const selectedGender = document.querySelector('.gender-option.selected');
        const selectedSize = document.getElementById('modalSizeSelect').value;

        if (!product || !selectedGender || !selectedSize) {
            this.showNotification('Please select both gender and size.', 'error');
            return;
        }

        const options = {
            size: selectedSize,
            gender: selectedGender.textContent.toLowerCase()
        };

        cart.addToCart(product, 1, options);
        this.closeSizeModal();
    }

    // Close size modal
    closeSizeModal() {
        const modal = document.querySelector('.size-selection-modal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    }

    // Show design form modal
    showDesignFormModal() {
        const modal = document.getElementById('designFormModal');
        if (modal) {
            modal.classList.add('show');
        }
    }

    // Show invoice creator modal
    showInvoiceCreatorModal() {
        const modal = document.getElementById('invoiceCreatorModal');
        if (modal) {
            modal.classList.add('show');
        }
    }

    // Show image zoom modal
    showImageZoom(imageSrc) {
        const modal = document.getElementById('imageZoomModal');
        const image = document.getElementById('zoomedImage');
        
        if (modal && image) {
            image.src = imageSrc;
            modal.classList.add('show');
        }
    }

    // Toggle cart sidebar
    toggleCartSidebar() {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar) {
            cartSidebar.classList.toggle('open');
        }
    }

    // Handle design form submission
    handleDesignFormSubmission() {
        const formData = this.collectDesignFormData();
        
        if (this.validateDesignForm(formData)) {
            // Add design consultation to cart
            const designProduct = this.currentProducts.find(p => p.serviceType === 'digital-design');
            if (designProduct) {
                cart.addToCart(designProduct, 1);
                this.closeModal('designFormModal');
                this.showNotification('Design consultation added to cart!', 'success');
            }
        }
    }

    // Collect design form data
    collectDesignFormData() {
        return {
            name: document.getElementById('designName').value,
            email: document.getElementById('designEmail').value,
            phone: document.getElementById('designPhone').value,
            sneakerBrand: document.getElementById('sneakerBrand').value,
            sneakerSize: document.getElementById('sneakerSize').value,
            sneakerGender: document.getElementById('sneakerGender').value,
            colorScheme: document.getElementById('colorScheme').value,
            designTheme: document.getElementById('designTheme').value,
            customText: document.getElementById('customText').value,
            fontStyle: document.getElementById('fontStyle').value,
            designStory: document.getElementById('designStory').value,
            detailLevel: document.getElementById('detailLevel').value,
            budgetRange: document.getElementById('budgetRange').value,
            additionalNotes: document.getElementById('additionalNotes').value,
            termsAgreement: document.getElementById('termsAgreement').checked,
            photoConsent: document.getElementById('photoConsent').checked,
            // File uploads would be handled separately
            inspirationImages: document.getElementById('inspirationImages').files,
            graphicsImages: document.getElementById('graphicsImages').files
        };
    }

    // Validate design form
    validateDesignForm(formData) {
        if (!formData.name || !formData.email || !formData.sneakerBrand || 
            !formData.sneakerSize || !formData.sneakerGender || !formData.termsAgreement) {
            this.showNotification('Please fill in all required fields.', 'error');
            return false;
        }

        if (!ConfigHelper.validateEmail(formData.email)) {
            this.showNotification('Please enter a valid email address.', 'error');
            return false;
        }

        return true;
    }

    // Handle invoice form submission
    handleInvoiceFormSubmission() {
        const formData = this.collectInvoiceFormData();
        
        if (this.validateInvoiceForm(formData)) {
            // Create invoice
            const invoice = cart.createInvoice(formData);
            this.closeModal('invoiceCreatorModal');
            this.showNotification('Invoice created successfully!', 'success');
        }
    }

    // Collect invoice form data
    collectInvoiceFormData() {
        const items = [];
        const invoiceItems = document.querySelectorAll('.invoice-item');
        
        invoiceItems.forEach(item => {
            const description = item.querySelector('.item-description').value;
            const quantity = parseInt(item.querySelector('.item-quantity').value);
            const price = parseFloat(item.querySelector('.item-price').value);
            
            if (description && quantity && price) {
                items.push({ description, quantity, price });
            }
        });

        return {
            clientName: document.getElementById('clientName').value,
            clientEmail: document.getElementById('clientEmail').value,
            clientAddress: document.getElementById('clientAddress').value,
            items: items,
            notes: document.getElementById('invoiceNotes').value,
            dueDate: document.getElementById('invoiceDueDate').value
        };
    }

    // Validate invoice form
    validateInvoiceForm(formData) {
        if (!formData.clientName || !formData.clientEmail || formData.items.length === 0) {
            this.showNotification('Please fill in all required fields and add at least one item.', 'error');
            return false;
        }

        if (!ConfigHelper.validateEmail(formData.clientEmail)) {
            this.showNotification('Please enter a valid email address.', 'error');
            return false;
        }

        return true;
    }

    // Handle subscription form submission
    handleSubscriptionFormSubmission() {
        const formData = this.collectSubscriptionFormData();
        
        if (this.validateSubscriptionForm(formData)) {
            // Process subscription
            const subscriptionData = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                paymentMethod: 'square' // Default, can be changed
            };

            // Create subscription
            const subscription = cart.createSubscription(subscriptionData, {
                type: 'trial',
                monthlyPrice: 47.00
            });

            this.closeModal('subscriptionCheckoutModal');
            this.showNotification('Subscription created successfully!', 'success');
        }
    }

    // Collect subscription form data
    collectSubscriptionFormData() {
        return {
            name: document.getElementById('subscriptionName').value,
            email: document.getElementById('subscriptionEmail').value,
            phone: document.getElementById('subscriptionPhone').value
        };
    }

    // Validate subscription form
    validateSubscriptionForm(formData) {
        if (!formData.name || !formData.email) {
            this.showNotification('Please fill in all required fields.', 'error');
            return false;
        }

        if (!ConfigHelper.validateEmail(formData.email)) {
            this.showNotification('Please enter a valid email address.', 'error');
            return false;
        }

        return true;
    }

    // Close modal
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
        }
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

    // Add invoice item
    addInvoiceItem() {
        const invoiceItems = document.getElementById('invoiceItems');
        const newItem = document.createElement('div');
        newItem.className = 'invoice-item';
        newItem.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Item Description *</label>
                    <input type="text" class="item-description" required>
                </div>
                <div class="form-group">
                    <label>Quantity *</label>
                    <input type="number" class="item-quantity" min="1" value="1" required>
                </div>
                <div class="form-group">
                    <label>Price *</label>
                    <input type="number" class="item-price" step="0.01" required>
                </div>
            </div>
        `;
        invoiceItems.appendChild(newItem);
    }

    // Admin Functionality
    setupAdminFunctionality() {
        this.loadAdminStats();
        this.setupAdminEventListeners();
    }

    setupAdminEventListeners() {
        // Admin modal close button
        const closeAdminModal = document.getElementById('closeAdminModal');
        if (closeAdminModal) {
            closeAdminModal.addEventListener('click', () => {
                this.closeAdminModal();
            });
        }
    }

    loadAdminStats() {
        try {
            // Load stats from local storage
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
            const designForms = JSON.parse(localStorage.getItem('designForms') || '[]');
            const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');

            // Update stats with error handling
            const totalOrdersEl = document.getElementById('totalOrders');
            const pendingOrdersEl = document.getElementById('pendingOrders');
            const completedOrdersEl = document.getElementById('completedOrders');
            
            if (totalOrdersEl) totalOrdersEl.textContent = orders.length;
            if (pendingOrdersEl) pendingOrdersEl.textContent = orders.filter(o => o.status === 'pending').length;
            if (completedOrdersEl) completedOrdersEl.textContent = orders.filter(o => o.status === 'completed').length;

            const totalSubscriptionsEl = document.getElementById('totalSubscriptions');
            const trialSubscriptionsEl = document.getElementById('trialSubscriptions');
            const vipSubscriptionsEl = document.getElementById('vipSubscriptions');
            
            if (totalSubscriptionsEl) totalSubscriptionsEl.textContent = subscriptions.filter(s => s.status === 'active').length;
            if (trialSubscriptionsEl) trialSubscriptionsEl.textContent = subscriptions.filter(s => s.status === 'trial').length;
            if (vipSubscriptionsEl) vipSubscriptionsEl.textContent = subscriptions.filter(s => s.plan === 'vip').length;

            const totalDesignFormsEl = document.getElementById('totalDesignForms');
            const pendingDesignFormsEl = document.getElementById('pendingDesignForms');
            const completedDesignFormsEl = document.getElementById('completedDesignForms');
            
            if (totalDesignFormsEl) totalDesignFormsEl.textContent = designForms.length;
            if (pendingDesignFormsEl) pendingDesignFormsEl.textContent = designForms.filter(f => f.status === 'pending').length;
            if (completedDesignFormsEl) completedDesignFormsEl.textContent = designForms.filter(f => f.status === 'completed').length;

            const totalInvoicesEl = document.getElementById('totalInvoices');
            const pendingInvoicesEl = document.getElementById('pendingInvoices');
            const paidInvoicesEl = document.getElementById('paidInvoices');
            
            if (totalInvoicesEl) totalInvoicesEl.textContent = invoices.length;
            if (pendingInvoicesEl) pendingInvoicesEl.textContent = invoices.filter(i => i.status === 'pending').length;
            if (paidInvoicesEl) paidInvoicesEl.textContent = invoices.filter(i => i.status === 'paid').length;

            // Calculate revenue
            const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
            const monthlyRevenue = orders
                .filter(order => new Date(order.createdAt || Date.now()).getMonth() === new Date().getMonth())
                .reduce((sum, order) => sum + (order.total || 0), 0);

            const totalRevenueEl = document.getElementById('totalRevenue');
            const monthlyRevenueEl = document.getElementById('monthlyRevenue');
            const totalCustomersEl = document.getElementById('totalCustomers');
            
            if (totalRevenueEl) totalRevenueEl.textContent = `$${totalRevenue.toFixed(2)}`;
            if (monthlyRevenueEl) monthlyRevenueEl.textContent = `$${monthlyRevenue.toFixed(2)}`;
            if (totalCustomersEl) totalCustomersEl.textContent = new Set(orders.map(o => o.customer?.email || '')).size;
        } catch (error) {
            console.error('Error loading admin stats:', error);
        }
    }

    showAdminModal(title, content) {
        try {
            const modal = document.getElementById('adminModal');
            const modalTitle = document.getElementById('adminModalTitle');
            const modalContent = document.getElementById('adminModalContent');

            if (modal && modalTitle && modalContent) {
                modalTitle.textContent = title;
                modalContent.innerHTML = content;
                modal.classList.add('show');
            } else {
                console.error('Admin modal elements not found');
            }
        } catch (error) {
            console.error('Error showing admin modal:', error);
        }
    }

    closeAdminModal() {
        try {
            const modal = document.getElementById('adminModal');
            if (modal) {
                modal.classList.remove('show');
            }
        } catch (error) {
            console.error('Error closing admin modal:', error);
        }
    }

    // Add sample data for testing admin functionality
    addSampleData() {
        try {
            // Sample orders
            const sampleOrders = [
                {
                    id: 'ORD-001',
                    customer: { name: 'John Doe', email: 'john@example.com' },
                    items: [{ name: 'Custom Nike Air Max', price: 199.99 }],
                    total: 199.99,
                    status: 'completed',
                    createdAt: new Date('2024-01-15').getTime()
                },
                {
                    id: 'ORD-002',
                    customer: { name: 'Jane Smith', email: 'jane@example.com' },
                    items: [{ name: 'Custom Adidas Ultraboost', price: 249.99 }],
                    total: 249.99,
                    status: 'pending',
                    createdAt: new Date('2024-01-20').getTime()
                }
            ];

            // Sample subscriptions
            const sampleSubscriptions = [
                {
                    userData: { name: 'Mike Johnson', email: 'mike@example.com' },
                    type: 'trial',
                    status: 'trial',
                    monthlyPrice: 47.00,
                    startDate: new Date('2024-01-10').getTime()
                },
                {
                    userData: { name: 'Sarah Wilson', email: 'sarah@example.com' },
                    type: 'vip',
                    status: 'active',
                    plan: 'vip',
                    monthlyPrice: 97.00,
                    startDate: new Date('2024-01-05').getTime()
                }
            ];

            // Sample design forms
            const sampleDesignForms = [
                {
                    data: {
                        designName: 'Alex Thompson',
                        sneakerBrand: 'Nike Air Jordan',
                        sneakerSize: '10.5'
                    },
                    status: 'pending',
                    submittedAt: new Date('2024-01-18').getTime()
                },
                {
                    data: {
                        designName: 'Lisa Chen',
                        sneakerBrand: 'Adidas Yeezy',
                        sneakerSize: '8.0'
                    },
                    status: 'completed',
                    submittedAt: new Date('2024-01-12').getTime()
                }
            ];

            // Sample invoices
            const sampleInvoices = [
                {
                    invoiceNumber: 'INV-001',
                    data: { clientName: 'ABC Company' },
                    total: 1500.00,
                    status: 'paid',
                    dueDate: new Date('2024-01-25').getTime()
                },
                {
                    invoiceNumber: 'INV-002',
                    data: { clientName: 'XYZ Corp' },
                    total: 2500.00,
                    status: 'pending',
                    dueDate: new Date('2024-02-01').getTime()
                }
            ];

            // Save to localStorage
            localStorage.setItem('orders', JSON.stringify(sampleOrders));
            localStorage.setItem('subscriptions', JSON.stringify(sampleSubscriptions));
            localStorage.setItem('designForms', JSON.stringify(sampleDesignForms));
            localStorage.setItem('invoices', JSON.stringify(sampleInvoices));

            // Reload admin stats
            this.loadAdminStats();
            
            console.log('Sample data added successfully');
        } catch (error) {
            console.error('Error adding sample data:', error);
        }
    }
}

// Global functions for use in HTML
function addInvoiceItem() {
    app.addInvoiceItem();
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

function processSubscriptionPayment(method) {
    const userData = {
        name: document.getElementById('subscriptionName').value,
        email: document.getElementById('subscriptionEmail').value,
        phone: document.getElementById('subscriptionPhone').value
    };

    const subscriptionData = {
        type: 'trial',
        monthlyPrice: 47.00,
        paymentMethod: method
    };

    paymentProcessor.processSubscriptionPayment(userData, subscriptionData);
}

function processServicePayment(method) {
    // Handle service payment
    paymentProcessor.processSquarePayment(); // Default to Square for now
}

// Admin Global Functions
function viewAllOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    let content = `
        <h4>All Orders (${orders.length})</h4>
        ${orders.length === 0 ? '<p>No orders found.</p>' : `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(order => `
                    <tr>
                        <td>${order.id}</td>
                        <td>${order.customer?.name || 'N/A'}</td>
                        <td>${order.items?.length || 0} items</td>
                        <td>$${order.total?.toFixed(2) || '0.00'}</td>
                        <td><span class="status-${order.status || 'pending'}">${order.status || 'pending'}</span></td>
                        <td>${new Date(order.createdAt || Date.now()).toLocaleDateString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        `}
    `;
    app.showAdminModal('All Orders', content);
}

function viewAllSubscriptions() {
    const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
    let content = `
        <h4>All Subscriptions (${subscriptions.length})</h4>
        ${subscriptions.length === 0 ? '<p>No subscriptions found.</p>' : `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>User</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Start Date</th>
                    <th>Monthly Price</th>
                </tr>
            </thead>
            <tbody>
                ${subscriptions.map(sub => `
                    <tr>
                        <td>${sub.userData?.email || 'N/A'}</td>
                        <td>${sub.type || 'standard'}</td>
                        <td><span class="status-${sub.status || 'active'}">${sub.status || 'active'}</span></td>
                        <td>${new Date(sub.startDate || Date.now()).toLocaleDateString()}</td>
                        <td>$${sub.monthlyPrice?.toFixed(2) || '0.00'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        `}
    `;
    app.showAdminModal('All Subscriptions', content);
}

function viewAllDesignForms() {
    const designForms = JSON.parse(localStorage.getItem('designForms') || '[]');
    let content = `
        <h4>All Design Forms (${designForms.length})</h4>
        ${designForms.length === 0 ? '<p>No design forms found.</p>' : `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Brand/Model</th>
                    <th>Size</th>
                    <th>Status</th>
                    <th>Submitted</th>
                </tr>
            </thead>
            <tbody>
                ${designForms.map(form => `
                    <tr>
                        <td>${form.data?.designName || 'N/A'}</td>
                        <td>${form.data?.sneakerBrand || 'N/A'}</td>
                        <td>${form.data?.sneakerSize || 'N/A'}</td>
                        <td><span class="status-${form.status || 'pending'}">${form.status || 'pending'}</span></td>
                        <td>${new Date(form.submittedAt || Date.now()).toLocaleDateString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        `}
    `;
    app.showAdminModal('All Design Forms', content);
}

function viewAllInvoices() {
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    let content = `
        <h4>All Invoices (${invoices.length})</h4>
        ${invoices.length === 0 ? '<p>No invoices found.</p>' : `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Invoice #</th>
                    <th>Client</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Due Date</th>
                </tr>
            </thead>
            <tbody>
                ${invoices.map(invoice => `
                    <tr>
                        <td>${invoice.invoiceNumber || 'N/A'}</td>
                        <td>${invoice.data?.clientName || 'N/A'}</td>
                        <td>$${invoice.total?.toFixed(2) || '0.00'}</td>
                        <td><span class="status-${invoice.status || 'pending'}">${invoice.status || 'pending'}</span></td>
                        <td>${new Date(invoice.dueDate || Date.now()).toLocaleDateString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        `}
    `;
    app.showAdminModal('All Invoices', content);
}

function openSystemSettings() {
    const content = `
        <h4>System Settings</h4>
        <form class="admin-form" onsubmit="saveSystemSettings(event)">
            <div class="form-group">
                <label for="storeName">Store Name</label>
                <input type="text" id="storeName" value="Custom Sneaker School" required>
            </div>
            <div class="form-group">
                <label for="storeEmail">Contact Email</label>
                <input type="email" id="storeEmail" value="customsneakerschool@gmail.com" required>
            </div>
            <div class="form-group">
                <label for="storeCurrency">Currency</label>
                <select id="storeCurrency">
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                </select>
            </div>
            <div class="form-group">
                <label for="taxRate">Tax Rate (%)</label>
                <input type="number" id="taxRate" value="8" min="0" max="20" step="0.1">
            </div>
            <div class="form-group">
                <label for="shippingCost">Shipping Cost ($)</label>
                <input type="number" id="shippingCost" value="9.99" min="0" step="0.01">
            </div>
            <button type="submit" class="admin-btn">
                <i class="fas fa-save"></i>
                Save Settings
            </button>
        </form>
    `;
    app.showAdminModal('System Settings', content);
}

function openPaymentSettings() {
    const content = `
        <h4>Payment Settings</h4>
        <form class="admin-form" onsubmit="savePaymentSettings(event)">
            <div class="form-group">
                <label for="squareAppId">Square Application ID</label>
                <input type="text" id="squareAppId" placeholder="Enter your Square App ID">
            </div>
            <div class="form-group">
                <label for="squareLocationId">Square Location ID</label>
                <input type="text" id="squareLocationId" placeholder="Enter your Square Location ID">
            </div>
            <div class="form-group">
                <label for="moonpayPublicKey">MoonPay Public Key</label>
                <input type="text" id="moonpayPublicKey" placeholder="Enter your MoonPay public key">
            </div>
            <div class="form-group">
                <label for="moonpayWalletAddress">Wallet Address</label>
                <input type="text" id="moonpayWalletAddress" placeholder="Enter your wallet address">
            </div>
            <div class="form-group">
                <label for="paymentEnvironment">Environment</label>
                <select id="paymentEnvironment">
                    <option value="sandbox">Sandbox (Test)</option>
                    <option value="production">Production (Live)</option>
                </select>
            </div>
            <button type="submit" class="admin-btn">
                <i class="fas fa-save"></i>
                Save Payment Settings
            </button>
        </form>
    `;
    app.showAdminModal('Payment Settings', content);
}

function openEmailSettings() {
    const content = `
        <h4>Email Settings</h4>
        <form class="admin-form" onsubmit="saveEmailSettings(event)">
            <div class="form-group">
                <label for="smtpHost">SMTP Host</label>
                <input type="text" id="smtpHost" placeholder="smtp.gmail.com">
            </div>
            <div class="form-group">
                <label for="smtpPort">SMTP Port</label>
                <input type="number" id="smtpPort" value="587">
            </div>
            <div class="form-group">
                <label for="smtpUser">SMTP Username</label>
                <input type="email" id="smtpUser" placeholder="your-email@gmail.com">
            </div>
            <div class="form-group">
                <label for="smtpPass">SMTP Password</label>
                <input type="password" id="smtpPass" placeholder="Enter your password">
            </div>
            <div class="form-group">
                <label for="fromEmail">From Email</label>
                <input type="email" id="fromEmail" value="customsneakerschool@gmail.com">
            </div>
            <button type="submit" class="admin-btn">
                <i class="fas fa-save"></i>
                Save Email Settings
            </button>
        </form>
    `;
    app.showAdminModal('Email Settings', content);
}

function viewAnalytics() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const subscriptions = JSON.parse(localStorage.getItem('subscriptions') || '[]');
    
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    const monthlyRevenue = orders
        .filter(order => new Date(order.createdAt || Date.now()).getMonth() === new Date().getMonth())
        .reduce((sum, order) => sum + (order.total || 0), 0);
    
    const content = `
        <h4>Analytics Dashboard</h4>
        <div class="analytics-grid">
            <div class="analytics-card">
                <h5>Revenue Overview</h5>
                <div class="analytics-stats">
                    <div class="stat-item">
                        <span class="stat-number">$${totalRevenue.toFixed(2)}</span>
                        <span class="stat-label">Total Revenue</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">$${monthlyRevenue.toFixed(2)}</span>
                        <span class="stat-label">This Month</span>
                    </div>
                </div>
            </div>
            <div class="analytics-card">
                <h5>Orders</h5>
                <div class="analytics-stats">
                    <div class="stat-item">
                        <span class="stat-number">${orders.length}</span>
                        <span class="stat-label">Total Orders</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${orders.filter(o => o.status === 'completed').length}</span>
                        <span class="stat-label">Completed</span>
                    </div>
                </div>
            </div>
            <div class="analytics-card">
                <h5>Subscriptions</h5>
                <div class="analytics-stats">
                    <div class="stat-item">
                        <span class="stat-number">${subscriptions.filter(s => s.status === 'active').length}</span>
                        <span class="stat-label">Active</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${subscriptions.filter(s => s.status === 'trial').length}</span>
                        <span class="stat-label">Trial</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    app.showAdminModal('Analytics', content);
}

function saveSystemSettings(event) {
    event.preventDefault();
    const settings = {
        storeName: document.getElementById('storeName').value,
        storeEmail: document.getElementById('storeEmail').value,
        currency: document.getElementById('storeCurrency').value,
        taxRate: parseFloat(document.getElementById('taxRate').value),
        shippingCost: parseFloat(document.getElementById('shippingCost').value)
    };
    
    localStorage.setItem('systemSettings', JSON.stringify(settings));
    app.showNotification('System settings saved successfully!', 'success');
    app.closeAdminModal();
}

function savePaymentSettings(event) {
    event.preventDefault();
    const settings = {
        squareAppId: document.getElementById('squareAppId').value,
        squareLocationId: document.getElementById('squareLocationId').value,
        moonpayPublicKey: document.getElementById('moonpayPublicKey').value,
        moonpayWalletAddress: document.getElementById('moonpayWalletAddress').value,
        environment: document.getElementById('paymentEnvironment').value
    };
    
    localStorage.setItem('paymentSettings', JSON.stringify(settings));
    app.showNotification('Payment settings saved successfully!', 'success');
    app.closeAdminModal();
}

function saveEmailSettings(event) {
    event.preventDefault();
    const settings = {
        smtpHost: document.getElementById('smtpHost').value,
        smtpPort: parseInt(document.getElementById('smtpPort').value),
        smtpUser: document.getElementById('smtpUser').value,
        smtpPass: document.getElementById('smtpPass').value,
        fromEmail: document.getElementById('fromEmail').value
    };
    
    localStorage.setItem('emailSettings', JSON.stringify(settings));
    app.showNotification('Email settings saved successfully!', 'success');
    app.closeAdminModal();
}

// Add sample data for testing
function addSampleData() {
    app.addSampleData();
    app.showNotification('Sample data added successfully!', 'success');
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
        localStorage.removeItem('orders');
        localStorage.removeItem('subscriptions');
        localStorage.removeItem('designForms');
        localStorage.removeItem('invoices');
        app.loadAdminStats();
        app.showNotification('All data cleared successfully!', 'success');
    }
}

// Initialize the application
const app = new ShoppingCartApp();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShoppingCartApp;
} 