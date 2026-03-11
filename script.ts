// Train Database - Complete Indian Railways Data
const trainDatabase = {
    trains: [
        { number: '12301', name: 'Howrah Rajdhani Express', from: 'New Delhi', to: 'Howrah', departure: '16:55', arrival: '10:05', duration: '17h 10m', type: 'AC', days: 'Daily', distance: '1450 km' },
        { number: '12302', name: 'New Delhi Rajdhani Express', from: 'Howrah', to: 'New Delhi', departure: '13:45', arrival: '10:05', duration: '20h 20m', type: 'AC', days: 'Daily', distance: '1450 km' },
        { number: '12002', name: 'Bhopal Shatabdi Express', from: 'New Delhi', to: 'Bhopal', departure: '06:00', arrival: '12:30', duration: '6h 30m', type: 'Chair Car', days: 'Mon-Sat', distance: '700 km' },
        { number: '12001', name: 'New Delhi Shatabdi Express', from: 'Bhopal', to: 'New Delhi', departure: '14:30', arrival: '21:00', duration: '6h 30m', type: 'Chair Car', days: 'Mon-Sat', distance: '700 km' },
        { number: '12245', name: 'Yesvantpur Duronto Express', from: 'Yesvantpur', to: 'Howrah', departure: '23:40', arrival: '22:35', duration: '22h 55m', type: 'Superfast', days: 'Tue, Thu, Sat', distance: '1880 km' },
        { number: '12246', name: 'Howrah Duronto Express', from: 'Howrah', to: 'Yesvantpur', departure: '23:45', arrival: '22:40', duration: '22h 55m', type: 'Superfast', days: 'Mon, Wed, Fri', distance: '1880 km' },
        { number: '12951', name: 'Mumbai Rajdhani Express', from: 'Mumbai Central', to: 'New Delhi', departure: '16:35', arrival: '08:35', duration: '16h 00m', type: 'AC', days: 'Daily', distance: '1384 km' },
        { number: '12952', name: 'New Delhi Rajdhani Express', from: 'New Delhi', to: 'Mumbai Central', departure: '16:25', arrival: '08:30', duration: '16h 05m', type: 'AC', days: 'Daily', distance: '1384 km' },
        { number: '12627', name: 'Karnataka Express', from: 'Bangalore', to: 'New Delhi', departure: '19:20', arrival: '06:00', duration: '34h 40m', type: 'Superfast', days: 'Daily', distance: '2365 km' },
        { number: '12628', name: 'Karnataka Express', from: 'New Delhi', to: 'Bangalore', departure: '20:30', arrival: '07:20', duration: '34h 50m', type: 'Superfast', days: 'Daily', distance: '2365 km' },
        { number: '12313', name: 'Sealdah Rajdhani Express', from: 'Sealdah', to: 'New Delhi', departure: '16:50', arrival: '10:00', duration: '17h 10m', type: 'AC', days: 'Daily', distance: '1452 km' },
        { number: '12314', name: 'New Delhi Rajdhani Express', from: 'New Delhi', to: 'Sealdah', departure: '16:55', arrival: '10:05', duration: '17h 10m', type: 'AC', days: 'Daily', distance: '1452 km' },
        { number: '12433', name: 'Chennai Rajdhani Express', from: 'Chennai Central', to: 'New Delhi', departure: '06:05', arrival: '06:00', duration: '23h 55m', type: 'AC', days: 'Daily', distance: '2175 km' },
        { number: '12434', name: 'New Delhi Rajdhani Express', from: 'New Delhi', to: 'Chennai Central', departure: '16:30', arrival: '16:30', duration: '24h 00m', type: 'AC', days: 'Daily', distance: '2175 km' },
        { number: '12953', name: 'August Kranti Rajdhani Express', from: 'Mumbai Central', to: 'New Delhi', departure: '17:40', arrival: '10:25', duration: '16h 45m', type: 'Superfast', days: 'Daily', distance: '1384 km' },
        { number: '12954', name: 'New Delhi August Kranti Express', from: 'New Delhi', to: 'Mumbai Central', departure: '17:30', arrival: '10:15', duration: '16h 45m', type: 'Superfast', days: 'Daily', distance: '1384 km' },
        { number: '12615', name: 'Grand Trunk Express', from: 'Chennai Central', to: 'New Delhi', departure: '19:15', arrival: '09:10', duration: '37h 55m', type: 'Superfast', days: 'Daily', distance: '2182 km' },
        { number: '12616', name: 'Grand Trunk Express', from: 'New Delhi', to: 'Chennai Central', departure: '16:00', arrival: '06:00', duration: '38h 00m', type: 'Superfast', days: 'Daily', distance: '2182 km' },
        { number: '12303', name: 'Poorva Express', from: 'Howrah', to: 'New Delhi', departure: '07:45', arrival: '05:45', duration: '22h 00m', type: 'Superfast', days: 'Daily', distance: '1450 km' },
        { number: '12304', name: 'Poorva Express', from: 'New Delhi', to: 'Howrah', departure: '16:25', arrival: '14:25', duration: '22h 00m', type: 'Superfast', days: 'Daily', distance: '1450 km' }
    ],

    stations: [
        'New Delhi', 'Mumbai Central', 'Howrah', 'Chennai Central', 'Bangalore',
        'Bhopal', 'Lucknow', 'Patna', 'Ahmedabad', 'Pune', 'Jaipur',
        'Sealdah', 'Yesvantpur', 'Hyderabad', 'Chandigarh', 'Nagpur',
        'Kanpur', 'Agra', 'Varanasi', 'Amritsar', 'Guwahati', 'Bhubaneswar',
        'Kolkata', 'Mumbai CST', 'Secunderabad', 'Visakhapatnam', 'Coimbatore'
    ],

    // Get trains by route
    getTrainsByRoute: function (from, to) {
        if (!from || !to) return this.trains;
        return this.trains.filter(train =>
            train.from.toLowerCase().includes(from.toLowerCase()) &&
            train.to.toLowerCase().includes(to.toLowerCase())
        );
    },

    // Get train by number
    getTrainByNumber: function (number) {
        return this.trains.find(train => train.number === number);
    },

    // Search stations
    searchStations: function (query) {
        if (!query || query.length < 2) return [];
        return this.stations.filter(station =>
            station.toLowerCase().includes(query.toLowerCase())
        );
    },

    // Get popular trains
    getPopularTrains: function () {
        return this.trains.slice(0, 5);
    }
};

// DOM Elements
let fromInput, toInput, fromSuggestions, toSuggestions, journeyDate;

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    // Get DOM elements
    fromInput = document.getElementById('fromStation');
    toInput = document.getElementById('toStation');
    fromSuggestions = document.getElementById('fromSuggestions');
    toSuggestions = document.getElementById('toSuggestions');
    journeyDate = document.getElementById('journeyDate');

    // Set minimum date for journey
    const today = new Date().toISOString().split('T')[0];
    journeyDate.min = today;
    journeyDate.value = today;

    // Initialize event listeners
    initEventListeners();

    // Load popular trains
    loadPopularTrains();
});

// Initialize all event listeners
function initEventListeners() {
    // Station input listeners
    fromInput.addEventListener('input', function (e) {
        showSuggestions(e.target.value, 'from');
    });

    toInput.addEventListener('input', function (e) {
        showSuggestions(e.target.value, 'to');
    });

    // Close suggestions when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.field-group')) {
            fromSuggestions.classList.remove('active');
            toSuggestions.classList.remove('active');
        }
    });

    // Tab click listeners
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            handleTabChange(this.dataset.tab);
        });
    });

    // Quick link listeners
    document.querySelectorAll('.quick-link-card').forEach(card => {
        card.addEventListener('click', function () {
            handleQuickLink(this.dataset.quick);
        });
    });
}

// Show station suggestions
function showSuggestions(query, type) {
    const suggestions = trainDatabase.searchStations(query);
    const suggestionsDiv = type === 'from' ? fromSuggestions : toSuggestions;
    const input = type === 'from' ? fromInput : toInput;

    if (suggestions.length > 0) {
        suggestionsDiv.innerHTML = suggestions.map(station =>
            `<div class="suggestion-item" onclick="selectStation('${station}', '${type}')">${station}</div>`
        ).join('');
        suggestionsDiv.classList.add('active');

        // Position suggestions below input
        const rect = input.getBoundingClientRect();
        suggestionsDiv.style.top = rect.height + 'px';
    } else {
        suggestionsDiv.classList.remove('active');
    }
}

// Select station from suggestions
function selectStation(station, type) {
    if (type === 'from') {
        fromInput.value = station;
        fromSuggestions.classList.remove('active');
    } else {
        toInput.value = station;
        toSuggestions.classList.remove('active');
    }
}

// Swap stations
function swapStations() {
    const temp = fromInput.value;
    fromInput.value = toInput.value;
    toInput.value = temp;

    // Animation effect
    fromInput.style.backgroundColor = 'var(--light-saffron)';
    toInput.style.backgroundColor = 'var(--light-green)';
    setTimeout(() => {
        fromInput.style.backgroundColor = '';
        toInput.style.backgroundColor = '';
    }, 500);
}

// Search trains
function searchTrains() {
    const from = fromInput.value;
    const to = toInput.value;
    const date = journeyDate.value;
    const travelClass = document.getElementById('travelClass').value;

    // Show loading
    document.getElementById('loading').style.display = 'block';

    // Simulate API call
    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';

        const results = trainDatabase.getTrainsByRoute(from, to);

        if (results.length > 0) {
            displayTrainResults(results);
            showNotification(`Found ${results.length} trains from ${from} to ${to}`);
        } else {
            showNotification('No trains found for this route', 'error');
        }
    }, 1500);
}

// Display train results
function displayTrainResults(trains) {
    const container = document.getElementById('trainListContainer');

    if (trains.length === 0) {
        container.innerHTML = '<p class="no-results">No trains found</p>';
        return;
    }

    container.innerHTML = trains.map(train => `
        <div class="train-card fade-in">
            <div class="train-info">
                <h3>${train.name} (${train.number})</h3>
                <p>${train.from} → ${train.to} • ${train.days} • ${train.type}</p>
                <p>Distance: ${train.distance}</p>
            </div>
            <div class="train-timing">
                <div class="time">${train.departure} → ${train.arrival}</div>
                <div>Duration: ${train.duration}</div>
            </div>
            <button class="book-btn" onclick="bookTrain('${train.name}', '${train.number}')">Book Now</button>
        </div>
    `).join('');
}

// Load popular trains
function loadPopularTrains() {
    const popularTrains = trainDatabase.getPopularTrains();
    displayTrainResults(popularTrains);
}

// Book train function
function bookTrain(trainName, trainNumber) {
    const train = trainDatabase.getTrainByNumber(trainNumber);
    if (train) {
        showNotification(`Booking started for ${trainName} (${trainNumber})\nFrom: ${train.from} To: ${train.to}\nDeparture: ${train.departure}`);
    } else {
        showNotification(`Booking started for ${trainName} (${trainNumber})`);
    }
}

// Check PNR function
function checkPNR() {
    const pnr = document.getElementById('pnrInput').value;
    const pnrResult = document.getElementById('pnrResult');

    if (pnr.length === 10 && !isNaN(pnr)) {
        // Simulate PNR check
        const statuses = ['Confirmed', 'RAC', 'Waiting List'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        const coach = ['S1', 'S2', 'S3', 'B1', 'B2', 'A1'][Math.floor(Math.random() * 6)];
        const seat = Math.floor(Math.random() * 72) + 1;

        pnrResult.innerHTML = `
            <div class="pnr-result-card fade-in">
                <h3>PNR Details: ${pnr}</h3>
                <div class="pnr-detail-row">
                    <span class="pnr-label">Train:</span>
                    <span class="pnr-value">Rajdhani Express (12301)</span>
                </div>
                <div class="pnr-detail-row">
                    <span class="pnr-label">Date:</span>
                    <span class="pnr-value">${journeyDate.value}</span>
                </div>
                <div class="pnr-detail-row">
                    <span class="pnr-label">From - To:</span>
                    <span class="pnr-value">New Delhi - Howrah</span>
                </div>
                <div class="pnr-detail-row">
                    <span class="pnr-label">Booking Status:</span>
                    <span class="pnr-value ${randomStatus === 'Confirmed' ? 'confirmed' : ''}">${randomStatus} - ${coach}, ${seat}</span>
                </div>
                <div class="pnr-detail-row">
                    <span class="pnr-label">Current Status:</span>
                    <span class="pnr-value ${randomStatus === 'Confirmed' ? 'confirmed' : ''}">${randomStatus} - ${coach}, ${seat}</span>
                </div>
            </div>
        `;
        pnrResult.style.display = 'block';
    } else {
        showNotification('Please enter a valid 10-digit PNR number', 'error');
    }
}

// Handle tab change
function handleTabChange(tab) {
    const messages = {
        'book': 'Book Ticket section activated',
        'pnr': 'PNR Status section - Please enter your PNR number',
        'schedule': 'Train Schedule - Search by train number or name',
        'cancel': 'Cancel Ticket - Select ticket to cancel'
    };
    showNotification(messages[tab] || `Switched to ${tab} tab`);
}

// Handle quick link clicks
function handleQuickLink(link) {
    const messages = {
        'booking': 'Opening ticket booking portal',
        'food': 'Opening Food on Track - Order food for your journey',
        'hotels': 'Opening Hotel booking - Find hotels near stations',
        'tours': 'Opening Tour Packages - Explore Bharat Darshan',
        'seat': 'Opening Seat Map - View coach layout'
    };
    showNotification(messages[link] || `Opening ${link} section`);
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--green)' : 'var(--saffron)'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Add to body
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add slide out animation
style.textContent += `
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;