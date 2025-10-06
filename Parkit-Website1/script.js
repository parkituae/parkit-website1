// Parking Data Structure
const parkingLocations = {
    'dubai-mall': {
        id: 'dubai-mall',
        name: 'Dubai Mall',
        address: 'Downtown Dubai, Dubai, UAE',
        totalSpots: 14000,
        availableSpots: 8500,
        reservedSpots: 1200,
        occupiedSpots: 4300,
        hourlyRate: 15,
        dailyRate: 100,
        facilities: ['Valet Parking', 'EV Charging', 'Disabled Access', 'Security'],
        layout: {
            floors: 4,
            spotsPerFloor: 3500,
            grid: generateParkingGrid(4, 3500, 8500, 1200, 4300)
        },
        status: 'available'
    },
    'mirdif-city-center': {
        id: 'mirdif-city-center',
        name: 'Mirdif City Center',
        address: 'Mirdif, Dubai, UAE',
        totalSpots: 3500,
        availableSpots: 2100,
        reservedSpots: 300,
        occupiedSpots: 1100,
        hourlyRate: 12,
        dailyRate: 80,
        facilities: ['Valet Parking', 'Disabled Access', 'Security', 'Car Wash'],
        layout: {
            floors: 3,
            spotsPerFloor: 1167,
            grid: generateParkingGrid(3, 1167, 2100, 300, 1100)
        },
        status: 'available'
    },
    'dubai-hills-mall': {
        id: 'dubai-hills-mall',
        name: 'Dubai Hills Mall',
        address: 'Dubai Hills Estate, Dubai, UAE',
        totalSpots: 2800,
        availableSpots: 1650,
        reservedSpots: 250,
        occupiedSpots: 900,
        hourlyRate: 10,
        dailyRate: 70,
        facilities: ['Valet Parking', 'EV Charging', 'Disabled Access', 'Security'],
        layout: {
            floors: 2,
            spotsPerFloor: 1400,
            grid: generateParkingGrid(2, 1400, 1650, 250, 900)
        },
        status: 'available'
    },
    'hct-dubai-campus': {
        id: 'hct-dubai-campus',
        name: 'HCT Dubai Campus',
        address: 'Dubai Men\'s College, Dubai, UAE',
        totalSpots: 172,
        availableSpots: 100,
        reservedSpots: 20,
        occupiedSpots: 50,
        hourlyRate: 5,
        dailyRate: 30,
        facilities: ['Student Parking', 'Disabled Access', 'Security'],
        layout: {
            floors: 2,
            spotsPerFloor: 400,
            grid: generateParkingGrid(2, 400, 450, 50, 300, [43, 85, 395, 396, 397])
        },
        status: 'available'
    },
    'city-centre-deira': {
        id: 'city-centre-deira',
        name: 'City Centre Deira',
        address: 'Deira, Dubai, UAE',
        totalSpots: 2200,
        availableSpots: 1300,
        reservedSpots: 200,
        occupiedSpots: 700,
        hourlyRate: 8,
        dailyRate: 50,
        facilities: ['Valet Parking', 'Disabled Access', 'Security'],
        layout: {
            floors: 3,
            spotsPerFloor: 734,
            grid: generateParkingGrid(3, 734, 1300, 200, 700)
        },
        status: 'available'
    },
    'burj-khalifa': {
        id: 'burj-khalifa',
        name: 'Burj Khalifa Parking',
        address: 'Downtown Dubai, Dubai, UAE',
        totalSpots: 1200,
        availableSpots: 650,
        reservedSpots: 150,
        occupiedSpots: 400,
        hourlyRate: 20,
        dailyRate: 120,
        facilities: ['Valet Parking', 'EV Charging', 'Disabled Access', 'Security', 'VIP Parking'],
        layout: {
            floors: 2,
            spotsPerFloor: 600,
            grid: generateParkingGrid(2, 600, 650, 150, 400)
        },
        status: 'limited'
    },
    'dubai-marina-mall': {
        id: 'dubai-marina-mall',
        name: 'Dubai Marina Mall',
        address: 'Dubai Marina, Dubai, UAE',
        totalSpots: 1800,
        availableSpots: 1050,
        reservedSpots: 180,
        occupiedSpots: 570,
        hourlyRate: 12,
        dailyRate: 80,
        facilities: ['Valet Parking', 'EV Charging', 'Disabled Access', 'Security'],
        layout: {
            floors: 2,
            spotsPerFloor: 900,
            grid: generateParkingGrid(2, 900, 1050, 180, 570)
        },
        status: 'available'
    },
    'mock': {
        id: 'mock',
        name: 'MOCK',
        address: 'Test Location, Dubai, UAE',
        totalSpots: 1,
        availableSpots: 1,
        reservedSpots: 0,
        occupiedSpots: 0,
        hourlyRate: 5,
        dailyRate: 30,
        facilities: ['Basic Parking'],
        layout: {
            floors: 1,
            spotsPerFloor: 1,
            grid: generateParkingGrid(1, 1, 1, 0, 0)
        },
        status: 'available'
    }
};

// Generate parking grid data
function generateParkingGrid(floors, spotsPerFloor, available, reserved, occupied, excludedSpots = []) {
    const grid = [];
    let totalSpots = floors * spotsPerFloor;
    let remainingAvailable = available;
    let remainingReserved = reserved;
    let remainingOccupied = occupied;
    
    for (let floor = 0; floor < floors; floor++) {
        const floorSpots = [];
        const spotsInFloor = Math.min(spotsPerFloor, totalSpots - (floor * spotsPerFloor));
        
        for (let spot = 0; spot < spotsInFloor; spot++) {
            const spotNumber = spot + 1;
            
            // Skip excluded spots
            if (excludedSpots.includes(spotNumber)) {
                continue;
            }
            
            let status = 'available';
            
            if (remainingOccupied > 0) {
                status = 'occupied';
                remainingOccupied--;
            } else if (remainingReserved > 0) {
                status = 'reserved';
                remainingReserved--;
            } else if (remainingAvailable > 0) {
                status = 'available';
                remainingAvailable--;
            }
            
            floorSpots.push({
                id: `F${floor + 1}-${spotNumber}`,
                status: status,
                floor: floor + 1,
                number: spotNumber
            });
        }
        
        grid.push(floorSpots);
    }
    
    return grid;
}

// Global variables
let currentLocation = null;
let reservations = JSON.parse(localStorage.getItem('parkit-reservations')) || [];
let currentReservation = null;
let timeLimitInterval = null;
let timeLimitStart = null;

// DOM Elements
const locationsGrid = document.getElementById('locationsGrid');
const parkingModal = document.getElementById('parkingModal');
const reservationModal = document.getElementById('reservationModal');
const paymentModal = document.getElementById('paymentModal');
const arrivalModal = document.getElementById('arrivalModal');
const modalContent = document.getElementById('modalContent');
const modalTitle = document.getElementById('modalTitle');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationSelect = document.getElementById('locationSelect');
const enterBtn = document.getElementById('enterBtn');
const actionPopup = document.getElementById('actionPopup');
const popupView = document.getElementById('popupView');
const reservationForm = document.getElementById('reservationForm');
const reservationsList = document.getElementById('reservationsList');
const toast = document.getElementById('toast');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadParkingLocations();
    loadReservations();
    setupEventListeners();
    updateAvailability();
    populateLocationDropdown();
    
    // Update availability every 30 seconds
    setInterval(updateAvailability, 30000);
});

// Setup event listeners
function setupEventListeners() {
    // Deprecated text search (kept for fallback if any)
    if (searchInput && searchBtn) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keydown', function(e){
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch();
            }
        });
        searchBtn.addEventListener('click', function(e){
            e.preventDefault();
            handleSearch();
        });
    }

    // Enter and popup actions
    if (enterBtn) {
        enterBtn.addEventListener('click', function(e){
            e.preventDefault();
            if (!locationSelect.value) return showToast('Please select a location first.', 'error');
            actionPopup.style.display = 'flex';
        });
    }
    if (popupView) {
        popupView.addEventListener('click', function(){
            if (!locationSelect.value) return;
            actionPopup.style.display = 'none';
            openParkingModal(locationSelect.value);
        });
    }
    // Popup single action goes to layout where user can reserve
    
    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModal);
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            closeModal();
        }
    });
    
    // Reservation form
    reservationForm.addEventListener('submit', handleReservation);
    
    // Payment form
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePayment);
        
        // Add input formatting
        const cardNumberInput = document.getElementById('cardNumber');
        const expiryDateInput = document.getElementById('expiryDate');
        const cvvInput = document.getElementById('cvv');
        
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', function() {
                formatCardNumber(this);
            });
        }
        
        if (expiryDateInput) {
            expiryDateInput.addEventListener('input', function() {
                formatExpiryDate(this);
            });
        }
        
        if (cvvInput) {
            cvvInput.addEventListener('input', function() {
                formatCVV(this);
            });
        }
    }
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('reservationDate').setAttribute('min', today);
}

// Populate dropdown with available locations
function populateLocationDropdown() {
    if (!locationSelect) return;
    locationSelect.innerHTML = '<option value="">Select a parking location...</option>';
    Object.values(parkingLocations).forEach(loc => {
        const opt = document.createElement('option');
        opt.value = loc.id;
        opt.textContent = `${loc.name} (${loc.availableSpots} available)`;
        locationSelect.appendChild(opt);
    });
}

// Load parking locations
function loadParkingLocations() {
    locationsGrid.innerHTML = '';
    
    Object.values(parkingLocations).forEach(location => {
        const locationCard = createLocationCard(location);
        locationsGrid.appendChild(locationCard);
    });
}

// Create location card
function createLocationCard(location) {
    const card = document.createElement('div');
    card.className = 'location-card';
    card.onclick = () => openParkingModal(location);
    
    const availabilityPercentage = Math.round((location.availableSpots / location.totalSpots) * 100);
    const statusClass = availabilityPercentage > 50 ? 'available' : availabilityPercentage > 20 ? 'limited' : 'full';
    const statusText = availabilityPercentage > 50 ? 'Available' : availabilityPercentage > 20 ? 'Limited' : 'Full';
    
    card.innerHTML = `
        <div class="location-header">
            <div>
                <div class="location-name">${location.name}</div>
                <div class="location-address">${location.address}</div>
            </div>
            <div class="location-status status-${statusClass}">${statusText}</div>
        </div>
        
        <div class="location-stats">
            <div class="stat-item">
                <span class="stat-value">${location.totalSpots.toLocaleString()}</span>
                <span class="stat-label">Total Spots</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">${location.availableSpots.toLocaleString()}</span>
                <span class="stat-label">Available</span>
            </div>
            <div class="stat-item">
                <span class="stat-value">${location.reservedSpots.toLocaleString()}</span>
                <span class="stat-label">Reserved</span>
            </div>
        </div>
        
        <div class="location-actions">
            <button class="btn btn-primary" onclick="event.stopPropagation(); openParkingModal('${location.id}')">
                <i class="fas fa-map"></i>
                View Layout/Reserve
            </button>
        </div>
    `;
    
    return card;
}

// Open parking modal
function openParkingModal(locationId) {
    const location = typeof locationId === 'string' ? parkingLocations[locationId] : locationId;
    currentLocation = location;
    
    modalTitle.textContent = `${location.name} - Parking Layout`;
    modalContent.innerHTML = createParkingLayout(location);
    
    parkingModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Create parking layout
function createParkingLayout(location) {
    const layout = location.layout;
    let layoutHTML = `
        <div class="parking-layout">
            <div class="layout-header">
                <h3 class="layout-title">Parking Layout</h3>
                <div class="layout-legend">
                    <div class="legend-item">
                        <div class="legend-color color-available"></div>
                        <span>Available (${location.availableSpots})</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color color-occupied"></div>
                        <span>Occupied (${location.occupiedSpots})</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color color-reserved"></div>
                        <span>Reserved (${location.reservedSpots})</span>
                    </div>
                </div>
            </div>
    `;

    // Create more realistic layout for each floor (block-based)
    layout.grid.forEach((floor, floorIndex) => {
        let blockA, blockB, blockC;
        
        // Special handling for HCT Dubai Campus to move spot 63 to Block B and exclude spot 85
        if (location.id === 'hct-dubai-campus') {
            // Find spot 63 and ensure it goes to Block B, filter out spot 85
            const spot63 = floor.find(spot => spot.number === 63);
            const otherSpots = floor.filter(spot => spot.number !== 63 && spot.number !== 85);
            
            const third = Math.ceil(otherSpots.length / 3);
            blockA = otherSpots.slice(0, third);
            blockB = otherSpots.slice(third, third * 2);
            blockC = otherSpots.slice(third * 2);
            
            // Insert spot 63 into Block B (only if it exists and wasn't excluded)
            if (spot63) {
                blockB.push(spot63);
            }
        } else {
            // Default distribution for other locations
            const third = Math.ceil(floor.length / 3);
            blockA = floor.slice(0, third);
            blockB = floor.slice(third, third * 2);
            blockC = floor.slice(third * 2);
        }

        // Global counter for continuous numbering across all blocks
        let globalSpotCounter = 1;

        const renderBlock = (spots, blockType = '') => {
            let blockClass = 'block-grid';
            if (blockType === 'c') {
                blockClass += ' block-c';
            }
            let html = `<div class="${blockClass}">`;
            const isHctFloor1Or2 = (location.id === 'hct-dubai-campus' && spots.length > 0 && (spots[0].floor === 1 || spots[0].floor === 2));
                const hiddenSpots = [23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,143];
            
            if (isHctFloor1Or2) {
                // Apply same layout (spots 1-22) to all blocks
                const spots1to22 = spots.filter(spot => spot.number >= 1 && spot.number <= 22);
                const otherSpots = spots.filter(spot => spot.number > 22);
                
                // Render spots 1-22 one per row for all blocks
                spots1to22.forEach(spot => {
                    if (hiddenSpots.includes(spot.number)) {
                        html += '<div class="parking-spot-hidden"></div>';
                    } else {
                        // Create new sequential ID for this spot
                        const newSpotId = `F${floorIndex + 1}-${globalSpotCounter}`;
                        html += `
                            <div class="parking-spot-single ${spot.status}" 
                                title="Spot ${newSpotId} - ${spot.status.charAt(0).toUpperCase() + spot.status.slice(1)}"
                                onclick="selectParkingSpot('${newSpotId}', '${spot.status}')">${globalSpotCounter}</div>
                        `;
                        globalSpotCounter++;
                    }
                });
                
                // Handle remaining spots (22+) with the original logic
                if (otherSpots.length > 0) {
                    const spotsPerRow = 6;
                    const rows = Math.ceil(otherSpots.length / spotsPerRow);
                    
                    for (let row = 0; row < rows; row++) {
                        const rowStart = row * spotsPerRow;
                        const rowSpots = otherSpots.slice(rowStart, rowStart + spotsPerRow);
                        
                        // First 3 spots in row - merge into one large spot
                        const firstThree = rowSpots.slice(0, 3);
                        const firstSpot = firstThree[0];
                        const hasHiddenInFirstThree = firstThree.some(spot => hiddenSpots.includes(spot.number));
                        
                        if (firstSpot && !hasHiddenInFirstThree) {
                            // Create new sequential ID for this merged spot
                            const newSpotId = `F${floorIndex + 1}-${globalSpotCounter}`;
                            html += `
                                <div class="parking-spot-merged ${firstSpot.status}" 
                                    title="Spot ${newSpotId} - ${firstSpot.status.charAt(0).toUpperCase() + firstSpot.status.slice(1)}"
                                    onclick="selectParkingSpot('${newSpotId}', '${firstSpot.status}')">${globalSpotCounter}</div>
                            `;
                            globalSpotCounter++;
                        } else {
                            // If any spot in the first three is hidden, hide the entire merged group
                            html += '<div class="parking-spot-hidden"></div>';
                        }
                        
                        // Remaining spots in row (4th, 5th, 6th) - only show merged spots 144-266
                        for (let i = 3; i < rowSpots.length; i++) {
                            const spot = rowSpots[i];
                            if (hiddenSpots.includes(spot.number)) {
                                html += '<div class="parking-spot-hidden"></div>';
                            } else if (spot.number >= 144 && spot.number <= 266) {
                                // Merge spots 144-266 in groups of 3
                                const groupStart = Math.floor((spot.number - 144) / 3) * 3 + 144;
                                const isGroupStart = (spot.number === groupStart);
                                
                                if (isGroupStart) {
                                    const groupSpots = rowSpots.filter(s => s.number >= groupStart && s.number < groupStart + 3);
                                    const groupFirstSpot = groupSpots[0];
                                    const hasHiddenInGroup = groupSpots.some(s => hiddenSpots.includes(s.number));
                                    
                                    if (groupFirstSpot && !hasHiddenInGroup) {
                                        // Create new sequential ID for this merged spot
                                        const newSpotId = `F${floorIndex + 1}-${globalSpotCounter}`;
                                        html += `
                                            <div class="parking-spot-merged ${groupFirstSpot.status}" 
                                                title="Spot ${newSpotId} - ${groupFirstSpot.status.charAt(0).toUpperCase() + groupFirstSpot.status.slice(1)}"
                                                onclick="selectParkingSpot('${newSpotId}', '${groupFirstSpot.status}')">${globalSpotCounter}</div>
                                        `;
                                        globalSpotCounter++;
                                    } else {
                                        // If any spot in the group is hidden, hide the entire merged group
                                        html += '<div class="parking-spot-hidden"></div>';
                                    }
                                }
                                // Skip rendering for the 2nd and 3rd spots in the group (they're already merged)
                            } else {
                                // Hide all other individual spots that are not merged
                                html += '<div class="parking-spot-hidden"></div>';
                            }
                        }
                    }
                }
            } else {
                // Regular rendering for other floors/locations
                spots.forEach((spot) => {
                    html += `
                        <div class="parking-spot ${spot.status}" 
                            title="Spot ${spot.id} - ${spot.status.charAt(0).toUpperCase() + spot.status.slice(1)}"
                            onclick="selectParkingSpot('${spot.id}', '${spot.status}')">${spot.number}</div>
                    `;
                });
            }
            
            html += '</div>';
            return html;
        };

        // Custom floor names for HCT Dubai Campus
        let floorTitle;
        if (location.id === 'hct-dubai-campus') {
            floorTitle = floorIndex === 0 ? 'Business Parking' : 'Engineering Parking';
        } else {
            floorTitle = `Floor ${floorIndex + 1}`;
        }

        layoutHTML += `
            <div class="floor-section">
                <h4>${floorTitle}</h4>
                <div class="realistic-layout">
                    ${renderBlock(blockA, 'a')}
                    <div class="drive-aisle"></div>
                    ${renderBlock(blockB, 'b')}
                    <div class="drive-aisle"></div>
                    ${renderBlock(blockC, 'c')}
                </div>
            </div>
        `;
    });

    layoutHTML += `
        </div>
        
        <div class="location-details">
            <h4>Location Details</h4>
            <div class="details-grid">
                <div class="detail-item">
                    <strong>Address:</strong> ${location.address}
                </div>
                <div class="detail-item">
                    <strong>Facilities:</strong> ${location.facilities.join(', ')}
                </div>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="btn btn-primary" onclick="openReservationModal('${location.id}')">
                <i class="fas fa-calendar-plus"></i>
                Reserve Parking
            </button>
        </div>
    `;
    
    return layoutHTML;
}

// Select parking spot
function selectParkingSpot(spotId, status) {
    if (status === 'available') {
        showToast(`Spot ${spotId} selected! You can now reserve it.`, 'success');
        openReservationModal(currentLocation.id);
    } else if (status === 'occupied') {
        showToast('This spot is currently occupied.', 'error');
    } else if (status === 'reserved') {
        showToast('This spot is already reserved.', 'error');
    }
}

// Open reservation modal
function openReservationModal(locationId) {
    const location = parkingLocations[locationId];
    currentLocation = location;
    
    // Set default values
    document.getElementById('reservationDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('reservationTime').value = new Date().toTimeString().slice(0, 5);
    
    reservationModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Close parking modal if open
    parkingModal.style.display = 'none';
}

// Handle reservation form submission
function handleReservation(event) {
    event.preventDefault();
    
    const formData = {
        locationId: currentLocation.id,
        locationName: currentLocation.name,
        customerName: document.getElementById('customerName').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerPhone: document.getElementById('customerPhone').value,
        vehicleNumber: document.getElementById('vehicleNumber').value,
        reservationDate: document.getElementById('reservationDate').value,
        reservationTime: document.getElementById('reservationTime').value,
        duration: 1, // Default duration of 1 hour
        specialRequests: document.getElementById('specialRequests').value,
        reservationId: generateReservationId(),
        spotId: generateSpotId(), // Generate a spot ID for the reservation
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };
    
    // Validate form
    if (!validateReservationForm(formData)) {
        return;
    }
    
    // Add reservation
    reservations.push(formData);
    localStorage.setItem('parkit-reservations', JSON.stringify(reservations));
    
    // Update parking availability
    updateParkingAvailability(currentLocation.id, 1);
    
    // Close reservation modal and show payment modal
    reservationModal.style.display = 'none';
    openPaymentModal();
    
    // Reset form
    reservationForm.reset();
    
    // Reload reservations
    loadReservations();
    loadParkingLocations();
}

// Validate reservation form
function validateReservationForm(data) {
    if (!data.customerName.trim()) {
        showToast('Please enter your full name.', 'error');
        return false;
    }
    
    if (!data.customerEmail.trim() || !isValidEmail(data.customerEmail)) {
        showToast('Please enter a valid email address.', 'error');
        return false;
    }
    
    if (!data.customerPhone.trim()) {
        showToast('Please enter your phone number.', 'error');
        return false;
    }
    
    if (!data.vehicleNumber.trim()) {
        showToast('Please enter your vehicle number.', 'error');
        return false;
    }
    
    if (!data.reservationDate) {
        showToast('Please select a date.', 'error');
        return false;
    }
    
    if (!data.reservationTime) {
        showToast('Please select a time.', 'error');
        return false;
    }
    
    
    // Check if date is in the past
    const selectedDate = new Date(data.reservationDate + ' ' + data.reservationTime);
    if (selectedDate < new Date()) {
        showToast('Please select a future date and time.', 'error');
        return false;
    }
    
    return true;
}

// Generate reservation ID
function generateReservationId() {
    return 'PKT-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
}

// Generate spot ID
function generateSpotId() {
    return 'SPOT-' + Math.floor(Math.random() * 1000) + 1;
}

// Update parking availability
function updateParkingAvailability(locationId, change) {
    const location = parkingLocations[locationId];
    location.availableSpots -= change;
    location.reservedSpots += change;
    
    // Update status
    const availabilityPercentage = (location.availableSpots / location.totalSpots) * 100;
    if (availabilityPercentage > 50) {
        location.status = 'available';
    } else if (availabilityPercentage > 20) {
        location.status = 'limited';
    } else {
        location.status = 'full';
    }
}

// Load reservations
function loadReservations() {
    if (reservations.length === 0) {
        reservationsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-calendar-check"></i>
                <h3>No reservations yet</h3>
                <p>Book your first parking spot to see your reservations here</p>
            </div>
        `;
        return;
    }
    
    reservationsList.innerHTML = '';
    
    reservations.forEach(reservation => {
        const reservationCard = createReservationCard(reservation);
        reservationsList.appendChild(reservationCard);
    });
}

// Create reservation card
function createReservationCard(reservation) {
    const card = document.createElement('div');
    card.className = 'reservation-card';
    
    const location = parkingLocations[reservation.locationId];
    const startTime = new Date(reservation.reservationDate + ' ' + reservation.reservationTime);
    const endTime = new Date(startTime.getTime() + (reservation.duration * 60 * 60 * 1000));
    
    card.innerHTML = `
        <div class="reservation-info">
            <div class="reservation-location">${reservation.locationName}</div>
            <div class="reservation-details">
                <strong>Date:</strong> ${startTime.toLocaleDateString()} | 
                <strong>Time:</strong> ${startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - ${endTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} | 
                <strong>Duration:</strong> ${reservation.duration} hour(s) | 
                <strong>Vehicle:</strong> ${reservation.vehicleNumber}
            </div>
            <div class="reservation-status status-${reservation.status}">${reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}</div>
        </div>
        <div class="reservation-actions">
            <button class="btn btn-secondary" onclick="viewReservationDetails('${reservation.reservationId}')">
                <i class="fas fa-eye"></i>
                View
            </button>
            <button class="btn btn-secondary" onclick="cancelReservation('${reservation.reservationId}')">
                <i class="fas fa-times"></i>
                Cancel
            </button>
        </div>
    `;
    
    return card;
}

// View reservation details
function viewReservationDetails(reservationId) {
    const reservation = reservations.find(r => r.reservationId === reservationId);
    if (!reservation) return;
    
    const location = parkingLocations[reservation.locationId];
    const startTime = new Date(reservation.reservationDate + ' ' + reservation.reservationTime);
    const endTime = new Date(startTime.getTime() + (reservation.duration * 60 * 60 * 1000));
    
    modalTitle.textContent = 'Reservation Details';
    modalContent.innerHTML = `
        <div class="reservation-details-modal">
            <div class="reservation-header">
                <h3>Reservation ID: ${reservation.reservationId}</h3>
                <div class="reservation-status status-${reservation.status}">${reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}</div>
            </div>
            
            <div class="reservation-info-grid">
                <div class="info-section">
                    <h4>Location Details</h4>
                    <p><strong>Location:</strong> ${reservation.locationName}</p>
                    <p><strong>Address:</strong> ${location.address}</p>
                </div>
                
                <div class="info-section">
                    <h4>Booking Details</h4>
                    <p><strong>Date:</strong> ${startTime.toLocaleDateString()}</p>
                    <p><strong>Time:</strong> ${startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - ${endTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    <p><strong>Duration:</strong> ${reservation.duration} hour(s)</p>
                </div>
                
                <div class="info-section">
                    <h4>Customer Details</h4>
                    <p><strong>Name:</strong> ${reservation.customerName}</p>
                    <p><strong>Email:</strong> ${reservation.customerEmail}</p>
                    <p><strong>Phone:</strong> ${reservation.customerPhone}</p>
                    <p><strong>Vehicle:</strong> ${reservation.vehicleNumber}</p>
                </div>
                
                ${reservation.specialRequests ? `
                <div class="info-section">
                    <h4>Special Requests</h4>
                    <p>${reservation.specialRequests}</p>
                </div>
                ` : ''}
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Close</button>
                <button class="btn btn-primary" onclick="printReservation('${reservation.reservationId}')">
                    <i class="fas fa-print"></i>
                    Print
                </button>
            </div>
        </div>
    `;
    
    parkingModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Cancel reservation
function cancelReservation(reservationId) {
    if (confirm('Are you sure you want to cancel this reservation?')) {
        const reservationIndex = reservations.findIndex(r => r.reservationId === reservationId);
        if (reservationIndex !== -1) {
            const reservation = reservations[reservationIndex];
            
            // Update parking availability
            updateParkingAvailability(reservation.locationId, -1);
            
            // Remove reservation
            reservations.splice(reservationIndex, 1);
            localStorage.setItem('parkit-reservations', JSON.stringify(reservations));
            
            showToast('Reservation cancelled successfully.', 'success');
            loadReservations();
            loadParkingLocations();
        }
    }
}

// Print reservation
function printReservation(reservationId) {
    const reservation = reservations.find(r => r.reservationId === reservationId);
    if (!reservation) return;
    
    const printWindow = window.open('', '_blank');
    const location = parkingLocations[reservation.locationId];
    const startTime = new Date(reservation.reservationDate + ' ' + reservation.reservationTime);
    const endTime = new Date(startTime.getTime() + (reservation.duration * 60 * 60 * 1000));
    
    printWindow.document.write(`
        <html>
            <head>
                <title>Parkit Reservation - ${reservation.reservationId}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .reservation-details { margin: 20px 0; }
                    .section { margin: 15px 0; }
                    .section h3 { color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 5px; }
                    .detail { margin: 5px 0; }
                    .footer { margin-top: 30px; text-align: center; color: #666; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Parkit - Parking Reservation</h1>
                    <h2>Reservation ID: ${reservation.reservationId}</h2>
                </div>
                
                <div class="reservation-details">
                    <div class="section">
                        <h3>Location Details</h3>
                        <div class="detail"><strong>Location:</strong> ${reservation.locationName}</div>
                        <div class="detail"><strong>Address:</strong> ${location.address}</div>
                    </div>
                    
                    <div class="section">
                        <h3>Booking Details</h3>
                        <div class="detail"><strong>Date:</strong> ${startTime.toLocaleDateString()}</div>
                        <div class="detail"><strong>Time:</strong> ${startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - ${endTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                        <div class="detail"><strong>Duration:</strong> ${reservation.duration} hour(s)</div>
                    </div>
                    
                    <div class="section">
                        <h3>Customer Details</h3>
                        <div class="detail"><strong>Name:</strong> ${reservation.customerName}</div>
                        <div class="detail"><strong>Email:</strong> ${reservation.customerEmail}</div>
                        <div class="detail"><strong>Phone:</strong> ${reservation.customerPhone}</div>
                        <div class="detail"><strong>Vehicle:</strong> ${reservation.vehicleNumber}</div>
                    </div>
                </div>
                
                <div class="footer">
                    <p>Thank you for using Parkit!</p>
                    <p>For support, contact us at support@parkit.ae</p>
                </div>
            </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (!searchTerm) {
        loadParkingLocations();
        const locSection = document.getElementById('locations');
        if (locSection) locSection.scrollIntoView({behavior:'smooth'});
        return;
    }
    
    const filteredLocations = Object.values(parkingLocations).filter(location => 
        location.name.toLowerCase().includes(searchTerm) ||
        location.address.toLowerCase().includes(searchTerm)
    );
    
    locationsGrid.innerHTML = '';
    filteredLocations.forEach(location => {
        const locationCard = createLocationCard(location);
        locationsGrid.appendChild(locationCard);
    });

    const locSection = document.getElementById('locations');
    if (locSection) locSection.scrollIntoView({behavior:'smooth'});
}

// Handle navigation
function handleNavigation(event) {
    event.preventDefault();
    const targetId = event.target.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        event.target.classList.add('active');
    }
}

// Close modal
function closeModal() {
    parkingModal.style.display = 'none';
    reservationModal.style.display = 'none';
    paymentModal.style.display = 'none';
    arrivalModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Open payment modal
function openPaymentModal() {
    paymentModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close payment modal
function closePaymentModal() {
    paymentModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Handle payment form submission
function handlePayment(event) {
    event.preventDefault();
    
    const paymentData = {
        cardType: document.getElementById('cardType').value,
        cardNumber: document.getElementById('cardNumber').value,
        expiryDate: document.getElementById('expiryDate').value,
        cvv: document.getElementById('cvv').value,
        cardholderName: document.getElementById('cardholderName').value,
        billingAddress: document.getElementById('billingAddress').value,
        city: document.getElementById('city').value,
        postalCode: document.getElementById('postalCode').value,
        country: document.getElementById('country').value
    };
    
    // Validate payment form
    if (!validatePaymentForm(paymentData)) {
        return;
    }
    
    // Simulate payment processing
    showPaymentProcessing();
    
    // Simulate payment success after 2 seconds
    setTimeout(() => {
        showPaymentSuccess();
    }, 2000);
}

// Validate payment form
function validatePaymentForm(data) {
    if (!data.cardType) {
        showToast('Please select a card type.', 'error');
        return false;
    }
    
    if (!data.cardNumber || data.cardNumber.replace(/\s/g, '').length < 13) {
        showToast('Please enter a valid card number.', 'error');
        return false;
    }
    
    if (!data.expiryDate || !/^\d{2}\/\d{2}$/.test(data.expiryDate)) {
        showToast('Please enter a valid expiry date (MM/YY).', 'error');
        return false;
    }
    
    if (!data.cvv || data.cvv.length < 3) {
        showToast('Please enter a valid CVV.', 'error');
        return false;
    }
    
    if (!data.cardholderName.trim()) {
        showToast('Please enter the cardholder name.', 'error');
        return false;
    }
    
    if (!data.billingAddress.trim()) {
        showToast('Please enter your billing address.', 'error');
        return false;
    }
    
    if (!data.city.trim()) {
        showToast('Please enter your city.', 'error');
        return false;
    }
    
    if (!data.postalCode.trim()) {
        showToast('Please enter your postal code.', 'error');
        return false;
    }
    
    if (!data.country) {
        showToast('Please select your country.', 'error');
        return false;
    }
    
    return true;
}

// Show payment processing
function showPaymentProcessing() {
    const submitBtn = document.querySelector('#paymentForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    // Store original text for later use
    submitBtn.dataset.originalText = originalText;
}

// Show payment success
function showPaymentSuccess() {
    // Reset button
    const submitBtn = document.querySelector('#paymentForm button[type="submit"]');
    submitBtn.disabled = false;
    submitBtn.innerHTML = submitBtn.dataset.originalText;
    
    // Show success message
    showToast('Payment successful! Your reservation is confirmed.', 'success');
    
    // Close payment modal and start time limit
    closePaymentModal();
    startTimeLimit();
}

// Format card number input
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    if (formattedValue.length > 19) {
        formattedValue = formattedValue.substr(0, 19);
    }
    input.value = formattedValue;
}

// Format expiry date input
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// Format CVV input
function formatCVV(input) {
    let value = input.value.replace(/\D/g, '');
    input.value = value;
}

// Time Limit System Functions
function startTimeLimit() {
    // Get the latest reservation
    currentReservation = reservations[reservations.length - 1];
    if (!currentReservation) return;
    
    // Set time limit start time
    timeLimitStart = new Date();
    
    // Open arrival modal
    openArrivalModal();
    
    // Start countdown
    startCountdown();
}

function openArrivalModal() {
    if (!currentReservation) return;
    
    // Populate arrival modal with reservation details
    document.getElementById('arrivalLocation').textContent = currentReservation.locationName;
    document.getElementById('arrivalSpot').textContent = `Spot ${currentReservation.spotId || 'N/A'}`;
    
    const startTime = new Date(currentReservation.reservationDate + ' ' + currentReservation.reservationTime);
    document.getElementById('arrivalDateTime').textContent = startTime.toLocaleString();
    
    // Show modal
    arrivalModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeArrivalModal() {
    arrivalModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Clear countdown
    if (timeLimitInterval) {
        clearInterval(timeLimitInterval);
        timeLimitInterval = null;
    }
}

function startCountdown() {
    const timeLimitMinutes = 20; // 20 minutes
    const timeLimitMs = timeLimitMinutes * 60 * 1000;
    
    timeLimitInterval = setInterval(() => {
        const now = new Date();
        const elapsed = now - timeLimitStart;
        const remaining = timeLimitMs - elapsed;
        
        if (remaining <= 0) {
            // Time limit exceeded
            handleTimeLimitExceeded();
            return;
        }
        
        // Update countdown display
        const minutes = Math.floor(remaining / (60 * 1000));
        const seconds = Math.floor((remaining % (60 * 1000)) / 1000);
        const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const timeRemainingElement = document.getElementById('timeRemaining');
        if (timeRemainingElement) {
            timeRemainingElement.textContent = timeString;
        }
    }, 1000);
}

function handleTimeLimitExceeded() {
    // Clear countdown
    if (timeLimitInterval) {
        clearInterval(timeLimitInterval);
        timeLimitInterval = null;
    }
    
    // Cancel reservation
    if (currentReservation) {
        currentReservation.status = 'cancelled';
        currentReservation.cancellationReason = 'Time limit exceeded';
        currentReservation.cancelledAt = new Date().toISOString();
        
        // Update in localStorage
        localStorage.setItem('parkit-reservations', JSON.stringify(reservations));
        
        // Update parking availability
        updateParkingAvailability(currentReservation.locationId, -1);
        
        // Process refund
        processRefund(currentReservation, 'Time limit exceeded - automatic cancellation');
        
        // Show notification
        showToast('Reservation cancelled due to time limit. Refund processed.', 'error');
        
        // Close modal
        closeArrivalModal();
        
        // Reload data
        loadReservations();
        loadParkingLocations();
    }
}

function confirmArrival() {
    if (!currentReservation) return;
    
    // Clear countdown
    if (timeLimitInterval) {
        clearInterval(timeLimitInterval);
        timeLimitInterval = null;
    }
    
    // Update reservation status
    currentReservation.status = 'arrived';
    currentReservation.arrivedAt = new Date().toISOString();
    
    // Update in localStorage
    localStorage.setItem('parkit-reservations', JSON.stringify(reservations));
    
    // Process refund
    processRefund(currentReservation, 'Arrival confirmed');
    
    // Show success message
    showToast('Arrival confirmed! Your payment has been refunded.', 'success');
    
    // Close modal
    closeArrivalModal();
    
    // Reload data
    loadReservations();
    loadParkingLocations();
}

function processRefund(reservation, reason) {
    // Simulate refund processing
    const refundData = {
        reservationId: reservation.reservationId,
        amount: 5.00,
        currency: 'AED',
        reason: reason,
        processedAt: new Date().toISOString(),
        status: 'completed'
    };
    
    // Store refund record
    let refunds = JSON.parse(localStorage.getItem('parkit-refunds')) || [];
    refunds.push(refundData);
    localStorage.setItem('parkit-refunds', JSON.stringify(refunds));
    
    // Log refund (in real app, this would be sent to payment processor)
    console.log('Refund processed:', refundData);
}

// Show toast notification
function showToast(message, type = 'success') {
    const toastElement = document.getElementById('toast');
    const toastIcon = toastElement.querySelector('.toast-icon');
    const toastMessage = toastElement.querySelector('.toast-message');
    
    toastElement.className = `toast ${type}`;
    toastMessage.textContent = message;
    
    if (type === 'success') {
        toastIcon.className = 'toast-icon fas fa-check-circle';
    } else if (type === 'error') {
        toastIcon.className = 'toast-icon fas fa-exclamation-circle';
    }
    
    toastElement.classList.add('show');
    
    setTimeout(() => {
        toastElement.classList.remove('show');
    }, 4000);
}

// Update availability (simulate real-time updates)
function updateAvailability() {
    Object.values(parkingLocations).forEach(location => {
        // Simulate some random changes in availability
        const change = Math.floor(Math.random() * 10) - 5; // -5 to +5
        const newAvailable = Math.max(0, Math.min(location.totalSpots, location.availableSpots + change));
        const newOccupied = location.totalSpots - newAvailable - location.reservedSpots;
        
        location.availableSpots = newAvailable;
        location.occupiedSpots = Math.max(0, newOccupied);
        
        // Update status
        const availabilityPercentage = (location.availableSpots / location.totalSpots) * 100;
        if (availabilityPercentage > 50) {
            location.status = 'available';
        } else if (availabilityPercentage > 20) {
            location.status = 'limited';
        } else {
            location.status = 'full';
        }
    });
    
    // Reload locations if they're currently displayed
    if (locationsGrid.children.length > 0) {
        loadParkingLocations();
    }

    // Refresh dropdown counts
    populateLocationDropdown();
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Contact form handler
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    showToast('Thank you for your message! We\'ll get back to you soon.', 'success');
    this.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some CSS for the new elements
const additionalStyles = `
    .floor-section {
        margin: 2rem 0;
    }
    
    .floor-section h4 {
        color: var(--text-primary);
        margin-bottom: 1rem;
        font-size: 1.125rem;
        font-weight: 600;
    }
    
    .location-details {
        margin: 2rem 0;
        padding: 1.5rem;
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
    }
    
    .location-details h4 {
        color: var(--text-primary);
        margin-bottom: 1rem;
        font-size: 1.125rem;
        font-weight: 600;
    }
    
    .details-grid {
        display: grid;
        gap: 0.75rem;
    }
    
    .detail-item {
        color: var(--text-secondary);
        font-size: 0.875rem;
    }
    
    .modal-actions {
        margin-top: 2rem;
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
    }
    
    .reservation-details-modal {
        max-width: 600px;
    }
    
    .reservation-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .reservation-header h3 {
        color: var(--text-primary);
        font-size: 1.25rem;
        font-weight: 600;
    }
    
    .reservation-info-grid {
        display: grid;
        gap: 1.5rem;
    }
    
    .info-section h4 {
        color: var(--primary-color);
        margin-bottom: 0.75rem;
        font-size: 1rem;
        font-weight: 600;
    }
    
    .info-section p {
        margin: 0.25rem 0;
        color: var(--text-secondary);
        font-size: 0.875rem;
    }
`;

// Add the additional styles to the page
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

