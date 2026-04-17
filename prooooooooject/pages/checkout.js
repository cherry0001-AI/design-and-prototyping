export function renderCheckout(root) {
    const cart = window.appState.cart;
    const total = window.appState.getCartTotal();

    if (cart.length === 0) {
        root.innerHTML = `
            <div style="text-align: center; margin-top: 4rem;">
                <h2>Your cart is empty.</h2>
                <button class="primary-btn" style="margin-top: 1rem;" onclick="window.router.navigate('/')">Go Back</button>
            </div>
        `;
        return;
    }

    root.innerHTML = `
        <div style="animation: fadeIn 0.4s ease;">
            <h1 style="margin-bottom: 2rem;">Checkout</h1>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem;">
                <!-- Delivery Info -->
                <div class="glass-card">
                    <h3 style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--surface-border); padding-bottom: 0.5rem;">Delivery Details</h3>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div>
                            <label style="display: block; color: var(--text-muted); margin-bottom: 0.5rem;">Contact Number</label>
                            <input type="text" placeholder="9876543210" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--surface-border); background: rgba(0,0,0,0.3); color: white;">
                        </div>
                        <div>
                            <label style="display: block; color: var(--text-muted); margin-bottom: 0.5rem;">Coach & Seat (from PNR)</label>
                            <div style="padding: 0.75rem; border-radius: 8px; border: 1px solid var(--surface-border); background: var(--surface); color: var(--success); font-weight: bold;">
                                ${window.appState.currentJourney ? `${window.appState.currentJourney.coach} - Seat ${window.appState.currentJourney.seat}` : 'Not detected'}
                            </div>
                        </div>
                        <div>
                            <label style="display: block; color: var(--text-muted); margin-bottom: 0.5rem;">Special Instructions</label>
                            <textarea placeholder="e.g. Please bring spoons" style="width: 100%; padding: 0.75rem; border-radius: 8px; border: 1px solid var(--surface-border); background: rgba(0,0,0,0.3); color: white; min-height: 80px;"></textarea>
                        </div>
                    </div>
                </div>

                <!-- Payment & Order Summary -->
                <div style="display: flex; flex-direction: column; gap: 2rem;">
                    <div class="glass-card">
                         <h3 style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--surface-border); padding-bottom: 0.5rem;">Payment Method</h3>
                         <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                             <label style="display: flex; align-items: center; gap: 1rem; cursor: pointer; padding: 0.75rem; border: 1px solid var(--surface-border); border-radius: 8px;">
                                 <input type="radio" name="payment" value="upi" checked> 
                                 <i class="fa-solid fa-mobile-screen-button"></i> UPI (PhonePe / GPay)
                             </label>
                             <label style="display: flex; align-items: center; gap: 1rem; cursor: pointer; padding: 0.75rem; border: 1px solid var(--surface-border); border-radius: 8px;">
                                 <input type="radio" name="payment" value="card"> 
                                 <i class="fa-solid fa-credit-card"></i> Credit / Debit Card
                             </label>
                             <label style="display: flex; align-items: center; gap: 1rem; cursor: pointer; padding: 0.75rem; border: 1px solid var(--surface-border); border-radius: 8px;">
                                 <input type="radio" name="payment" value="cod"> 
                                 <i class="fa-solid fa-hand-holding-dollar"></i> Cash on Delivery
                             </label>
                         </div>
                    </div>

                    <div class="glass-card" style="background: var(--surface); border: 2px solid var(--primary);">
                        <h3 style="margin-bottom: 1rem;">Order Summary</h3>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem;">
                            ${cart.map(i => `
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                    <span>${i.name} x ${i.quantity}</span>
                                    <span>₹${i.price * i.quantity}</span>
                                </div>
                            `).join('')}
                        </div>
                        <div style="display: flex; justify-content: space-between; padding-top: 1rem; border-top: 1px solid var(--surface-border); font-weight: bold; font-size: 1.2rem;">
                            <span>Total Payable</span>
                            <span style="color: var(--primary);">₹${total}</span>
                        </div>
                        <button class="primary-btn" style="width: 100%; margin-top: 1.5rem; padding: 1rem;" onclick="window.placeOrder()">Place Order</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

window.placeOrder = function() {
    // Simulate order placement
    const orderId = 'ORD' + Math.floor(Math.random() * 900000 + 100000);
    window.appState.clearCart();
    window.router.navigate(`/tracking?id=${orderId}`);
};
