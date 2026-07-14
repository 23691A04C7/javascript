// ============================================
// Travel Planner Website
// Part 3A
// ============================================

// Wait until page loads
document.addEventListener("DOMContentLoaded", () => {

    initializeDestinationSearch();
    initializeBudgetCalculator();
    initializeSmoothScroll();

});

// ============================================
// DESTINATION DATA
// ============================================

const destinations = {

    paris: {
        country: "France",
        bestTime: "April - June",
        budget: "₹1,80,000",
        description: "Visit the Eiffel Tower, Louvre Museum, Seine River Cruise and enjoy romantic streets."
    },

    london: {
        country: "United Kingdom",
        bestTime: "May - September",
        budget: "₹2,00,000",
        description: "Explore Big Ben, London Eye, Buckingham Palace and Tower Bridge."
    },

    dubai: {
        country: "UAE",
        bestTime: "November - March",
        budget: "₹90,000",
        description: "Visit Burj Khalifa, Desert Safari, Dubai Mall and Palm Jumeirah."
    },

    tokyo: {
        country: "Japan",
        bestTime: "March - May",
        budget: "₹2,20,000",
        description: "Enjoy cherry blossoms, temples, anime culture and delicious food."
    },

    singapore: {
        country: "Singapore",
        bestTime: "February - April",
        budget: "₹1,10,000",
        description: "Visit Marina Bay Sands, Sentosa Island and Universal Studios."
    },

    sydney: {
        country: "Australia",
        bestTime: "September - November",
        budget: "₹2,40,000",
        description: "Explore Sydney Opera House, Bondi Beach and Harbour Bridge."
    },

    newyork: {
        country: "USA",
        bestTime: "April - June",
        budget: "₹2,50,000",
        description: "Visit Times Square, Statue of Liberty and Central Park."
    },

    rome: {
        country: "Italy",
        bestTime: "April - June",
        budget: "₹1,75,000",
        description: "See the Colosseum, Vatican City and Roman Forum."
    },

    bali: {
        country: "Indonesia",
        bestTime: "April - October",
        budget: "₹70,000",
        description: "Relax at beaches, waterfalls and beautiful temples."
    },

    maldives: {
        country: "Maldives",
        bestTime: "November - April",
        budget: "₹1,40,000",
        description: "Luxury water villas, snorkeling and crystal-clear beaches."
    }

};

// ============================================
// DESTINATION SEARCH
// ============================================

function initializeDestinationSearch() {

    const searchButton = document.getElementById("searchBtn");

    searchButton.addEventListener("click", searchDestination);

    document
        .getElementById("destinationInput")
        .addEventListener("keyup", function(event) {

            if (event.key === "Enter") {
                searchDestination();
            }

        });

}

function searchDestination() {

    const input =
        document
        .getElementById("destinationInput")
        .value
        .trim()
        .toLowerCase();

    const output =
        document.getElementById("destinationText");

    if (input === "") {

        output.innerHTML =
            "Please enter a destination.";

        return;

    }

    if (destinations[input]) {

        const place = destinations[input];

        output.innerHTML =

            "<strong>Country :</strong> " +
            place.country +

            "<br><br>" +

            "<strong>Best Time :</strong> " +
            place.bestTime +

            "<br><br>" +

            "<strong>Estimated Budget :</strong> " +
            place.budget +

            "<br><br>" +

            "<strong>Description :</strong><br>" +
            place.description;

    } else {

        output.innerHTML =
            "Destination not found. Try Paris, Dubai, Tokyo, Bali, London, Rome, Maldives, Sydney, Singapore or NewYork.";

    }

}

// ============================================
// BUDGET CALCULATOR
// ============================================

function initializeBudgetCalculator() {

    document
        .getElementById("calculateBudget")
        .addEventListener("click", calculateBudget);

}

function calculateBudget() {

    let hotel =
        Number(document.getElementById("hotelCost").value) || 0;

    let food =
        Number(document.getElementById("foodCost").value) || 0;

    let transport =
        Number(document.getElementById("transportCost").value) || 0;

    let shopping =
        Number(document.getElementById("shoppingCost").value) || 0;

    let total =
        hotel +
        food +
        transport +
        shopping;

    document.getElementById("totalBudget").innerHTML =

        "Total Budget : ₹ " + total.toLocaleString("en-IN");

}

// ============================================
// SMOOTH NAVIGATION
// ============================================

function initializeSmoothScroll() {

    const links =
        document.querySelectorAll(".navbar a");

    links.forEach(link => {

        link.addEventListener("click", function(event) {

            event.preventDefault();

            const id =
                this.getAttribute("href");

            const section =
                document.querySelector(id);

            window.scrollTo({

                top: section.offsetTop - 80,

                behavior: "smooth"

            });

        });

    });

}

// ============================================
// HEADER SHADOW ON SCROLL
// ============================================

window.addEventListener("scroll", function () {

    const header =
        document.querySelector(".header");

    if (window.scrollY > 100) {

        header.style.boxShadow =
            "0 0 25px gold";

    } else {

        header.style.boxShadow =
            "none";

    }

});

// ============================================
// RANDOM TRAVEL QUOTES
// ============================================

const quotes = [

    "Travel is the only thing you buy that makes you richer.",

    "Adventure awaits.",

    "Explore. Dream. Discover.",

    "Collect moments, not things.",

    "The world is too big to stay in one place.",

    "Life is short. Travel often."

];

setInterval(function () {

    const heroTitle =
        document.querySelector(".hero h1");

    heroTitle.title =
        quotes[Math.floor(Math.random() * quotes.length)];

}, 4000);
// ============================================
// PART 3B
// WEATHER API + LEAFLET MAP
// ============================================

// -------------------------------
// OpenWeatherMap API Key
// -------------------------------

const API_KEY = "YOUR_API_KEY";

// -------------------------------
// Weather Button
// -------------------------------

const weatherButton = document.getElementById("weatherBtn");

if (weatherButton) {

    weatherButton.addEventListener("click", getWeather);

}

// -------------------------------
// Get Weather
// -------------------------------

async function getWeather() {

    const city = document
        .getElementById("cityInput")
        .value
        .trim();

    const result =
        document.getElementById("weatherResult");

    if (city === "") {

        result.innerHTML =
            "Please enter a city name.";

        return;

    }

    result.innerHTML = "Loading weather...";

    try {

        const response =
            await fetch(

                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

            );

        if (!response.ok) {

            throw new Error("City not found");

        }

        const data = await response.json();

        result.innerHTML = `

        <strong>City :</strong> ${data.name}<br><br>

        <strong>Country :</strong> ${data.sys.country}<br><br>

        <strong>Temperature :</strong> ${data.main.temp} °C<br><br>

        <strong>Feels Like :</strong> ${data.main.feels_like} °C<br><br>

        <strong>Humidity :</strong> ${data.main.humidity}%<br><br>

        <strong>Weather :</strong> ${data.weather[0].main}<br><br>

        <strong>Description :</strong> ${data.weather[0].description}<br><br>

        <strong>Wind Speed :</strong> ${data.wind.speed} m/s

        `;

    }

    catch (error) {

        result.innerHTML =

            "Unable to fetch weather information.";

    }

}

// ============================================
// LEAFLET MAP
// ============================================

const map = L.map("mapContainer").setView([20.5937, 78.9629], 4);

L.tileLayer(

    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

    {

        attribution: "&copy; OpenStreetMap Contributors"

    }

).addTo(map);

// ============================================
// DESTINATION COORDINATES
// ============================================

const places = {

    paris: [48.8566, 2.3522],

    london: [51.5074, -0.1278],

    dubai: [25.2048, 55.2708],

    tokyo: [35.6762, 139.6503],

    singapore: [1.3521, 103.8198],

    bali: [-8.3405, 115.0920],

    rome: [41.9028, 12.4964],

    sydney: [-33.8688, 151.2093],

    newyork: [40.7128, -74.0060],

    maldives: [3.2028, 73.2207]

};

let marker = L.marker([20.5937, 78.9629]).addTo(map);

marker.bindPopup("Travel Planner").openPopup();

// ============================================
// SEARCH DESTINATION ON MAP
// ============================================

const searchButtonMap = document.getElementById("searchBtn");

searchButtonMap.addEventListener("click", updateMap);

function updateMap() {

    const location =

        document
        .getElementById("destinationInput")
        .value
        .trim()
        .toLowerCase();

    if (places[location]) {

        map.setView(places[location], 6);

        marker.setLatLng(places[location]);

        marker.bindPopup(

            location.toUpperCase()

        ).openPopup();

    }

}

// ============================================
// MAP CLICK EVENT
// ============================================

map.on("click", function (event) {

    const latitude = event.latlng.lat.toFixed(4);

    const longitude = event.latlng.lng.toFixed(4);

    marker.setLatLng(event.latlng);

    marker.bindPopup(

        `Latitude : ${latitude}<br>Longitude : ${longitude}`

    ).openPopup();

});

// ============================================
// MAP ZOOM CONTROL
// ============================================

map.on("zoomend", function () {

    console.log(

        "Current Zoom Level :",

        map.getZoom()

    );

});

// ============================================
// CURRENT LOCATION
// ============================================

if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            L.circle(

                [latitude, longitude],

                {

                    radius: 500,

                    color: "gold",

                    fillColor: "#FFD700",

                    fillOpacity: 0.4

                }

            ).addTo(map);

        }

    );

}
// ============================================
// PART 3C
// Gallery Effects + Contact Form
// Scroll Button + Extra Features
// ============================================

// ============================================
// GALLERY IMAGE HOVER EFFECT
// ============================================

const galleryImages = document.querySelectorAll(".gallery-card img");

galleryImages.forEach((image) => {

    image.addEventListener("mouseenter", function () {

        this.style.transform = "scale(1.1) rotate(2deg)";
        this.style.transition = "0.5s";

    });

    image.addEventListener("mouseleave", function () {

        this.style.transform = "scale(1) rotate(0deg)";

    });

});

// ============================================
// CONTACT FORM VALIDATION
// ============================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            contactForm.querySelector('input[type="text"]').value.trim();

        const email =
            contactForm.querySelector('input[type="email"]').value.trim();

        const message =
            contactForm.querySelector("textarea").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill in all fields.");

            return;

        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        alert("Thank you! Your message has been sent.");

        contactForm.reset();

    });

}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "30px";
topButton.style.right = "30px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "gold";
topButton.style.color = "#000";
topButton.style.fontSize = "24px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "9999";

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ============================================
// HERO BUTTON ANIMATION
// ============================================

const heroButton = document.querySelector(".btn");

if (heroButton) {

    setInterval(function () {

        heroButton.style.transform = "scale(1.08)";

        setTimeout(function () {

            heroButton.style.transform = "scale(1)";

        }, 500);

    }, 3000);

}

// ============================================
// RANDOM BACKGROUND COLORS FOR CARDS
// ============================================

const cards = document.querySelectorAll(
    ".gallery-card,.destination-card,.weather-card"
);

const backgrounds = [
    "#111111",
    "#1a1a1a",
    "#222222",
    "#2b2b2b"
];

cards.forEach((card) => {

    card.addEventListener("click", function () {

        const randomColor =
            backgrounds[Math.floor(Math.random() * backgrounds.length)];

        this.style.background = randomColor;

    });

});

// ============================================
// LIVE DATE & TIME IN FOOTER
// ============================================

const footer = document.querySelector(".footer-content");

const timeParagraph = document.createElement("p");

footer.appendChild(timeParagraph);

function updateTime() {

    const now = new Date();

    timeParagraph.innerHTML =
        "Current Time : " + now.toLocaleString();

}

updateTime();

setInterval(updateTime, 1000);

// ============================================
// IMAGE FADE-IN ANIMATION
// ============================================

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },

    {

        threshold: 0.3

    }

);

galleryImages.forEach(function (image) {

    image.style.opacity = "0";
    image.style.transform = "translateY(50px)";
    image.style.transition = "1s";

    observer.observe(image);

});

// ============================================
// WELCOME MESSAGE
// ============================================

setTimeout(function () {

    alert("Welcome to the Travel Planner Website!");

}, 1000);

// ============================================
// PAGE LOADING MESSAGE
// ============================================

window.addEventListener("load", function () {

    console.log("Travel Planner Website Loaded Successfully.");

});

// ============================================
// END OF SCRIPT
// ============================================