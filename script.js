// NutriLife Website - JavaScript
//CSS 2026 SC:30
// Get the contact form
let form = document.getElementById("contactForm");

// Check when the user clicks the submit button
if (form) {
  form.addEventListener("submit", function(event) {
    // Stop the page from refreshing
                      event.preventDefault();
// Get the values from the form
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;

// Check if the fields are empty
                        if (name == "" || email == "" || message == "") {
                          alert("Please fill in all fields.");
                          } else {
                          alert("Thank you! Your message has been received.");
                          

    // Clear the form
    form.reset();
                          }

    });

}
