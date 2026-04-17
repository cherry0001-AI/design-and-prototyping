import { mockJourneyData, generateRandomJourney } from '../mockData.js';

export function renderHome(root) {
    root.innerHTML = `
        <div class="home-container" style="display: flex; flex-direction: column; gap: 3rem; align-items: center; text-align: center; margin-top: 2rem;">
            
            <div class="hero-section" style="max-width: 800px; width: 100%;">
                <h1 style="font-size: 3rem; margin-bottom: 1rem;">Delicious Food Delivered at Your Train Seat.</h1>
                <p style="color: var(--text-muted); font-size: 1.2rem; margin-bottom: 2rem;">Enter your PNR or Train Number to discover top restaurants at upcoming stations.</p>
                
                <div class="search-box glass-card" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    <input type="text" id="pnr-input" placeholder="Enter 10-digit PNR" style="flex: 1; padding: 1rem; border-radius: 8px; border: 1px solid var(--surface-border); background: rgba(0,0,0,0.3); color: white; font-size: 1.1rem; min-width: 250px;">
                    <button id="search-btn" class="primary-btn" style="flex-shrink: 0; padding: 1rem 2rem; font-size: 1.1rem;"><i class="fa-solid fa-magnifying-glass"></i> Find Food</button>
                </div>
                <div id="search-error" style="color: var(--primary); margin-top: 1rem; display: none;"></div>
            </div>

            <div id="journey-banner-container" style="width: 100%;"></div>

            <div class="how-it-works glass-card" style="width: 100%; text-align: left;">
                <h2 style="margin-bottom: 1.5rem; text-align: center;">How It Works</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem;">
                    <div style="text-align: center;">
                        <div style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"><i class="fa-solid fa-ticket"></i></div>
                        <h3>1. Enter PNR</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin-top:0.5rem;">We fetch your train schedule and upcoming stations automatically.</p>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 3rem; color: var(--success); margin-bottom: 1rem;"><i class="fa-solid fa-burger"></i></div>
                        <h3>2. Choose Food</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin-top:0.5rem;">Pick from a wide variety of restaurants available on your route.</p>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 3rem; color: var(--warning); margin-bottom: 1rem;"><i class="fa-solid fa-clock"></i></div>
                        <h3>3. Get Delivered</h3>
                        <p style="color: var(--text-muted); font-size: 0.9rem; margin-top:0.5rem;">Food is brought directly to your seat at the selected station.</p>
                    </div>
                </div>
            </div>
            
            <div class="offers-banner" style="width: 100%; background: linear-gradient(135deg, var(--primary) 0%, rgba(255,90,95,0.4) 100%); border-radius: 16px; padding: 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                <div style="text-align: left;">
                    <h2 style="margin-bottom: 0.5rem;">Flat 20% Off on First Order</h2>
                    <p>Use code <strong>RAILWOW20</strong> at checkout.</p>
                </div>
                <i class="fa-solid fa-tags" style="font-size: 4rem; opacity: 0.8;"></i>
            </div>
        </div>
    `;

    document.getElementById('search-btn').addEventListener('click', handleSearch);
}

function handleSearch() {
    const input = document.getElementById('pnr-input').value.trim();
    const errorDiv = document.getElementById('search-error');

    if (!input || input.length < 5) {
        errorDiv.innerText = 'Please enter a valid PNR or Train Number (at least 5 digits).';
        errorDiv.style.display = 'block';
        return;
    }

    errorDiv.style.display = 'none';

    // Check known PNRs first, else auto-generate a demo journey
    const journey = mockJourneyData[input] || generateRandomJourney(input);

    window.appState.setJourney(journey);
    renderJourneyBanner(journey);
}

function renderJourneyBanner(journey) {
    const container = document.getElementById('journey-banner-container');
    
    let stationsHtml = '';
    journey.upcomingStations.forEach(st => {
        stationsHtml += `
            <div class="station-card glass-card" style="padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; text-align: left; cursor: pointer; border: 1px solid var(--primary-hover); transition: 0.2s;" onclick="window.router.navigate('/station?id=${st.id}')">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h4 style="font-size: 1.1rem; color: var(--text-main);">${st.name} (${st.code})</h4>
                    <span style="background: var(--success); padding: 0.1rem 0.5rem; border-radius: 4px; font-size: 0.8rem;">Arr: ${st.arrivalTime}</span>
                </div>
                <div style="display: flex; gap: 0.5rem; color: var(--text-muted); font-size: 0.9rem;">
                    <button class="primary-btn" style="padding: 0.5rem; width: 100%; text-align: center; margin-top: 0.5rem;">View Menu</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="journey-details glass-card" style="text-align: left; animation: fadeIn 0.5s ease;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; border-bottom: 1px solid var(--surface-border); padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <h3 style="color: var(--primary); margin-bottom: 0.5rem;">${journey.trainName}</h3>
                    <p style="color: var(--text-muted);"><i class="fa-solid fa-location-dot"></i> ${journey.boarding} &rarr; ${journey.destination}</p>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.2rem; font-weight: 600;">Coach: <span style="color: var(--success);">${journey.coach}</span> | Seat: <span style="color: var(--success);">${journey.seat}</span></div>
                    <div style="color: var(--warning); margin-top: 0.5rem; font-size: 0.9rem;">${journey.status}</div>
                </div>
            </div>

            <h3 style="margin-bottom: 1rem;">Upcoming Stations for Delivery</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem;">
                ${stationsHtml}
            </div>
        </div>
    `;
}
