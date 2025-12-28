// Data Produk Sample
const products = [
    {
        id: 1,
        name: "Kaos Polo Premium",
        price: 189000,
        category: "pria",
        size: ["S", "M", "L", "XL"],
        color: ["Putih", "Hitam", "Navy"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Kaos polo dengan bahan katun premium",
        stock: 15,
        bestSeller: true
    },
    {
        id: 2,
        name: "Dress Floral Wanita",
        price: 349000,
        category: "wanita",
        size: ["S", "M", "L"],
        color: ["Merah", "Pink", "Putih"],
        image: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Dress floral dengan potongan modern",
        stock: 8,
        bestSeller: true
    }
];

// Data Keranjang & Favorit
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Update Counter
function updateCounters() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        document.querySelectorAll('#cart-count').forEach(el => {
            el.textContent = cart.length;
        });
        
        document.querySelectorAll('#favorite-count').forEach(el => {
            el.textContent = favorites.length;
        });
        
    } catch (error) {
        console.error('Error updating counters:', error);
    }
}

// Fungsi Tambah ke Favorit
// Di script.js - PERBAIKI FUNGSI INI:
function addToFavorite(productId) {
    console.log('addToFavorite dipanggil dengan ID:', productId);
    
    // Cari produk
    let product = products.find(p => p.id === productId);
    
    if (!product && window.catalogProducts) {
        product = window.catalogProducts.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('Produk tidak ditemukan:', productId);
        showNotification('Produk tidak ditemukan!', 'error');
        return;
    }
    
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const existingIndex = favorites.findIndex(item => item.id === productId);
    
    if (existingIndex === -1) {
        // SIMPAN DENGAN DATA LENGKAP
        const favoriteProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category || 'uncategorized',
            image: product.image || 'https://via.placeholder.com/400x500/eee/666?text=Produk',
            description: product.description || 'Produk berkualitas dari PaduPakai',
            // Tambahkan properti yang diperlukan
            size: product.size || ['M'],
            color: product.color || ['Default'],
            stock: product.stock || 10
        };
        
        favorites.push(favoriteProduct);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateCounters();
        showNotification(`"${product.name}" ditambahkan ke favorit!`, 'success');
        
        // Debug: lihat data yang disimpan
        console.log('Favorites setelah ditambah:', JSON.parse(localStorage.getItem('favorites')));
        
    } else {
        favorites.splice(existingIndex, 1);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateCounters();
        showNotification(`"${product.name}" dihapus dari favorit`, 'info');
    }
}

// Fungsi Tambah ke Keranjang
function addToCart(productId) {
    console.log('addToCart dipanggil dengan ID:', productId);
    
    // Cari produk
    let product = products.find(p => p.id === productId);
    
    if (!product && window.catalogProducts) {
        product = window.catalogProducts.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('Produk tidak ditemukan untuk keranjang:', productId);
        showNotification('Produk tidak ditemukan!', 'error');
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1,
            selectedSize: product.size ? product.size[0] : 'M',
            selectedColor: product.color ? product.color[0] : 'Default'
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounters();
    showNotification(`"${product.name}" ditambahkan ke keranjang!`, 'success');
}

// Fungsi Beli Sekarang
function buyNow(productId) {
    addToCart(productId);
    window.location.href = 'checkout.html';
}

// Fungsi untuk show notification
function showNotification(message, type = 'info') {
    // Hapus notifikasi lama jika ada
    const oldNotifications = document.querySelectorAll('.custom-notification');
    oldNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    
    // Set warna berdasarkan type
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
        background: ${colors[type] || colors.success};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    // Pilih ikon berdasarkan type
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Tambah CSS animation untuk notification
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .custom-notification {
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            background: #2ecc71;
            color: white;
            border-radius: 5px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOMContentLoaded - script.js loaded');
    updateCounters();
});
