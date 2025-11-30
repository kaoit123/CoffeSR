 const products = {
            1: {
                name: "Espresso",
                description: "Rich and bold, our signature espresso is the perfect foundation for any coffee drink. Made from premium Arabica beans roasted to perfection.",
                price: 3.50,
                image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
            },
            2: {
                name: "Cappuccino",
                description: "Perfectly balanced with equal parts espresso, steamed milk, and foam. Topped with a sprinkle of cocoa or cinnamon for that extra touch.",
                price: 4.25,
                image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
            },
            3: {
                name: "Latte",
                description: "Smooth and creamy with espresso and steamed milk, topped with a light foam. Customize with your favorite syrup flavors.",
                price: 4.50,
                image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
            },
            4: {
                name: "Mocha",
                description: "The perfect blend of rich chocolate, espresso, and steamed milk. Topped with whipped cream and chocolate shavings.",
                price: 5.00,
                image: "https://images.unsplash.com/photo-1570194065650-2f276f46e1bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
            },
            5: {
                name: "Cold Brew",
                description: "Smooth and refreshing, steeped for 16 hours for maximum flavor. Served over ice with optional milk or sweetener.",
                price: 4.75,
                image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
            },
            6: {
                name: "Americano",
                description: "Bold espresso diluted with hot water for a rich, smooth flavor. The perfect choice for those who enjoy a stronger coffee taste.",
                price: 3.75,
                image: "https://images.unsplash.com/photo-1599599810696-b5bafc1b80b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
            }
        };

        // Cart functionality
        let cart = [];
        
        // DOM Elements
        const mobileMenuButton = document.getElementById('mobileMenuButton');
        const mobileMenu = document.getElementById('mobileMenu');
        const cartButton = document.getElementById('cartButton');
        const cartCount = document.getElementById('cartCount');
        const cartModal = document.getElementById('cartModal');
        const closeCartModal = document.getElementById('closeCartModal');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutButton = document.getElementById('checkoutButton');
        const checkoutModal = document.getElementById('checkoutModal');
        const closeCheckoutModal = document.getElementById('closeCheckoutModal');
        const checkoutForm = document.getElementById('checkoutForm');
        const checkoutTotal = document.getElementById('checkoutTotal');
        const orderSuccessModal = document.getElementById('orderSuccessModal');
        const closeSuccessModal = document.getElementById('closeSuccessModal');
        const productModal = document.getElementById('productModal');
        const closeModal = document.getElementById('closeModal');
        const modalAddToCart = document.getElementById('modalAddToCart');
        
        // Slideshow functionality
        const slides = document.querySelectorAll('.hero-slide');
        const slideIndicators = document.querySelectorAll('.slide-indicator');
        const prevSlide = document.getElementById('prevSlide');
        const nextSlide = document.getElementById('nextSlide');
        let currentSlide = 0;
        
        // Show slide function
        function showSlide(index) {
            slides.forEach(slide => slide.classList.add('hidden'));
            slideIndicators.forEach(indicator => indicator.classList.replace('bg-opacity-70', 'bg-opacity-30'));
            
            slides[index].classList.remove('hidden');
            slideIndicators[index].classList.replace('bg-opacity-30', 'bg-opacity-70');
            currentSlide = index;
        }
        
        // Next slide
        nextSlide.addEventListener('click', () => {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            showSlide(next);
        });
        
        // Previous slide
        prevSlide.addEventListener('click', () => {
            let prev = currentSlide - 1;
            if (prev < 0) prev = slides.length - 1;
            showSlide(prev);
        });
        
        // Auto advance slides
        setInterval(() => {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            showSlide(next);
        }, 5000);
        
        // Click on slide indicators
        slideIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showSlide(index);
            });
        });
        
        // Mobile menu toggle
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // View detail buttons
        document.querySelectorAll('.view-detail-btn').forEach(button => {
            button.addEventListener('click', () => {
                const productId = button.getAttribute('data-product');
                const product = products[productId];
                
                document.getElementById('modalProductName').textContent = product.name;
                document.getElementById('modalProductDescription').textContent = product.description;
                document.getElementById('modalProductPrice').textContent = `$${product.price.toFixed(2)}`;
                document.getElementById('modalProductImage').src = product.image;
                document.getElementById('modalProductImage').alt = product.name;
                
                modalAddToCart.setAttribute('data-product', productId);
                
                productModal.classList.remove('hidden');
            });
        });
        
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', () => {
                const productId = button.getAttribute('data-product');
                addToCart(productId);
            });
        });
        
        // Modal add to cart
        modalAddToCart.addEventListener('click', () => {
            const productId = modalAddToCart.getAttribute('data-product');
            addToCart(productId);
            productModal.classList.add('hidden');
        });
        
        // Close modal buttons
        closeModal.addEventListener('click', () => {
            productModal.classList.add('hidden');
        });
        
        closeCartModal.addEventListener('click', () => {
            cartModal.classList.add('hidden');
        });
        
        closeCheckoutModal.addEventListener('click', () => {
            checkoutModal.classList.add('hidden');
        });
        
        closeSuccessModal.addEventListener('click', () => {
            orderSuccessModal.classList.add('hidden');
        });
        
        // Cart button
        cartButton.addEventListener('click', () => {
            updateCartDisplay();
            cartModal.classList.remove('hidden');
        });
        
        // Checkout button
        checkoutButton.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            cartModal.classList.add('hidden');
            checkoutModal.classList.remove('hidden');
            checkoutTotal.textContent = cartTotal.textContent;
        });
        
        // Checkout form submission
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(checkoutForm);
            const orderData = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                phone: document.getElementById('phone').value,
                items: cart,
                total: calculateTotal()
            };
            
            // Send order to Telegram bot
            sendOrderToTelegram(orderData);
            
            // Show success message
            checkoutModal.classList.add('hidden');
            orderSuccessModal.classList.remove('hidden');
            
            // Clear cart and form
            cart = [];
            updateCartCount();
            checkoutForm.reset();
        });
        
        // Add to cart function
        function addToCart(productId) {
            const product = products[productId];
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: productId,
                    name: product.name,
                    price: product.price,
                    quantity: 1
                });
            }
            
            updateCartCount();
            
            // Show confirmation
            const toast = document.createElement('div');
            toast.className = 'fixed top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-lg shadow-lg z-50';
            toast.textContent = `${product.name} added to cart!`;
            document.body.appendChild(toast);
            
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 2000);
        }
        
        // Update cart count
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
        
        // Update cart display
        function updateCartDisplay() {
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="text-amber-700 text-center py-4">Your cart is empty</p>';
                cartTotal.textContent = '$0.00';
                return;
            }
            
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'flex justify-between items-center py-3 border-b border-amber-200';
                itemElement.innerHTML = `
                    <div>
                        <h4 class="font-semibold text-amber-900">${item.name}</h4>
                        <p class="text-amber-700">$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button class="decrease-quantity text-amber-700 hover:text-amber-900" data-id="${item.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="increase-quantity text-amber-700 hover:text-amber-900" data-id="${item.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-item text-red-500 hover:text-red-700 ml-4" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                cartItems.appendChild(itemElement);
            });
            
            // Add event listeners for quantity buttons
            document.querySelectorAll('.increase-quantity').forEach(button => {
                button.addEventListener('click', () => {
                    const productId = button.getAttribute('data-id');
                    const item = cart.find(item => item.id === productId);
                    if (item) {
                        item.quantity += 1;
                        updateCartDisplay();
                        updateCartCount();
                    }
                });
            });
            
            document.querySelectorAll('.decrease-quantity').forEach(button => {
                button.addEventListener('click', () => {
                    const productId = button.getAttribute('data-id');
                    const item = cart.find(item => item.id === productId);
                    if (item) {
                        if (item.quantity > 1) {
                            item.quantity -= 1;
                        } else {
                            cart = cart.filter(i => i.id !== productId);
                        }
                        updateCartDisplay();
                        updateCartCount();
                    }
                });
            });
            
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', () => {
                    const productId = button.getAttribute('data-id');
                    cart = cart.filter(item => item.id !== productId);
                    updateCartDisplay();
                    updateCartCount();
                });
            });
            
            cartTotal.textContent = `$${calculateTotal().toFixed(2)}`;
        }
        
        // Calculate total
        function calculateTotal() {
            return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        }
        
        // Send order to Telegram bot
        function sendOrderToTelegram(orderData) {
            const botToken = '8284922232:AAG5rTS36k6EqaQlUyvBGbA3l25gvT8XNHw';
            const chatId = '1385910994'; // Your Telegram user ID
            
            // Format order message
            let message = `☕ *New Coffee Order* ☕\n\n`;
            message += `*Customer Details:*\n`;
            message += `Name: ${orderData.fullName}\n`;
            message += `Email: ${orderData.email}\n`;
            message += `Phone: ${orderData.phone}\n`;
            message += `Address: ${orderData.address}\n\n`;
            message += `*Order Items:*\n`;
            
            orderData.items.forEach(item => {
                message += `- ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}\n`;
            });
            
            message += `\n*Total: $${orderData.total.toFixed(2)}*`;
            
            // Send message to Telegram bot
            fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: message,
                    parse_mode: 'Markdown'
                })
            })
            .then(response => response.json())
            .then(data => {
                console.log('Order sent to Telegram:', data);
            })
            .catch(error => {
                console.error('Error sending order to Telegram:', error);
            });
        }
        
        // Initialize the page
        showSlide(0);