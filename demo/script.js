// SCROLL TO PRODUCTS
function scrollToProducts(){

    document.getElementById("products")
    .scrollIntoView({
        behavior: "smooth"
    });
}

// BUY BUTTON
function buyProduct(productName){

    alert("You selected: " + productName);
}

// CONTACT FORM
document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    this.reset();
});