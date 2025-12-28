// global.js - FUNGSI GLOBAL UNTUK SEMUA HALAMAN

// ========== DATA PRODUK GLOBAL ==========
window.GLOBAL_PRODUCTS = {
    // Produk Best Seller (dari index.html)
    bestSeller: [
        {
            id: 1,
            name: "Kaos Polo Premium",
            price: 189000,
            category: "pria",
            description: "Kaos polo dengan bahan katun premium, nyaman dipakai untuk berbagai aktivitas.",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            size: ["S", "M", "L", "XL"],
            color: ["Putih", "Hitam", "Navy"],
            stock: 15,
            bestSeller: true,
            type: "top"
        },
        {
            id: 2,
            name: "Dress Floral Wanita",
            price: 349000,
            category: "wanita",
            description: "Dress floral dengan potongan modern, cocok untuk acara santai maupun formal.",
            image: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            size: ["S", "M", "L"],
            color: ["Merah", "Pink", "Putih"],
            stock: 8,
            bestSeller: true,
            type: "top"
        },
        {
            id: 3,
            name: "Kemeja Denim Pria",
            price: 279000,
            category: "pria",
            description: "Kemeja denim dengan cutting modern, cocok untuk tampilan kasual sehari-hari.",
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            size: ["M", "L", "XL"],
            color: ["Biru", "Hitam"],
            stock: 12,
            bestSeller: true,
            type: "top"
        },
        {
            id: 36,
            name: "Kemeja Flanel",
            price: 109000,
            category: "pria",
            description: "Kemeja Flanel nyaman untuk sehari-hari",
            image: "images/products/pria-05.jpg",
            size: ["M", "L", "XL"],
            color: ["Merah", "Biru"],
            stock: 10,
            bestSeller: true,
            type: "top"
        }
    ],
    
    // Produk Catalog (dari catalog.html)
    catalog: [
        {
            id: 36,
            name: "Kemeja Flanel",
            price: 109000,
            category: "pria",
            image: "images/products/pria-05.jpg",
            description: "Kemeja Flanel nyaman untuk sehari-hari",
            size: ["M", "L", "XL"],
            color: ["Merah", "Biru"],
            stock: 10
        },
        {
            id: 37,
            name: "Jaket Hangat Pink",
            price: 349000,
            category: "anak",
            image: "images/products/atasan-anak.jpg",
            description: "Jaket hangat yang dibalut dengan bahan halus",
            size: ["S", "M"],
            color: ["Pink"],
            stock: 5,
            type: "top"
        },
        {
            id: 38,
            name: "Sweater Salur Lucu",
            price: 120000,
            category: "anak",
            image: "images/products/atasan-anak-02.jpg",
            description: "Sweater lucu yang nyaman dipadukan dengan musim hujan",
            size: ["S", "M"],
            color: ["Biru", "Merah"],
            stock: 8,
            type: "top"
        },
        {
            id: 39,
            name: "Dress Cream Cantik",
            price: 109000,
            category: "anak",
            image: "images/products/atasan-anak-04.jpg",
            description: "Dress cantik dengan bahan halus dan lembut",
            size: ["S", "M"],
            color: ["Cream", "Pink"],
            stock: 7,
            type: "top"
        },
        {
            id: 40,
            name: "Sweater Half Zipper",
            price: 509000,
            category: "wanita",
            image: "images/products/atasan-dewasa-02.jpg",
            description: "Atasan elegan yang cocok dipadukan dengan bawahan apapun",
            size: ["S", "M", "L"],
            color: ["Abu", "Hitam"],
            stock: 12,
            type: "top"
        },
        {
            id: 6,
            name: "Rajut Cream Crop",
            price: 149000,
            category: "wanita",
            image: "images/products/atasan-dewasa-03.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Cream", "Coklat"],
            stock: 9,
            type: "top"
        },
        {
            id: 7,
            name: "Salur Crop",
            price: 99000,
            category: "wanita",
            image: "images/products/atasan-dewasa-05.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Putih"],
            stock: 15,
            type: "top"
        },
        {
            id: 8,
            name: "Denim Crop",
            price: 149000,
            category: "wanita",
            image: "images/products/atasan-dewasa-06.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 11,
            type: "top"
        },
        {
            id: 9,
            name: "Baggy Overalls",
            price: 749000,
            category: "wanita",
            image: "images/products/atasan-dewasa-08.jpg", 
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 11,
            type: "top"
        },
        {
            id: 10,
            name: "Coat Cream",
            price: 1949000,
            category: "wanita",
            image: "images/products/atasan-wanita.jpg", 
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Cream", "Putih"],
            stock: 3,
            type: "top"
        },
        {
            id: 11,
            name: "Wide Hight Jeans",
            price: 549000,
            category: "wanita",
            image: "images/products/bawahan-dewasa-03.jpg", 
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 8,
            type: "bottom"
        },
        {
            id: 12,
            name: "Corduroy Skorts",
            price: 170000,
            category: "wanita",
            image: "images/products/bawahan-dewasa-04.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Coklat", "Hitam"],
            stock: 6,
            type: "bottom"
        },
        {
            id: 13,
            name: "Newborn Girls Summer",
            price: 449000,
            category: "bayi",
            image: "images/products/bayi-01.jpg", 
            description: "Setelan bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Pink", "Putih"],
            stock: 7,
            type: "top"
        },
        {
            id: 14,
            name: "Newborn Boys Summer",
            price: 449000,
            category: "bayi",
            image: "images/products/bayi-02.jpg",
            description: "Setelan Bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Biru", "Putih"],
            stock: 5,
            type: "top"
        },
        {
            id: 15,
            name: "Newborn Girls Winter",
            price: 449000,
            category: "bayi",
            image: "images/products/bayi-03.jpg", 
            description: "Setelan bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Merah", "Pink"],
            stock: 4,
            type: "top"
        },
        {
            id: 16,
            name: "Newborn Boys Winter",
            price: 449000,
            category: "bayi",
            image: "images/products/bayi-04.jpg", 
            description: "Setelan bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Biru", "Hijau"],
            stock: 6,
            type: "top"
        },
        {
            id: 17,
            name: "GPU Jaket Boys",
            price: 449000,
            category: "anak",
            image: "images/products/jaket-anak.jpg", 
            description: "Setelan anak bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 9,
            type: "top"
        },
        {
            id: 18,
            name: "Kaos Salur Pria",
            price: 199000,
            category: "pria",
            image: "images/products/pria-04.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["M", "L", "XL"],
            color: ["Biru", "Hitam"],
            stock: 15,
            type: "top"
        },
        {
            id: 19,
            name: "Kemeja Lengan Pendek Pria",
            price: 399000,
            category: "pria",
            image: "images/products/pria-03.jpg",
            description: "Setelan pria bahan nyaman",
            size: ["M", "L", "XL"],
            color: ["Putih", "Biru"],
            stock: 12,
            type: "top"
        },
        {
            id: 20,
            name: "Sweater Salur Pria",
            price: 799000,
            category: "pria",
            image: "images/products/pria-06.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["M", "L", "XL"],
            color: ["Abu", "Hitam"],
            stock: 8,
            type: "top"
        },
        {
            id: 21,
            name: "Celana Panjang Kain Pria",
            price: 399000,
            category: "pria",
            image: "images/products/pria-07.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["30", "32", "34"],
            color: ["Coklat", "Hitam"],
            stock: 10,
            type: "bottom"
        },
        {
            id: 22,
            name: "Celana Pendek Kain Pria",
            price: 299000,
            category: "pria",
            image: "images/products/pria-08.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["30", "32", "34"],
            color: ["Coklat", "Krem"],
            stock: 14,
            type: "bottom"
        },
        {
            id: 23,
            name: "Celana Pendek Denim Pria",
            price: 499000,
            category: "pria",
            image: "images/products/pria-09.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["30", "32", "34"],
            color: ["Biru", "Hitam"],
            stock: 11,
            type: "bottom"
        },
        {
            id: 24,
            name: "Sepatu Pria",
            price: 899000,
            category: "pria",
            image: "images/products/pria-10.jpg", 
            description: "Sepatu Stylish",
            size: ["40", "42", "44"],
            color: ["Hitam", "Coklat"],
            stock: 7,
            type: "shoes"
        },
        {
            id: 25,
            name: "Sepatu Pria Casual",
            price: 1099000,
            category: "pria",
            image: "images/products/pria-11.jpg", 
            description: "Sepatu Stylish",
            size: ["40", "42", "44"],
            color: ["Putih", "Hitam"],
            stock: 5,
            type: "shoes"
        },
        {
            id: 26,
            name: "Flat Shoes",
            price: 399000,
            category: "wanita",
            image: "images/products/sepatu-wanita.jpg",
            description: "Sepatu Stylish",
            size: ["37", "38", "39"],
            color: ["Hitam", "Coklat"],
            stock: 9,
            type: "shoes"
        },
        {
            id: 27,
            name: "TwinTrap Flat Shoes",
            price: 599000,
            category: "wanita",
            image: "images/products/sepatu-wanita-02.jpg",
            description: "Sepatu Stylish",
            size: ["37", "38", "39"],
            color: ["Putih", "Hitam"],
            stock: 6,
            type: "shoes"
        },
        {
            id: 28,
            name: "Baby Pink Shoes",
            price: 299000,
            category: "bayi",
            image: "images/products/sepatu-bayi-01.jpg", 
            description: "Sepatu Lucu",
            size: ["18", "20", "22"],
            color: ["Pink", "Putih"],
            stock: 8,
            type: "shoes"
        },
        {
            id: 29,
            name: "Pink high Shoes",
            price: 599000,
            category: "anak",
            image: "images/products/sepatu-anak.jpg", 
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Pink", "Putih"],
            stock: 7,
            type: "shoes"
        },
        {
            id: 30,
            name: "Boot Shoes",
            price: 399000,
            category: "anak",
            image: "images/products/sepatu-anak-03.jpg", 
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Coklat", "Hitam"],
            stock: 9,
            type: "shoes"
        },
        {
            id: 31,
            name: "Casual Shoes",
            price: 499000,
            category: "anak",
            image: "images/products/sepatu-anak-05.jpg",
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Biru", "Putih"],
            stock: 11,
            type: "shoes"
        },
        {
            id: 32,
            name: "Booth Shoes",
            price: 499000,
            category: "anak",
            image: "images/products/sepatu-anak-07.jpg", 
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Hitam", "Abu"],
            stock: 6,
            type: "shoes"
        },
        {
            id: 33,
            name: "Casual Topi",
            price: 199000,
            category: "anak",
            image: "images/products/topi-anak.jpg", 
            description: "Topi Lucu",
            size: ["One Size"],
            color: ["Biru", "Merah"],
            stock: 15,
            type: "accessory"
        },
        {
            id: 34,
            name: "Sandal",
            price: 99000,
            category: "anak",
            image: "images/products/sandal-anak-02.jpg", 
            description: "Sandal casual Lucu",
            size: ["28", "30", "32"],
            color: ["Biru", "Merah"],
            stock: 20,
            type: "shoes"
        },
        {
            id: 35,
            name: "Sandal",
            price: 99000,
            category: "anak",
            image: "images/products/sandal-anak.jpg",
            description: "Sandal casual",
            size: ["28", "30", "32"],
            color: ["Hitam", "Biru"],
            stock: 18,
            type: "shoes"
        }
    ]
};

// ========== FUNGSI GLOBAL ==========

// 1. UPDATE COUNTER (untuk semua halaman)
function updateAllCounters() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        // Update cart counter di semua elemen
        document.querySelectorAll('#cart-count, .cart-count').forEach(el => {
            if (el) el.textContent = cart.length;
        });
        
        // Update favorites counter di semua elemen
        document.querySelectorAll('#favorite-count, .favorite-count').forEach(el => {
            if (el) el.textContent = favorites.length;
        });
        
        console.log('🔄 Counters updated - Cart:', cart.length, 'Favorites:', favorites.length);
        
    } catch (error) {
        console.error('❌ Error updating counters:', error);
    }
}

// 2. TAMBAH KE FAVORITES (STANDAR UNTUK SEMUA HALAMAN)
function addToFavoritesGlobal(productId) {
    console.log('❤️ addToFavoritesGlobal called for ID:', productId);
    
    // Cari produk dari semua sumber
    let product = null;
    
    // Cari di bestSeller
    if (window.GLOBAL_PRODUCTS.bestSeller) {
        product = window.GLOBAL_PRODUCTS.bestSeller.find(p => p.id === productId);
    }
    
    // Cari di catalog
    if (!product && window.GLOBAL_PRODUCTS.catalog) {
        product = window.GLOBAL_PRODUCTS.catalog.find(p => p.id === productId);
    }
    
    // Cari di produk dari script.js
    if (!product && window.products) {
        product = window.products.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('❌ Product not found:', productId);
        showNotificationGlobal('Produk tidak ditemukan!', 'error');
        return;
    }
    
    console.log('✅ Product found:', product.name);
    
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const existingIndex = favorites.findIndex(item => item.id === productId);
    
    if (existingIndex === -1) {
        // Tambah ke favorites
        const favoriteProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category || 'uncategorized',
            image: product.image || 'https://via.placeholder.com/400x500/eee/666?text=Produk',
            description: product.description || 'Produk berkualitas dari PaduPakai',
            size: product.size || ['M'],
            color: product.color || ['Default'],
            stock: product.stock || 10
        };
        
        favorites.push(favoriteProduct);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        
        console.log('💾 Saved to favorites:', favoriteProduct);
        
        updateAllCounters();
        showNotificationGlobal(`"${product.name}" ditambahkan ke favorit!`, 'success');
        
    } else {
        // Hapus dari favorites
        favorites.splice(existingIndex, 1);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        
        updateAllCounters();
        showNotificationGlobal(`"${product.name}" dihapus dari favorit`, 'info');
    }
    
    // Debug
    console.log('📋 Favorites in localStorage:', JSON.parse(localStorage.getItem('favorites')));
}

// 3. TAMBAH KE CART (STANDAR UNTUK SEMUA HALAMAN)
function addToCartGlobal(productId) {
    console.log('🛒 addToCartGlobal called for ID:', productId);
    
    // Cari produk dari semua sumber
    let product = null;
    
    // Cari di bestSeller
    if (window.GLOBAL_PRODUCTS.bestSeller) {
        product = window.GLOBAL_PRODUCTS.bestSeller.find(p => p.id === productId);
    }
    
    // Cari di catalog
    if (!product && window.GLOBAL_PRODUCTS.catalog) {
        product = window.GLOBAL_PRODUCTS.catalog.find(p => p.id === productId);
    }
    
    // Cari di produk dari script.js
    if (!product && window.products) {
        product = window.products.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('❌ Product not found for cart:', productId);
        showNotificationGlobal('Produk tidak ditemukan!', 'error');
        return;
    }
    
    console.log('✅ Product found for cart:', product.name);
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        console.log('➕ Quantity increased for:', product.name);
    } else {
        const cartItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image || 'https://via.placeholder.com/400x500/eee/666?text=Produk',
            quantity: 1,
            selectedSize: product.size ? product.size[0] : 'M',
            selectedColor: product.color ? product.color[0] : 'Default',
            category: product.category || 'uncategorized'
        };
        
        cart.push(cartItem);
        console.log('🆕 New item added to cart:', cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('📦 Total items in cart:', cart.length);
    
    updateAllCounters();
    showNotificationGlobal(`"${product.name}" ditambahkan ke keranjang!`, 'success');
    
    // Debug
    console.log('📋 Cart in localStorage:', JSON.parse(localStorage.getItem('cart')));
}

// 4. BELI SEKARANG (STANDAR)
function buyNowGlobal(productId) {
    addToCartGlobal(productId);
    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

// 5. KE HALAMAN DETAIL PRODUK
function goToProductDetail(productId) {
    console.log('🔗 Going to product detail ID:', productId);
    window.location.href = `product-detail.html?id=${productId}`;
}

// 6. NOTIFICATION GLOBAL
function showNotificationGlobal(message, type = 'success') {
    // Hapus notifikasi lama
    const oldNotifications = document.querySelectorAll('.custom-notification');
    oldNotifications.forEach(notif => notif.remove());
    
    // Buat notifikasi baru
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        info: '#3498db'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        background: ${colors[type]};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Hapus setelah 3 detik
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// 7. TAMBAH CSS UNTUK NOTIFICATION
function addGlobalStyles() {
    if (!document.querySelector('#global-styles')) {
        const style = document.createElement('style');
        style.id = 'global-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            /* Fix untuk gambar error */
            .product-img {
                background-color: #f8f9fa;
                object-fit: cover;
            }
            
            /* Cursor pointer untuk semua card produk */
            .product-card, .product-fullscreen {
                cursor: pointer;
            }
            
            /* Hover effect */
            .product-card:hover {
                transform: translateY(-5px);
                transition: transform 0.3s;
            }
        `;
        document.head.appendChild(style);
    }
}

// 8. INISIALISASI GLOBAL
function initGlobal() {
    console.log('🚀 Global functions initialized');
    addGlobalStyles();
    updateAllCounters();
}

// Jalankan saat halaman dimuat
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobal);
} else {
    initGlobal();
}