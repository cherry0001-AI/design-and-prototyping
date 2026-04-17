export const mockJourneyData = {
    "1234567890": {
        pnr: "1234567890",
        trainName: "Rajdhani Express (12951)",
        coach: "B4",
        seat: "42",
        boarding: "Mumbai Central (MMCT)",
        destination: "New Delhi (NDLS)",
        status: "Running On Time",
        upcomingStations: [
            { id: "st1", name: "Surat", code: "ST", arrivalTime: "19:40", isPassed: false },
            { id: "st2", name: "Vadodara", code: "BRC", arrivalTime: "21:15", isPassed: false },
            { id: "st3", name: "Ratlam", code: "RTM", arrivalTime: "00:50", isPassed: false },
            { id: "st4", name: "Kota", code: "KOTA", arrivalTime: "03:15", isPassed: false }
        ]
    },
    "9876543210": {
        pnr: "9876543210",
        trainName: "Shatabdi Express (12002)",
        coach: "C2",
        seat: "15",
        boarding: "New Delhi (NDLS)",
        destination: "Bhopal (BPL)",
        status: "Running On Time",
        upcomingStations: [
            { id: "st5", name: "Agra Cantt", code: "AGC", arrivalTime: "08:10", isPassed: false },
            { id: "st6", name: "Gwalior", code: "GWL", arrivalTime: "09:30", isPassed: false },
            { id: "st7", name: "Jhansi", code: "VGLJ", arrivalTime: "10:45", isPassed: false }
        ]
    }
};

// Generate a demo journey for any unknown PNR
export function generateRandomJourney(pnr) {
    const trains = ["Duronto Express", "Gatiman Express", "Intercity Express", "Garib Rath"];
    const stations = [
        { name: "Jaipur", code: "JP" }, { name: "Ahmedabad", code: "ADI" },
        { name: "Pune", code: "PUNE" }, { name: "Lucknow", code: "LKO" },
        { name: "Patna", code: "PNBE" }
    ];
    return {
        pnr: pnr,
        trainName: `${trains[Math.floor(Math.random()*trains.length)]} (${Math.floor(Math.random()*90000 + 10000)})`,
        coach: "S" + Math.floor(Math.random()*10 + 1),
        seat: Math.floor(Math.random()*72 + 1),
        boarding: "Starting Station",
        destination: "Final Destination",
        status: "Usually On Time",
        upcomingStations: stations.map((s, i) => ({
            id: `gen-st-${i}`,
            name: s.name,
            code: s.code,
            arrivalTime: `${12 + i}:00`,
            isPassed: false
        }))
    };
}

// Fallback restaurants shown for any station without specific data
const defaultRestaurants = [
    { id: "def-r1", name: "Haldiram's", rating: 4.5, type: "Vegetarian", deliveryTime: "25 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
    { id: "def-r2", name: "Domino's Pizza", rating: 4.2, type: "Fast Food", deliveryTime: "30 mins", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
    { id: "def-r3", name: "Biryani Blues", rating: 4.7, type: "Non-Veg", deliveryTime: "20 mins", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
    { id: "def-r4", name: "Punjabi Rasoi", rating: 4.3, type: "North Indian", deliveryTime: "35 mins", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
];

export const mockRestaurants = {
    "st1": [
        { id: "r1", name: "Haldiram's", rating: 4.5, type: "Vegetarian", deliveryTime: "25 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
        { id: "r2", name: "Domino's Pizza", rating: 4.2, type: "Fast Food", deliveryTime: "30 mins", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "st2": [
        { id: "r3", name: "Biryani Blues", rating: 4.7, type: "Non-Veg", deliveryTime: "20 mins", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
        { id: "r4", name: "Punjabi Rasoi", rating: 4.3, type: "North Indian", deliveryTime: "35 mins", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "st3": [
        { id: "r5", name: "South Spice", rating: 4.4, type: "South Indian", deliveryTime: "25 mins", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
        { id: "r6", name: "Subway Express", rating: 4.0, type: "Fast Food", deliveryTime: "20 mins", image: "https://images.unsplash.com/photo-1509722747041-616f39b57ef3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "st4": [
        { id: "r7", name: "Kota Sweets", rating: 4.6, type: "Vegetarian", deliveryTime: "15 mins", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "st5": [
        { id: "r8", name: "Agra Chaat Corner", rating: 4.5, type: "Snacks", deliveryTime: "20 mins", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
        { id: "r9", name: "Taj Biryani House", rating: 4.8, type: "Non-Veg", deliveryTime: "30 mins", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "st6": [
        { id: "r10", name: "Gwalior Dhabba", rating: 4.3, type: "North Indian", deliveryTime: "25 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "st7": [
        { id: "r11", name: "Jhansi Veg Delight", rating: 4.1, type: "Vegetarian", deliveryTime: "20 mins", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
        { id: "r12", name: "Royal Chicken", rating: 4.6, type: "Non-Veg", deliveryTime: "25 mins", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" }
    ],
    "gen-st-0": defaultRestaurants,
    "gen-st-1": defaultRestaurants,
    "gen-st-2": defaultRestaurants,
    "gen-st-3": defaultRestaurants,
    "gen-st-4": defaultRestaurants
};

export const mockMenu = {
    "r1": [
        { id: "m1", name: "Premium Thali", price: 250, veg: true, category: "North Indian", desc: "Dal Makhani, Paneer Butter Masala, 2 Parathas, Rice, Sweet" },
        { id: "m2", name: "Chole Bhature", price: 150, veg: true, category: "Snacks", desc: "2 Bhature with spicy chole and pickle" },
        { id: "m2b", name: "Aloo Paratha Combo", price: 120, veg: true, category: "Breakfast", desc: "2 Aloo Parathas with butter and curd" }
    ],
    "r2": [
        { id: "m3", name: "Margherita Pizza", price: 299, veg: true, category: "Fast Food", desc: "Classic cheese pizza" },
        { id: "m4", name: "Chicken Pepperoni", price: 399, veg: false, category: "Fast Food", desc: "Spicy chicken pepperoni with extra cheese" },
        { id: "m5", name: "Veggie Pasta", price: 249, veg: true, category: "Fast Food", desc: "Penne pasta in arrabiata sauce" }
    ],
    "r3": [
        { id: "m6", name: "Chicken Biryani (Full)", price: 320, veg: false, category: "Non-Veg", desc: "Aromatic basmati rice with tender chicken pieces" },
        { id: "m7", name: "Veg Biryani", price: 220, veg: true, category: "Veg", desc: "Fragrant basmati rice with mixed vegetables" },
        { id: "m8", name: "Mutton Keema", price: 280, veg: false, category: "Non-Veg", desc: "Spicy mutton keema with roomali roti" }
    ],
    "r4": [
        { id: "m9", name: "Dal Makhani + Roti", price: 180, veg: true, category: "North Indian", desc: "Creamy black dal with 3 butter rotis" },
        { id: "m10", name: "Paneer Tikka Masala", price: 260, veg: true, category: "North Indian", desc: "Cottage cheese in rich tomato gravy with rice" }
    ],
    "r5": [
        { id: "m11", name: "Masala Dosa", price: 120, veg: true, category: "South Indian", desc: "Crispy dosa with potato filling and sambar" },
        { id: "m12", name: "Idli Sambar (3 pcs)", price: 90, veg: true, category: "South Indian", desc: "Soft idlis with sambar and coconut chutney" },
        { id: "m13", name: "Uttapam", price: 130, veg: true, category: "South Indian", desc: "Thick pancake topped with onions, tomatoes and chilies" }
    ],
    "r6": [
        { id: "m14", name: "Veggie Delight Sub", price: 229, veg: true, category: "Fast Food", desc: "6 inch sub loaded with fresh veggies" },
        { id: "m15", name: "Chicken Tikka Sub", price: 299, veg: false, category: "Fast Food", desc: "Spicy chicken tikka in a footlong sub" }
    ],
    "r7": [
        { id: "m16", name: "Kota Kachori", price: 80, veg: true, category: "Snacks", desc: "Famous Kota kachori with spiced filling" },
        { id: "m17", name: "Mawa Kachori", price: 60, veg: true, category: "Sweets", desc: "Sweet mawa-filled kachori, a Kota specialty" }
    ],
    "r8": [
        { id: "m18", name: "Aloo Tikki Chaat", price: 80, veg: true, category: "Snacks", desc: "Crispy tikkis with tangy chutneys and yogurt" },
        { id: "m19", name: "Pani Puri (8 pcs)", price: 60, veg: true, category: "Snacks", desc: "Crispy puris with spicy mint water" }
    ],
    "r9": [
        { id: "m20", name: "Hyderabadi Dum Biryani", price: 380, veg: false, category: "Non-Veg", desc: "Slow-cooked biryani with succulent chicken" },
        { id: "m21", name: "Seekh Kebab Plate", price: 280, veg: false, category: "Non-Veg", desc: "4 juicy seekh kebabs with mint chutney" }
    ],
    "r10": [
        { id: "m22", name: "Dal Baati Churma", price: 200, veg: true, category: "Rajasthani", desc: "Traditional dal baati with sweet churma" }
    ],
    "r11": [
        { id: "m23", name: "Mix Veg Thali", price: 160, veg: true, category: "Veg", desc: "Full thali with 3 sabzis, roti, dal, rice and salad" }
    ],
    "r12": [
        { id: "m24", name: "Butter Chicken", price: 310, veg: false, category: "Non-Veg", desc: "Rich creamy butter chicken with naan" },
        { id: "m25", name: "Chicken Biryani", price: 290, veg: false, category: "Non-Veg", desc: "Fragrant biryani with tender chicken pieces" }
    ],
    "def-r1": [
        { id: "d-m1", name: "Premium Thali", price: 250, veg: true, category: "North Indian", desc: "Dal Makhani, Paneer Butter Masala, 2 Parathas, Rice, Sweet" },
        { id: "d-m2", name: "Chole Bhature", price: 150, veg: true, category: "Snacks", desc: "2 Bhature with spicy chole and pickle" }
    ],
    "def-r2": [
        { id: "d-m3", name: "Margherita Pizza", price: 299, veg: true, category: "Fast Food", desc: "Classic cheese pizza" },
        { id: "d-m4", name: "Chicken Pepperoni", price: 399, veg: false, category: "Fast Food", desc: "Spicy chicken pepperoni with extra cheese" }
    ],
    "def-r3": [
        { id: "d-m5", name: "Chicken Biryani", price: 320, veg: false, category: "Non-Veg", desc: "Aromatic basmati rice with tender chicken pieces" },
        { id: "d-m6", name: "Veg Biryani", price: 220, veg: true, category: "Veg", desc: "Fragrant basmati rice with mixed vegetables" }
    ],
    "def-r4": [
        { id: "d-m7", name: "Dal Makhani + Roti", price: 180, veg: true, category: "North Indian", desc: "Creamy black dal with 3 butter rotis" },
        { id: "d-m8", name: "Paneer Tikka Masala", price: 260, veg: true, category: "North Indian", desc: "Cottage cheese in rich tomato gravy" }
    ]
};
