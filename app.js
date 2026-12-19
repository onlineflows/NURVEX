/* =========================================
   NURVEX CONFIGURATION
========================================= */

const CONFIG = {
    registrationFee: 500,
    opayAccount: "6112477967",
    flutterwavePaymentUrl: ""
};


/* =========================================
   PARTNER DIRECTORY
   Add future partners here.
========================================= */

const partners = [

    {
        name: "Nduka, Favour Chinecherem",
        role: "Founder / CEO",
        initials: "NF",
        whatsapp: "2347047271670"
    },

    {
        name: "Nwajesus, Victor Chukwuemeka",
        role: "Operations & Logistics Partner",
        initials: "NV",
        whatsapp: "2348130702433"
    },

    {
        name: "Sarah Raphael",
        role: "Customer Relations Partner",
        initials: "SR",
        whatsapp: "2347014638821"
    }

];


/* =========================================
   SPLASH SCREEN
========================================= */

document.body.classList.add("splash-active");

function hideSplashScreen() {

    const splash = document.getElementById("splashScreen");

    if (!splash || splash.classList.contains("hide")) return;

    splash.classList.add("hide");

    document.body.classList.remove("splash-active");

    setTimeout(() => {
        splash.style.display = "none";
    }, 700);

}

function startSplashScreen() {

    const minimumDelay = 10000;

    const startTime = Date.now();

    function finishLoading() {

        const elapsed = Date.now() - startTime;

        const remainingDelay = Math.max(
            0,
            minimumDelay - elapsed
        );

        setTimeout(hideSplashScreen, remainingDelay);

    }

    if (document.readyState === "complete") {

        finishLoading();

    } else {

        window.addEventListener(
            "load",
            finishLoading,
            { once: true }
        );

    }

    // Fallback in case an external resource delays the load event.
    setTimeout(hideSplashScreen, 15000);

}

startSplashScreen();


/* =========================================
   GENERAL HELPERS
========================================= */

function formatMoney(amount) {

    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(amount);

}


/* =========================================
   PARTNER MODAL
========================================= */

const partnerModal = document.getElementById("partnerModal");

const partnerList = document.getElementById("partnerSelectionList");

const closePartnerModal = document.getElementById("closePartnerModal");

const partnerModalOverlay = document.getElementById("partnerModalOverlay");

let pendingWhatsAppMessage = "";


function renderPartners() {

    partnerList.innerHTML = "";

    partners.forEach((partner, index) => {

        const partnerCard = document.createElement("div");

        partnerCard.className = "partner-option";

        partnerCard.innerHTML = `
            <div class="partner-avatar">
                ${partner.initials}
            </div>

            <div class="partner-info">
                <h3>${partner.name}</h3>
                <p>${partner.role}</p>
            </div>

            <button
                class="partner-contact-button"
                type="button"
                data-partner-index="${index}">
                Contact
            </button>
        `;

        partnerList.appendChild(partnerCard);

    });

}


function openPartnerModal(message, title = "Choose a partner to contact") {

    pendingWhatsAppMessage = message;

    document.getElementById("partnerModalTitle").textContent = title;

    renderPartners();

    partnerModal.classList.add("active");

    partnerModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


function closeModal() {

    partnerModal.classList.remove("active");

    partnerModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


closePartnerModal.addEventListener("click", closeModal);

partnerModalOverlay.addEventListener("click", closeModal);


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* =========================================
   CONTACT SELECTED PARTNER
========================================= */

partnerList.addEventListener("click", function(event) {

    const button = event.target.closest(".partner-contact-button");

    if (!button) return;

    const index = Number(button.dataset.partnerIndex);

    const selectedPartner = partners[index];

    if (!selectedPartner) return;

    const message = `
Hello ${selectedPartner.name},

${pendingWhatsAppMessage}

I selected you as my preferred NURVEX contact person.

Please assist me with this enquiry.
`;

    const whatsappURL =
        `https://wa.me/${selectedPartner.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener");

    closeModal();

});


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


const packagesGrid = document.getElementById("packagesGrid");


function renderPackages(items) {

    packagesGrid.innerHTML = "";

    if (!items.length) {

        packagesGrid.innerHTML =
            `<p>No matching food basket found.</p>`;

        return;

    }

    items.forEach(item => {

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

    const name = prompt("Enter your full name:");

    if (!name || !name.trim()) return;

    const phone = prompt("Enter your phone number:");

    if (!phone || !phone.trim()) return;

    const fulfilment = prompt(
        "Choose your fulfilment preference:\n\nType PICKUP or DELIVERY."
    );

    if (!fulfilment || !fulfilment.trim()) return;

    const amount = item.price + CONFIG.registrationFee;

    const message = `

NURVEX FOOD BASKET ORDER ENQUIRY

Selected Basket: ${item.name}

Food Basket Price: ${formatMoney(item.price)}

Registration Fee: ${formatMoney(CONFIG.registrationFee)}

Total Before Delivery: ${formatMoney(amount)}

Customer Name: ${name}

Customer Phone: ${phone}

Fulfilment Preference: ${fulfilment}

Please assist me with this order.

Kindly confirm the actual basket contents, quantities,
availability, delivery arrangements and official
payment instructions.

This is an order enquiry, not a confirmed order.

`;

    openPartnerModal(
        message,
        "Choose who will assist with your basket"
    );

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

    let filtered = packages.filter(item =>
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
   CUSTOM BUDGET FORM
========================================= */

document.getElementById("customForm").addEventListener("submit", function(event) {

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

Customer Name: ${name}

Phone Number: ${phone}

Food Budget: ${formatMoney(budget)}

Registration Fee: ${formatMoney(CONFIG.registrationFee)}

Total Before Delivery: ${formatMoney(total)}

Preferred Fulfilment: ${fulfilment}

Requested Food Items:

${items}

Additional Information:

${notes || "None"}

Please review my request and confirm availability,
quantities and final pricing.

This is a request only, not a confirmed order.

`;


    openPartnerModal(
        message,
        "Choose who will handle your custom request"
    );

});


/* =========================================
   MARKET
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
        description: "Milk powder, oats and breakfast foods."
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


const marketGrid = document.getElementById("marketGrid");


function renderMarket(items) {

    marketGrid.innerHTML = "";

    items.forEach(item => {

        const card = document.createElement("div");

        card.className = "market-card";

        card.innerHTML = `

            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <button type="button">
                Enquire About Item
            </button>

        `;

        card.querySelector("button").addEventListener("click", () => {

            const message = `
NURVEX MARKET ENQUIRY

Product Category: ${item.name}

I would like to enquire about the availability
and current prices of products in this category.

Please provide the available options.
`;

            openPartnerModal(
                message,
                "Choose a partner for your market enquiry"
            );

        });

        marketGrid.appendChild(card);

    });

}


renderMarket(marketItems);


/* =========================================
   MARKET SEARCH
========================================= */

document.getElementById("marketSearch").addEventListener("input", function() {

    const value = this.value.toLowerCase();

    const filtered = marketItems.filter(item =>

        item.name.toLowerCase().includes(value) ||

        item.description.toLowerCase().includes(value)

    );

    renderMarket(filtered);

});


/* =========================================
   COPY OPAY ACCOUNT
========================================= */

document.getElementById("copyAccount").addEventListener("click", async function() {

    try {

        await navigator.clipboard.writeText(CONFIG.opayAccount);

        this.textContent = "Account Number Copied";

        setTimeout(() => {

            this.textContent = "Copy Account Number";

        }, 2500);

    } catch (error) {

        alert(
            "Please copy manually: " + CONFIG.opayAccount
        );

    }

});


/* =========================================
   FLUTTERWAVE
========================================= */

document.getElementById("flutterwaveButton").addEventListener("click", function() {

    if (CONFIG.flutterwavePaymentUrl.trim()) {

        window.open(
            CONFIG.flutterwavePaymentUrl,
            "_blank",
            "noopener"
        );

    } else {

        openPartnerModal(
            "Hello NURVEX. I would like to request the official Flutterwave payment link for my order.",
            "Choose a partner for payment assistance"
        );

    }

});


/* =========================================
   PARTNERSHIP ENQUIRIES
========================================= */

document.querySelectorAll(".enquiry-link").forEach(button => {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const type = this.dataset.type;

        const message = `

NURVEX BUSINESS ENQUIRY

Enquiry Type: ${type}

Hello NURVEX.

I am interested in this opportunity.

Please provide more information about
the requirements and next steps.

`;

        openPartnerModal(
            message,
            "Choose a partner to contact"
        );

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

    detail.addEventListener("toggle", function() {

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
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
    ".step-card, .package-card, .market-card, .benefit-card, .person-card"
);


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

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
