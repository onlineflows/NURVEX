/* =========================================
   NURVEX WEBSITE CONFIGURATION
========================================= */

const CONFIG = {
    whatsapp: "2347047271670",
    flutterwavePaymentUrl: "",
    registrationFee: 500,
    opayAccount: "6112477967"
};


/* =========================================
   FOOD BASKETS
========================================= */

const packages = [
    { name: "Mini Essentials", price: 5000, tag: "Starter" },
    { name: "Essential", price: 10000, tag: "Starter" },
    { name: "Value", price: 15000, tag: "Value" },
    { name: "Smart", price: 20000, tag: "Value" },
    { name: "Smart Plus", price: 25000, tag: "Value" },
    { name: "Complete", price: 30000, tag: "Popular" },
    { name: "Family Starter", price: 35000, tag: "Family" },
    { name: "Family Value", price: 40000, tag: "Family" },
    { name: "Family Plus", price: 45000, tag: "Family" },
    { name: "Standard Household", price: 50000, tag: "Household" },
    { name: "Household Plus", price: 55000, tag: "Household" },
    { name: "Household Complete", price: 60000, tag: "Household" },
    { name: "Extended Household", price: 65000, tag: "Household" },
    { name: "Premium Household", price: 70000, tag: "Premium" },
    { name: "Family Bulk", price: 75000, tag: "Bulk" },
    { name: "Large Household", price: 80000, tag: "Bulk" },
    { name: "Extended Family Plus", price: 85000, tag: "Bulk" },
    { name: "Premium Bulk", price: 90000, tag: "Premium" },
    { name: "Large Family Plus", price: 95000, tag: "Premium" },
    { name: "NURVEX Maximum", price: 100000, tag: "Maximum" }
];


/* =========================================
   MARKET CATEGORIES
========================================= */

const marketItems = [
    {
        name: "Rice & Grains",
        description: "Rice, beans, maize and other grain essentials."
    },
    {
        name: "Cooking Ingredients",
        description: "Cooking oil, palm oil, salt and seasoning."
    },
    {
        name: "Garri & Swallow",
        description: "Garri, semolina, flour and related essentials."
    },
    {
        name: "Pasta & Noodles",
        description: "Spaghetti, macaroni and instant noodles."
    },
    {
        name: "Tomato Products",
        description: "Tomato paste and related cooking ingredients."
    },
    {
        name: "Breakfast Essentials",
        description: "Milk powder, oats, cereals and breakfast foods."
    },
    {
        name: "Spices & Seasoning",
        description: "Ground crayfish, dry pepper and spices."
    },
    {
        name: "Household Food Packs",
        description: "Selected sealed food and grocery essentials."
    }
];


/* =========================================
   HELPERS
========================================= */

function formatMoney(amount) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);
}

function sendWhatsApp(message) {
    const url =
        `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");
}


/* =========================================
   DISPLAY PACKAGES
========================================= */

const packagesGrid = document.getElementById("packagesGrid");

function renderPackages(items) {

    packagesGrid.innerHTML = "";

    if (!items.length) {
        packagesGrid.innerHTML =
            `<p class="empty-message">No matching food basket found.</p>`;
        return;
    }

    items.forEach((item) => {

        const total = item.price + CONFIG.registrationFee;

        const card = document.createElement("article");
        card.className = "package-card";

        card.innerHTML = `
            <span class="package-tag">${item.tag}</span>

            <h3>${item.name}</h3>

            <div class="package-price">
                ${formatMoney(item.price)}
            </div>

            <p class="package-fee">
                + ₦500 registration fee
                <br>
                Total before delivery: ${formatMoney(total)}
            </p>

            <button class="btn btn-primary order-package">
                Select Basket
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            orderPackage(item);
        });

        packagesGrid.appendChild(card);
    });
}


function orderPackage(item) {

    const fullName = prompt("Enter your full name:");

    if (!fullName || !fullName.trim()) return;

    const phone = prompt("Enter your phone number:");

    if (!phone || !phone.trim()) return;

    const fulfilment = prompt(
        "Choose fulfilment:\nType PICKUP or DELIVERY"
    );

    if (!fulfilment) return;

    const amount = item.price + CONFIG.registrationFee;

    const message = `
NURVEX FOOD BASKET ORDER

Package: ${item.name}
Food basket price: ${formatMoney(item.price)}
Registration fee: ${formatMoney(CONFIG.registrationFee)}
Total before delivery: ${formatMoney(amount)}

Customer name: ${fullName}
Phone number: ${phone}
Fulfilment: ${fulfilment}

Please confirm availability, basket contents, delivery arrangements and official payment instructions.

This is an order enquiry, not a confirmed order.
`;

    sendWhatsApp(message);
}

renderPackages(packages);


/* =========================================
   PACKAGE SEARCH AND FILTER
========================================= */

const packageSearch = document.getElementById("packageSearch");
const packageFilter = document.getElementById("packageFilter");

function filterPackages() {

    const searchValue = packageSearch.value.toLowerCase();
    const filterValue = packageFilter.value;

    let filtered = packages.filter((item) =>
        item.name.toLowerCase().includes(searchValue)
    );

    if (filterValue === "low") {
        filtered = filtered.filter(item => item.price <= 25000);
    }

    if (filterValue === "mid") {
        filtered = filtered.filter(item =>
            item.price >= 30000 && item.price <= 60000
        );
    }

    if (filterValue === "high") {
        filtered = filtered.filter(item => item.price >= 65000);
    }

    renderPackages(filtered);
}

packageSearch.addEventListener("input", filterPackages);
packageFilter.addEventListener("change", filterPackages);


/* =========================================
   DISPLAY MARKET
========================================= */

const marketGrid = document.getElementById("marketGrid");

function renderMarket(items) {

    marketGrid.innerHTML = "";

    items.forEach((item) => {

        const card = document.createElement("div");

        card.className = "market-card";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <button type="button">Enquire About Item</button>
        `;

        card.querySelector("button").addEventListener("click", () => {

            const message = `
NURVEX MARKET ENQUIRY

Product category: ${item.name}

I would like to enquire about the availability and current prices of products in this category.

Please provide the available options.
`;

            sendWhatsApp(message);
        });

        marketGrid.appendChild(card);
    });
}

renderMarket(marketItems);


/* =========================================
   MARKET SEARCH
========================================= */

document.getElementById("marketSearch").addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filtered = marketItems.filter(item =>
        item.name.toLowerCase().includes(value) ||
        item.description.toLowerCase().includes(value)
    );

    renderMarket(filtered);
});


/* =========================================
   CUSTOM BUDGET FORM
========================================= */

document.getElementById("customForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customName").value.trim();
    const phone = document.getElementById("customPhone").value.trim();
    const budget = Number(document.getElementById("customAmount").value);
    const items = document.getElementById("customItems").value.trim();
    const fulfilment = document.getElementById("customDelivery").value;
    const notes = document.getElementById("customNotes").value.trim();

    if (budget < 5000 || budget > 100000) {
        alert("Please enter a budget between ₦5,000 and ₦100,000.");
        return;
    }

    const total = budget + CONFIG.registrationFee;

    const message = `
NURVEX CUSTOM FOOD BASKET REQUEST

Customer name: ${name}
Phone number: ${phone}

Food budget: ${formatMoney(budget)}
Registration fee: ${formatMoney(CONFIG.registrationFee)}
Total before delivery: ${formatMoney(total)}

Preferred fulfilment: ${fulfilment}

Requested food items:
${items}

Additional notes:
${notes || "None"}

Please review my request and confirm item availability, quantities and final pricing.

This is a request only. It is not a confirmed order.
`;

    sendWhatsApp(message);
});


/* =========================================
   COPY OPAY ACCOUNT
========================================= */

document.getElementById("copyAccount").addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(CONFIG.opayAccount);

        this.textContent = "Account Number Copied";

        setTimeout(() => {
            this.textContent = "Copy Account Number";
        }, 2500);

    } catch (error) {

        alert("Please copy the account number manually: " + CONFIG.opayAccount);

    }

});


/* =========================================
   FLUTTERWAVE BUTTON
========================================= */

document.getElementById("flutterwaveButton").addEventListener("click", function () {

    if (CONFIG.flutterwavePaymentUrl.trim()) {

        window.open(
            CONFIG.flutterwavePaymentUrl,
            "_blank",
            "noopener"
        );

    } else {

        sendWhatsApp(
            "Hello NURVEX. I would like to request the official Flutterwave payment link for my order."
        );

    }

});


/* =========================================
   PARTNERSHIP / VENDOR / AMBASSADOR
========================================= */

document.querySelectorAll(".enquiry-link").forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const type = this.dataset.type;

        const message = `
NURVEX BUSINESS ENQUIRY

Enquiry type: ${type}

Hello NURVEX. I am interested in this opportunity.

Please provide more information about the requirements and next steps.
`;

        sendWhatsApp(message);

    });

});


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });

});


/* =========================================
   FAQ ACCORDION
========================================= */

document.querySelectorAll(".faq-list details").forEach(detail => {

    detail.addEventListener("toggle", function () {

        if (this.open) {

            document.querySelectorAll(".faq-list details").forEach(other => {

                if (other !== this) {
                    other.open = false;
                }

            });

        }

    });

});


/* =========================================
   FOOTER YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   SIMPLE REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
    ".step-card, .package-card, .market-card, .benefit-card, .person-card"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}
