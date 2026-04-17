import { mockJourneyData, mockRestaurants, mockMenu } from '../mockData.js';

export function renderStation(root) {
    const params = new URLSearchParams(window.location.search);
    const stationId = params.get('id');

    // Make sure we have a journey to know the context, but gracefully fallback if not
    let stationName = 'Station';
    if (window.appState.currentJourney) {
        const routeStation = window.appState.currentJourney.upcomingStations.find(s => s.id === stationId);
        if (routeStation) stationName = routeStation.name;
    }

    const restaurants = mockRestaurants[stationId] || [];

    if (restaurants.length === 0) {
        root.innerHTML = `
            <div style="text-align: center; margin-top: 4rem;">
                <h2>No restaurants found at ${stationName}.</h2>
                <button class="primary-btn" style="margin-top: 1rem;" onclick="window.router.navigate('/')">Go Back</button>
            </div>
        `;
        return;
    }

    // Since we handle both Station and Menu in this view sequentially, we will render the restaurants first.
    // When a restaurant is clicked, we render the menu.
    window.currentStationId = stationId;
    window.currentStationName = stationName;

    renderRestaurantList(root, restaurants, stationName);
}

function renderRestaurantList(root, restaurants, stationName) {
    let restaurantHtml = restaurants.map(r => `
        <div class="restaurant-card glass-card" style="display: flex; flex-direction: column; overflow: hidden; padding: 0; cursor: pointer; transition: transform 0.3s;" onclick="window.renderMenu('${r.id}', '${r.name}')">
            <img src="${r.image}" alt="${r.name}" style="width: 100%; height: 150px; object-fit: cover;">
            <div style="padding: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: baseline;">
                    <h3 style="margin-bottom: 0.5rem; font-size: 1.3rem;">${r.name}</h3>
                    <span style="background: var(--success); color: white; padding: 0.2rem 0.6rem; border-radius: 4px; font-weight: 600; font-size: 0.9rem;">
                        <i class="fa-solid fa-star"></i> ${r.rating}
                    </span>
                </div>
                <div style="display: flex; gap: 1rem; color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;">
                    <span><i class="fa-solid fa-utensils"></i> ${r.type}</span>
                    <span><i class="fa-regular fa-clock"></i> Delivery in ${r.deliveryTime}</span>
                </div>
            </div>
        </div>
    `).join('');

    root.innerHTML = `
        <div style="animation: fadeIn 0.4s ease;">
            <button onclick="window.router.navigate('/')" style="background: none; border: none; color: var(--primary); font-size: 1rem; cursor: pointer; margin-bottom: 1.5rem;"><i class="fa-solid fa-arrow-left"></i> Back to Route</button>
            <h1 style="margin-bottom: 1rem;">Food at ${stationName}</h1>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Select a restaurant to view the menu and order.</p>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
                ${restaurantHtml}
            </div>
        </div>
    `;
}

window.renderMenu = function(restaurantId, restaurantName) {
    const root = document.getElementById('main-content');
    const menuItems = mockMenu[restaurantId] || [];

    let menuHtml = menuItems.map(item => `
        <div class="menu-card glass-card" style="display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; gap: 1rem;">
            <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <div style="width: 14px; height: 14px; border: 2px solid ${item.veg ? 'var(--success)' : 'var(--primary)'}; display: flex; align-items: center; justify-content: center;">
                        <div style="width: 6px; height: 6px; background: ${item.veg ? 'var(--success)' : 'var(--primary)'}; border-radius: 50%;"></div>
                    </div>
                    <span style="color: var(--text-muted); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px;">${item.category}</span>
                </div>
                <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">${item.name}</h3>
                <h4 style="color: var(--text-main); margin-bottom: 0.5rem;">₹${item.price}</h4>
                <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.4;">${item.desc}</p>
            </div>
            <div style="text-align: right;">
                <button class="primary-btn" onclick='window.appState.addToCart(${JSON.stringify(item).replace(/'/g, "&#39;")}, "${restaurantId}", "${window.currentStationId}")'>
                    Add
                </button>
            </div>
        </div>
    `).join('');

    root.innerHTML = `
        <div style="animation: fadeIn 0.4s ease;">
            <button onclick="window.router.navigate('/station?id=${window.currentStationId}')" style="background: none; border: none; color: var(--primary); font-size: 1rem; cursor: pointer; margin-bottom: 1.5rem;"><i class="fa-solid fa-arrow-left"></i> Back to Restaurants</button>
            
            <div class="restaurant-header glass-card" style="margin-bottom: 2rem; border-left: 4px solid var(--primary);">
                <h1 style="margin-bottom: 0.5rem;">${restaurantName}</h1>
                <p style="color: var(--text-muted);"><i class="fa-solid fa-location-dot"></i> Delivering to ${window.currentStationName}</p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${menuHtml}
            </div>
        </div>
    `;
};
