import { renderHome } from './pages/home.js';
import { renderStation } from './pages/station.js';
import { renderCheckout } from './pages/checkout.js';
import { renderTracking } from './pages/tracking.js';
import { renderProfile } from './pages/profile.js';

class AppState {
    constructor() {
        this.cart = [];
        this.currentJourney = null;
    }

    addToCart(item, restaurantId, stationId) {
        const existing = this.cart.find(i => i.id === item.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.cart.push({ ...item, quantity: 1, restaurantId, stationId });
        }
        this.updateCartUI();
    }

    removeFromCart(itemId) {
        this.cart = this.cart.filter(i => i.id !== itemId);
        this.updateCartUI();
    }

    updateQuantity(itemId, delta) {
        const item = this.cart.find(i => i.id === itemId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) this.removeFromCart(itemId);
        }
        this.updateCartUI();
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    setJourney(journeyData) {
        this.currentJourney = journeyData;
    }

    clearCart() {
        this.cart = [];
        this.updateCartUI();
    }

    updateCartUI() {
        const badge = document.getElementById('cart-badge');
        const count = this.cart.reduce((acc, item) => acc + item.quantity, 0);
        badge.innerText = count;

        const content = document.getElementById('cart-content');
        const totalPrice = document.getElementById('cart-total-price');
        totalPrice.innerText = `₹${this.getCartTotal()}`;

        if (this.cart.length === 0) {
            content.innerHTML = `<p style="text-align: center; color: var(--text-muted); margin-top: 2rem;">Your cart is empty.</p>`;
            return;
        }

        let html = '';
        this.cart.forEach(item => {
            html += `
                <div class="cart-item" style="display: flex; justify-content: space-between; margin-bottom: 1rem; background: var(--surface); padding: 1rem; border-radius: 8px;">
                    <div>
                        <h4 style="margin-bottom: 0.5rem;">${item.name}</h4>
                        <p style="color: var(--text-muted);">₹${item.price}</p>
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <button onclick="window.appState.updateQuantity('${item.id}', -1)" style="padding: 0.2rem 0.6rem; border-radius: 4px; border:none; cursor: pointer; background: var(--surface-border); color: white;">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="window.appState.updateQuantity('${item.id}', 1)" style="padding: 0.2rem 0.6rem; border-radius: 4px; border:none; cursor: pointer; background: var(--primary); color: white;">+</button>
                    </div>
                </div>
            `;
        });
        content.innerHTML = html;
    }
}

class Router {
    constructor() {
        this.routes = {
            '/': renderHome,
            '/station': renderStation,
            '/checkout': renderCheckout,
            '/tracking': renderTracking,
            '/profile': renderProfile
        };
        
        window.onpopstate = () => {
            this.handleRoute(window.location.pathname);
        };
    }

    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleRoute(path);
        
        // close cart inside navigation
        if (document.getElementById('cart-sidebar').classList.contains('open')) {
            window.cart.toggle();
        }
    }

    handleRoute(path) {
        const root = document.getElementById('main-content');
        // Simple exact match logic or fallback to home
        // We will pass query params using URLSearchParams if needed
        let routeFn = this.routes[path];
        if (!routeFn) {
            // handle basic URL parameter stripping
            const basePath = path.split('?')[0];
            routeFn = this.routes[basePath];
        }

        if (routeFn) {
            routeFn(root);
        } else {
            root.innerHTML = `<h2>404 - Page Not Found</h2>`;
        }
    }
}

// Global initialization
window.appState = new AppState();
window.router = new Router();
window.cart = {
    toggle: () => {
        document.getElementById('cart-sidebar').classList.toggle('open');
        document.getElementById('cart-overlay').classList.toggle('active');
        window.appState.updateCartUI();
    }
};

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // start on Home by default
    window.router.handleRoute('/');
});
