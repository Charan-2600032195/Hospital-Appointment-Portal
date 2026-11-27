document.getElementById("appointmentForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("message").innerHTML =
        "Appointment booked successfully!";
    this.reset();
});
