const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav__link");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtnIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
});


navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.className = "ri-menu-line";
});


const scrollRevealOption = {
    origin: "bottom",
    distance: "50px",
    duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
    ...scrollRevealOption,
    origin: "right",
});

ScrollReveal().reveal(".header__content p", {
    ...scrollRevealOption,
    delay: 500,
});

ScrollReveal().reveal(".header__content h1", {
    ...scrollRevealOption,
    delay: 1000,
});

ScrollReveal().reveal(".header__btns", {
    ...scrollRevealOption,
    delay: 1500,
});

ScrollReveal().reveal(".destination__card", {
    ...scrollRevealOption,
    interval: 500,
});


const learnMoreBtn = document.getElementById("learnMoreBtn");
const aboutModal = document.getElementById("aboutModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");

function openModal() {
    aboutModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    aboutModal.classList.remove("open");
    document.body.style.overflow = "";
}

learnMoreBtn.addEventListener("click", openModal);
modalOverlay.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});

const ticketLearnMoreBtn = document.getElementById("ticketLearnMoreBtn");
const ticketModal = document.getElementById("ticketModal");
const ticketModalOverlay = document.getElementById("ticketModalOverlay");
const ticketModalClose = document.getElementById("ticketModalClose");
const ticketModalCta = document.getElementById("ticketModalCta");

function openTicketModal(e) {
    e.preventDefault();
    ticketModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeTicketModal() {
    ticketModal.classList.remove("open");
    document.body.style.overflow = "";
}

ticketLearnMoreBtn.addEventListener("click", openTicketModal);
ticketModalOverlay.addEventListener("click", closeTicketModal);
ticketModalClose.addEventListener("click", closeTicketModal);
ticketModalCta.addEventListener("click", closeTicketModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTicketModal();
});

const specialCareBtn = document.getElementById("specialCareBtn");
const specialCareModal = document.getElementById("specialCareModal");
const specialCareModalOverlay = document.getElementById("specialCareModalOverlay");
const specialCareModalClose = document.getElementById("specialCareModalClose");

function openSpecialCareModal(e) {
    e.preventDefault();
    specialCareModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeSpecialCareModal() {
    specialCareModal.classList.remove("open");
    document.body.style.overflow = "";
}

specialCareBtn.addEventListener("click", openSpecialCareModal);
specialCareModalOverlay.addEventListener("click", closeSpecialCareModal);
specialCareModalClose.addEventListener("click", closeSpecialCareModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSpecialCareModal();
});


const travelReqBtn = document.getElementById("travelReqBtn");
const travelReqModal = document.getElementById("travelReqModal");
const travelReqModalOverlay = document.getElementById("travelReqModalOverlay");
const travelReqModalClose = document.getElementById("travelReqModalClose");

function openTravelReqModal(e) {
    e.preventDefault();
    travelReqModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeTravelReqModal() {
    travelReqModal.classList.remove("open");
    document.body.style.overflow = "";
}

travelReqBtn.addEventListener("click", openTravelReqModal);
travelReqModalOverlay.addEventListener("click", closeTravelReqModal);
travelReqModalClose.addEventListener("click", closeTravelReqModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeTravelReqModal();
});
// Routes map modal
const routesMapBtn = document.getElementById("routesMapBtn");
const routesMapModal = document.getElementById("routesMapModal");
const routesMapModalOverlay = document.getElementById("routesMapModalOverlay");
const routesMapModalClose = document.getElementById("routesMapModalClose");

function openRoutesMapModal(e) {
    e.preventDefault();
    routesMapModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeRoutesMapModal() {
    routesMapModal.classList.remove("open");
    document.body.style.overflow = "";
}

routesMapBtn.addEventListener("click", openRoutesMapModal);
routesMapModalOverlay.addEventListener("click", closeRoutesMapModal);
routesMapModalClose.addEventListener("click", closeRoutesMapModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeRoutesMapModal();
});