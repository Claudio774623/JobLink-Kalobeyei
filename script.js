
// BIASHARALINK KALOBEYEI
// Main JavaScript functionality

// 1. Registration interest button
const registerButton = document.getElementById("registerButton");

const message = document.getElementById("message");

if (registerButton && message) {

    registerButton.addEventListener("click", function () {

        message.textContent =
            "Thank you for your interest in BiasharaLink! Registration will be available soon.";

        message.style.color = "#187344";
        message.style.fontWeight = "bold";

        registerButton.textContent = "Thank You!";

        registerButton.disabled = true;

    });

}

// 2. Welcome message in the browser console
console.log("Welcome to BiasharaLink Kalobeyei!");

// 3. Website information
const websiteName = "BiasharaLink Kalobeyei";

const websiteLocation = "Kalobeyei, Turkana County, Kenya";

console.log("Website:", websiteName);

console.log("Location:", websiteLocation);



