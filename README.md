# What I Did

Made a (NAVBAR) with links to all sections and a hamburger menu for mobile
Built a (hero section) with a heading, description and a button that scrolls down to services
Added a achievement section showing all the stats
Created a (services panel) where users can click "+ Add" to add services to their cart
Made a (booking form) where users fill in their details and submit
Connected the form to (EmailJS) so booking details get sent to an email
Added a (newsletter signup) in the footer
Made the whole website (mobile responsive) using CSS media queries

# Files

index.html - all the structure and content of the website
style.css - all the styling, colors, layout and responsive design
script.js - all the javascript for cart, form and emailjs
README.md - this file explaining the project and what i learned.

# What I Learned

How to use (addEventListener) to make buttons do things when clicked
How to use an (array) to store cart items and update it when things are added or removed
How ( filter() ) works - I used it to remove an item from the cart array
How ( find() ) works - I used it to check if a service is already in the cart
How to (create HTML elements with JavaScript) and add them to the page
How to connect a form to (EmailJS) to send emails 
How to make a website look good on (mobile screens) using media queries

# How the Cart Works

1. User clicks "+ Add" on any service
2. JavaScript checks if that service is already in the cart
3. If yes - it just increases the quantity by 1
4. If no - it adds a new item to the cartItems array
5. Then it redraws the whole cart table to show the update

# How EmailJS Works

1. I made a free account on emailjs.com
2. I created an email template with placeholders like customer_name, services_booked etc.
3. I copied my Service ID, Template ID and Public Key into script.js
4. When the form is submitted, emailjs.send() fills in the template and sends the email to me
