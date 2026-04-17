export function renderTracking(root) {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id') || 'ORD728391';

    root.innerHTML = `
        <div style="animation: fadeIn 0.4s ease; max-width: 800px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Track Order</h1>
                <span class="glass-card" style="padding: 0.5rem 1rem; border-radius: 20px; font-weight: bold; color: var(--primary);">#${orderId}</span>
            </div>

            <div class="glass-card" style="margin-bottom: 2rem; display: flex; align-items: center; gap: 2rem; border-left: 4px solid var(--success);">
                <div style="font-size: 3rem; color: var(--success);"><i class="fa-solid fa-truck-fast"></i></div>
                <div>
                    <h2 style="color: var(--success);">Preparing your meal</h2>
                    <p style="color: var(--text-muted);">Estimated delivery at <strong>Surat (ST)</strong> by <strong>19:50</strong></p>
                </div>
            </div>

            <div style="position: relative; padding-left: 3rem; margin-top: 3rem;">
                <!-- Timeline Line -->
                <div style="position: absolute; left: 1rem; top: 0; bottom: 0; width: 2px; background: var(--surface-border);"></div>

                <!-- Timeline Steps -->
                <div style="position: relative; margin-bottom: 3rem;">
                    <div style="position: absolute; left: -2.5rem; top: 0; width: 20px; height: 20px; border-radius: 50%; background: var(--success); border: 4px solid var(--bg-color); z-index: 1;"></div>
                    <h3>Order Confirmed</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">14:35 PM - Your order has been received by the restaurant.</p>
                </div>

                <div style="position: relative; margin-bottom: 3rem;">
                    <div style="position: absolute; left: -2.5rem; top: 0; width: 20px; height: 20px; border-radius: 50%; background: var(--success); border: 4px solid var(--bg-color); z-index: 1;"></div>
                    <h3>Preparing</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">14:42 PM - Chef is preparing your delicious meal.</p>
                </div>

                <div style="position: relative; margin-bottom: 3rem;">
                    <div style="position: absolute; left: -2.5rem; top: 0; width: 20px; height: 20px; border-radius: 50%; background: var(--surface-border); border: 4px solid var(--bg-color); z-index: 1;"></div>
                    <h3 style="color: var(--text-muted);">Out for Delivery</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Waiting for the train to approach the station.</p>
                </div>

                <div style="position: relative;">
                    <div style="position: absolute; left: -2.5rem; top: 0; width: 20px; height: 20px; border-radius: 50%; background: var(--surface-border); border: 4px solid var(--bg-color); z-index: 1;"></div>
                    <h3 style="color: var(--text-muted);">Delivered</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Handover at your seat.</p>
                </div>
            </div>

            <div class="glass-card" style="margin-top: 3rem; background: rgba(16, 185, 129, 0.05);">
                <h3>Train Status</h3>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 1rem;">
                    <div>
                        <p style="font-weight: bold;">Rajdhani Express (12951)</p>
                        <p style="color: var(--text-muted); font-size: 0.9rem;">Approaching Surat Station</p>
                    </div>
                    <div style="text-align: right;">
                        <span style="color: var(--success); font-weight: bold;"><i class="fa-solid fa-circle-check"></i> On Time</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}
