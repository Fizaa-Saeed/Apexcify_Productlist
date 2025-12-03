// --- Constants for Currency Conversion ---
// Updated rate: 1 USD = 280.425 PKR (using latest data)
const USD_TO_PKR_RATE = 280.425;

// --- Utility Function for Price Formatting ---
function formatPriceInPKR(usdPriceString) {
    // 1. Remove the dollar sign and comma
    const cleanPrice = usdPriceString.replace('$', '').replace(/,/g, '');
    // 2. Convert to a number
    const usdAmount = parseFloat(cleanPrice);
    
    // 3. Perform the conversion
    if (isNaN(usdAmount)) {
        return "Price N/A";
    }
    const pkrAmount = usdAmount * USD_TO_PKR_RATE;

    // 4. Format the final PKR amount (e.g., PKR 32,200,000)
    // The toLocaleString formats it with commas for better readability.
    return pkrAmount.toLocaleString('en-US', {
        style: 'currency',
        currency: 'PKR',
        minimumFractionDigits: 0
    });
}

// --- Product Data (18 items for 3 pages * 6 cards/page) ---
const products = [
    // Page 1 Products
    { 
        id: 1, 
        name: "911 Carrera S (Dolomite Silver)", 
        price: "$115,000", 
        image: "911 carrera s.jpg", 
        // Simple Color: Silver
        color: "Silver" 
    },
    { 
        id: 2, 
        name: "911 Targa 4S (Mint Green)", 
        price: "$130,500", 
        image: "911 targa 4S.jpg", 
        // Simple Color: Green
        color: "Green" 
    },
    { 
        id: 3, 
        name: "718 Cayman GTS (Jet Black)", 
        price: "$85,900", 
        image: "718 cayman.jpg", 
        // Simple Color: Black
        color: "Black" 
    },
    { 
        id: 4, 
        name: "Taycan Turbo S (Chalk Grey)", 
        price: "$185,000", 
        image: "taycan turbo s.jpg", 
        // Simple Color: Grey
        color: "Grey" 
    },
    { 
        id: 5, 
        name: "Macan S (Miami Blue)", 
        price: "$60,200", 
        image: "macan s.jpg", 
        // Simple Color: Blue
        color: "Blue" 
    },
    { 
        id: 6, 
        name: "Cayenne Coupe (Arctic Grey)", 
        price: "$92,800", 
        image: "cayenne coupe.jpg", 
        // Simple Color: Grey
        color: "Grey" 
    },
    // --- Page 2 Products ---
    { 
        id: 7, 
        name: "911 GT3 RS (Volcano Silver)", 
        price: "$240,000", 
        image: "gt3 rs.jpg", 
        // Simple Color: Silver
        color: "Silver" 
    },
    { 
        id: 8, 
        name: "Panamera GTS (Night Grey)", 
        price: "$120,000", 
        image: "panamera.jpg", 
        // Simple Color: Grey
        color: "Grey" 
    },
    { 
        id: 9, 
        name: "718 Spyder (Agate Grey)", 
        price: "$95,500", 
        image: "718 spyder.jpg", 
        // Simple Color: Grey
        color: "Grey" 
    },
    { 
        id: 10, 
        name: "Taycan 4S Cross Turismo (Ice Grey)", 
        price: "$110,000", 
        image: "taycan 4 cross turismo.jpg", 
        // Simple Color: Ice
        color: "Ice" 
    },
    { 
        id: 11, 
        name: "Macan Turbo (Carrara White)", 
        price: "$89,900", 
        image: " macan turbo whitee.jpg", 
        // Simple Color: White
        color: "White" 
    },
    { 
        id: 12, 
        name: "Cayenne S E-Hybrid (Provence Blue)", 
        price: "$105,400", 
        image: "cayenne hybrid.jpg", 
        // Simple Color: Blue
        color: "Blue" 
    },
    // --- Page 3 Products ---
    { 
        id: 13, 
        name: "911 Turbo S Cabriolet (Pale Star)", 
        price: "$210,000", 
        image: "911 cabriolet.jpg", 
        // Simple Color: Pink
        color: "Pink" 
    },
    { 
        id: 14, 
        name: "911 Sport Classic (Gentian Blue)", 
        price: "$270,000", 
        image: "911 sport classic.jpg", 
        // Simple Color: Blue
        color: "Blue" 
    },
    { 
        id: 15, 
        name: "718 GT4 RS (Chalk Grey)", 
        price: "$145,900", 
        image: "718 gt4 rs.jpg", 
        // Simple Color: Grey
        color: "Grey" 
    },
    { 
        id: 16, 
        name: "Taycan 4 Sport Saloon (Mamba Green)", 
        price: "$150,000", 
        image: "taycan sport saloon.jpg", 
        // Simple Color: Green
        color: "Green" 
    },
    { 
        id: 17, 
        name: "Panamera Turbo S E-Hybrid (Pearl White)", 
        price: "$195,000", 
        image: "panamera turbo hybrid.jpg", 
        // Simple Color: White
        color: "White" 
    },
    { 
        id: 18, 
        name: "Cayenne Turbo GT (Neptune Blue)", 
        price: "$175,000", 
        image: "cayenne turbo gt.jpg", 
        // Simple Color: Blue
        color: "Blue" 
    }
];

// --- Constants & State Variables ---
const productsPerPage = 6; 
let currentPage = 0;
const productGrid = document.getElementById('productGrid');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const totalPages = Math.ceil(products.length / productsPerPage); // totalPages will be 3 (18/6)
const ownerName = "Tulip Torque 🏎️"; 

// --- Core Rendering & Utility Functions ---

/**
 * Creates the HTML markup for a single product card.
 */
function createProductCard(product) {
    // Call the formatting function to get the price in PKR
    const pkrPrice = formatPriceInPKR(product.price);

    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-owner">Dealer: ${ownerName}</div>
                <div class="product-price">
                    ${pkrPrice}
                    <small>FREE matching ${product.color} Tulips & Luxury Car Scents</small>
                </div>
            </div>
        </div>
    `;
}

/**
 * Renders the products for the current page.
 */
function renderProducts() {
    // Calculate the start and end indices for the current page
    const start = currentPage * productsPerPage;
    const end = start + productsPerPage;
    const productsToDisplay = products.slice(start, end);

    // Generate HTML for the products
    productGrid.innerHTML = productsToDisplay.map(createProductCard).join('');

    // Update button states
    updatePaginationButtons();
}

/**
 * Updates the disabled state of the NEXT and PREVIOUS buttons.
 */
function updatePaginationButtons() {
    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage >= totalPages - 1;
}

// --- Pagination Logic ---

/**
 * Moves to the next page of products.
 */
function goToNextPage() {
    if (currentPage < totalPages - 1) {
        currentPage++;
        renderProducts();
        // Scroll to the top of the product listing for smoother navigation
        document.getElementById('home-section').scrollIntoView({ behavior: 'smooth' }); 
    }
}

/**
 * Moves to the previous page of products.
 */
function goToPreviousPage() {
    if (currentPage > 0) {
        currentPage--;
        renderProducts();
        // Scroll to the top of the product listing
        document.getElementById('home-section').scrollIntoView({ behavior: 'smooth' });
    }
}

// --- Page/Section Switching Logic ---

/**
 * Handles switching the visible section (Home, About, Contact).
 */
function switchSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        section.classList.add('hidden-section');
        section.classList.remove('active-section');
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    const targetSection = document.getElementById(`${sectionName}-section`);
    const targetLink = document.querySelector(`.nav-link[data-section="${sectionName}"]`);
    
    if (targetSection) {
        targetSection.classList.remove('hidden-section');
        targetSection.classList.add('active-section');
        targetLink.classList.add('active');
        
        // If navigating to Home, ensure products are rendered
        if (sectionName === 'home') {
            renderProducts();
        }
    }
}

// --- Initialization & Event Listeners ---

document.addEventListener('DOMContentLoaded', () => {
    // Initial render and page setup
    switchSection('home');

    // Attach event listeners to the navigation buttons
    nextButton.addEventListener('click', goToNextPage);
    prevButton.addEventListener('click', goToPreviousPage);

    // Attach event listeners for section links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('data-section');
            if (section) {
                switchSection(section);
            }
        });
    });
});