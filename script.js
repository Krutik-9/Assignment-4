// this array will store all the services the user adds to cart
let cartItems = [];

// grabbing the cart table parts from the HTML so i can update them later
let cartBody = document.getElementById("cart-body");
let emptyRow = document.getElementById("empty-row");
let totalDisplay = document.getElementById("total-display");

// when user clicks "Book a Service Today" button on the homepage
// it will smoothly scrolls down to the services section
document.getElementById("bookbtn").addEventListener("click", function() {
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

// i selected all the "+ Add" buttons on the page
// then looped through each one to add a click event
let addButtons = document.querySelectorAll(".add-btn");

for (let btn of addButtons) {
  btn.addEventListener("click", function() {
    // i read the service name and price from the button's data attributes in HTML
    let name = this.dataset.name;
    let price = parseInt(this.dataset.price);
    addService(name, price);
  });
}

// this function adds a service to the cart
// if it's already there, i just increase the quantity instead of adding it again
function addService(name, price) {
  let existing = cartItems.find(function(item) {
    return item.name === name;
  });

  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ name: name, price: price, qty: 1 });
  }

  // update the cart table on screen after every change
  renderCart();
}

// this function removes a service fully from the cart when user clicks x
function removeService(name) {
  // filter() keeps everything EXCEPT the item we want to remove
  cartItems = cartItems.filter(function(i) {
    return i.name !== name;
  });
  renderCart();
}

// this function redraws the whole cart table every time something changes
function renderCart() {
  // clear the table first so we can rebuild it fresh
  cartBody.innerHTML = "";

  // if cart is empty just show the "no items" row and reset total to 0
  if (cartItems.length === 0) {
    cartBody.appendChild(emptyRow);
    totalDisplay.textContent = "₹0";
    return;
  }

  // loop through each item and create a table row for it
  for (let i = 0; i < cartItems.length; i++) {
    let item = cartItems[i];
    let row = document.createElement("tr");
    row.innerHTML =
      "<td>" + (i + 1) + "</td>" +
      "<td>" + item.name + "</td>" +
      "<td>" + item.qty + "</td>" +
      "<td>₹" + (item.price * item.qty) +
      " <button class='remove-link' data-remove='" + item.name + "'>✕</button></td>";
    cartBody.appendChild(row);
  }

  // i used reduce() to calculate the total price
  // it goes through every item and adds price x qty together
  let total = cartItems.reduce(function(sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  totalDisplay.textContent = "₹" + total;

  // i had to re-attach the remove button clicks here
  // because i just rebuilt the table and the old ones disappeared
  let removeButtons = document.querySelectorAll(".remove-link");
  for (let rb of removeButtons) {
    rb.addEventListener("click", function() {
      removeService(this.dataset.remove);
    });
  }
}

// when user submits the booking form
document.getElementById("booking-form").addEventListener("submit", function(e) {

  // get what the user typed in each field
  let name = document.getElementById("fullname").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let submitBtn = document.getElementById("submit-btn");
  let successMsg = document.getElementById("success-msg");

  // make a summary text of all services like "Dry Cleaning x1, Ironing x2"
  let summary = cartItems.map(function(i) {
    return i.name + " x" + i.qty;
  }).join(", ");

  // calculate the final total again before sending
  let currentTotal = cartItems.reduce(function(sum, item) {
    return sum + item.price * item.qty;
  }, 0);

  // disable the button while sending so user doesn't click it multiple times
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  // this sends all the booking details to my email using EmailJS
  emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    customer_name: name,
    customer_email: email,
    customer_phone: phone,
    services_booked: summary,
    total_amount: "₹" + currentTotal
  })
  .then(function() {
    // if email sent successfully show a green success message
    successMsg.style.color = "green";
    successMsg.textContent = "Thanks " + name + ", your booking is confirmed!";
    document.getElementById("booking-form").reset();
    submitBtn.disabled = false;
    submitBtn.textContent = "Book Now";
  })
  .catch(function(err) {
    // if something went wrong show a red error message
    successMsg.style.color = "red";
    successMsg.textContent = "Something went wrong, please try again.";
    console.log(err);
    submitBtn.disabled = false;
    submitBtn.textContent = "Book Now";
  });
});

// this opens and closes the nav menu on mobile when hamburger icon is clicked
document.getElementById("hamburger").addEventListener("click", function() {
  document.querySelector(".nav-links").classList.toggle("open");
});

// newsletter subscribe button
document.getElementById("nl-btn").addEventListener("click", function() {
  let n = document.getElementById("nl-name").value.trim();
  let e = document.getElementById("nl-email").value.trim();

  // if either field is empty just do nothing
  if (n === "" || e === "") return;

  // clear the inputs and show a thank you message
  document.getElementById("nl-name").value = "";
  document.getElementById("nl-email").value = "";
  document.getElementById("nl-success").textContent = "Thanks for subscribing, " + n + "!";

  // hide the thank you message after 4 seconds
  setTimeout(function() {
    document.getElementById("nl-success").textContent = "";
  }, 4000);
});

// For email service taken from the emailjs.com website 

const SERVICE_ID = "service_p3tn59a";
const TEMPLATE_ID = "template_ac7q97k";
const PUBLIC_KEY = "pfilP-vN-VT2hXJtP";
// init emailjs 
emailjs.init(PUBLIC_KEY);
