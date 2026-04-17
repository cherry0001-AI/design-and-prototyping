export function renderProfile(root) {
    root.innerHTML = `
        <div style="animation: fadeIn 0.4s ease; max-width: 900px; margin: 0 auto;">
            <div style="display: flex; align-items: center; gap: 2rem; margin-bottom: 3rem;">
                <div style="width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), #8b5cf6); border: 4px solid var(--surface-border); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
                    <i class="fa-solid fa-user"></i>
                </div>
                <div>
                    <h1 style="margin: 0;">John Doe</h1>
                    <p style="color: var(--text-muted);">Premium Member since 2024</p>
                    <button style="background: none; border: 1px solid var(--surface-border); color: var(--text-main); padding: 0.3rem 0.8rem; border-radius: 4px; font-size: 0.8rem; margin-top: 0.5rem; cursor: pointer;">Edit Profile</button>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                <div class="glass-card">
                    <h3 style="margin-bottom: 1.5rem;"><i class="fa-solid fa-clock-rotate-left"></i> Recent Orders</h3>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div style="padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <p style="font-weight: bold;">Dominos Pizza</p>
                                <p style="font-size: 0.8rem; color: var(--text-muted);">12 Apr 2026 • ₹450</p>
                            </div>
                            <span style="font-size: 0.8rem; color: var(--success); font-weight: bold;">Delivered</span>
                        </div>
                        <div style="padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <p style="font-weight: bold;">Haldiram's</p>
                                <p style="font-size: 0.8rem; color: var(--text-muted);">05 Apr 2026 • ₹320</p>
                            </div>
                            <span style="font-size: 0.8rem; color: var(--success); font-weight: bold;">Delivered</span>
                        </div>
                    </div>
                </div>

                <div class="glass-card">
                    <h3 style="margin-bottom: 1.5rem;"><i class="fa-solid fa-heart"></i> Favorite Restaurants</h3>
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                             <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&q=80" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;">
                             <div>
                                <p style="font-weight: bold; font-size: 0.9rem;">Dominos Pizza</p>
                                <p style="font-size: 0.8rem; color: var(--text-muted);">Fast Food • 4.2 <i class="fa-solid fa-star" style="color:var(--warning)"></i></p>
                             </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 1rem;">
                             <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&q=80" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;">
                             <div>
                                <p style="font-weight: bold; font-size: 0.9rem;">Biryani Blues</p>
                                <p style="font-size: 0.8rem; color: var(--text-muted);">Main Course • 4.7 <i class="fa-solid fa-star" style="color:var(--warning)"></i></p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="glass-card" style="margin-top: 2rem;">
                <h3 style="margin-bottom: 1.5rem;"><i class="fa-solid fa-gear"></i> Settings</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <button class="nav-btn" style="justify-content: flex-start; padding: 1rem; border: 1px solid var(--surface-border); border-radius: 8px; width: 100%;">
                        <i class="fa-solid fa-wallet"></i> My Wallet (₹500)
                    </button>
                    <button class="nav-btn" style="justify-content: flex-start; padding: 1rem; border: 1px solid var(--surface-border); border-radius: 8px; width: 100%;">
                        <i class="fa-solid fa-map-location-dot"></i> Saved Addresses
                    </button>
                    <button class="nav-btn" style="justify-content: flex-start; padding: 1rem; border: 1px solid var(--surface-border); border-radius: 8px; width: 100%; color: var(--primary);">
                        <i class="fa-solid fa-right-from-bracket"></i> Logout
                    </button>
                </div>
            </div>
        </div>
    `;
}
