// Welcome Message
console.log("Welcome to Sreeresh's Portfolio!");

// Navigation Active Effect
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "#00bfff";

    });
});

// Contact Email
console.log("Contact: sreeresh80780@gmail.com");
