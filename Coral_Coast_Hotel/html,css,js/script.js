// Slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");

    // Hide all slides (set opacity to 0)
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.opacity = "0"; // Fully transparent
        slides[i].style.zIndex = "0"; // Send all slides to the background
    }

    // Increment the slide index
    slideIndex++;

    // Reset to the first slide if the index exceeds the number of slides
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Show the current slide (set opacity to 1 and bring it to the front)
    slides[slideIndex - 1].style.opacity = "1";
    slides[slideIndex - 1].style.zIndex = "1";

    // Call this function again after 3 seconds
    setTimeout(showSlides, 3000);
}

// Initialize the slideshow
showSlides();

// Arrival,departure,guests and book now button
// Booking form handler
function handleBooking() {
    const arrival = document.getElementById("arrival").value;
    const departure = document.getElementById("departure").value;
    const guest = document.getElementById("guest").value;

    if (!arrival || !departure || !guest) {
        alert("Please fill in all fields.");
        return;
    }

    // Ensure arrival is before departure
    if (new Date(arrival) >= new Date(departure)) {
        alert("Departure date must be after the arrival date.");
        return;
    }

    // Simulate booking success
    alert(`Booking confirmed!\nArrival: ${arrival}\nDeparture: ${departure}\nGuests: ${guest}`);
}

//Book Table button
function generateSummary() {
    // Get form values
    const name = document.getElementById("name").value;
    const room = document.getElementById("room").value;
    const guests = document.getElementById("guests").value;
    const vegetarian = document.querySelector('input[name="vegetarian"]:checked') ? document.querySelector('input[name="vegetarian"]:checked').value : null;

    if (!name || !room || !guests || vegetarian === null) {
        // If any field is empty or vegetarian option is not selected, prompt the user to fill out the form
        alert("Please fill in all the information before submitting the reservation.");
    } else {
        // If all fields are filled, display a confirmation summary
        const summary = `Thank you for choosing our hotel restaurant, ${name}! Your reservation for ${guests} guest(s) in room ${room} has been confirmed. We look forward to serving you! 
                         ${vegetarian === "Yes" ? "We have noted that you are a vegetarian." : "We have noted that you are not a vegetarian."}`;
        alert(summary);
    }
}

//Send Message Button (Conference and Event)
function generateSummaries() {
    // Get form values
    const nameMessage = document.getElementById("nameMessage").value;
    const emailMessage = document.getElementById("emailMessage").value;
    const message = document.getElementById("message").value;

    if (!nameMessage || !emailMessage || !message === null) {
        // If any field is empty, prompt the user to fill out the form
        alert("Please fill in all the information before submitting your message.");
    } else {
        // If all fields are filled, display a confirmation summary
        const summaries = `You have successfully submitted your message.`;
        alert(summaries);
    }
}
