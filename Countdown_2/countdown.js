"use strict";

let timer = null;


// Get HTML elements
const eventInput = document.querySelector("#event");
const dateInput = document.querySelector("#date");

const countdownButton =
    document.querySelector("#countdown");

const clearButton =
    document.querySelector("#clear");

const message =
    document.querySelector("#message");


// ==========================================
// Display countdown
// ==========================================

const displayCountdown = () => {

    const eventName =
        eventInput.value.trim();

    const eventDate =
        dateInput.value;


    // Validate event name
    if (eventName === "") {

        message.className = "error";

        message.textContent =
            "Please enter an event name.";

        return;
    }


    // Validate date
    if (eventDate === "") {

        message.className = "error";

        message.textContent =
            "Please select an event date.";

        return;
    }


    // Create date objects
    const currentDate =
        new Date();

    const targetDate =
        new Date(eventDate + "T23:59:59");


    // Calculate difference
    const milliseconds =
        targetDate.getTime() -
        currentDate.getTime();


    // Check if date has passed
    if (milliseconds <= 0) {

        message.className = "error";

        message.textContent =
            "Please select a future date.";

        clearInterval(timer);

        return;
    }


    // Convert milliseconds into time
    const seconds =
        Math.floor(
            milliseconds / 1000
        );


    const days =
        Math.floor(
            seconds / 86400
        );


    const hours =
        Math.floor(
            (seconds % 86400) / 3600
        );


    const minutes =
        Math.floor(
            (seconds % 3600) / 60
        );


    const remainingSeconds =
        seconds % 60;


    // Display countdown
    message.className =
        "countdown-result";


    message.innerHTML = `
        ${days} day(s),
        ${hours} hour(s),
        ${minutes} minute(s),
        ${remainingSeconds} second(s)
        <br>
        until <strong>${eventName}</strong>
        (${targetDate.toDateString()})
    `;
};


// ==========================================
// Start countdown
// ==========================================

const startCountdown = () => {

    // Stop old timer if one exists
    if (timer !== null) {

        clearInterval(timer);
    }


    // Display immediately
    displayCountdown();


    // Update every second
    timer =
        setInterval(
            displayCountdown,
            1000
        );
};


// ==========================================
// Clear form
// ==========================================

const clearCountdown = () => {

    if (timer !== null) {

        clearInterval(timer);

        timer = null;
    }


    eventInput.value = "";

    dateInput.value = "";

    message.textContent = "";

    message.className = "";


    eventInput.focus();
};


// ==========================================
// Event listeners
// ==========================================

countdownButton.addEventListener(
    "click",
    startCountdown
);


clearButton.addEventListener(
    "click",
    clearCountdown
);


// Put cursor in event field
eventInput.focus();