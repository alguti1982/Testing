// Create the elements
const div = document.createElement('div');
const h1 = document.createElement('h1');

// Set the text content
h1.textContent = 'Welcome to my Paradise';

// Nest the h1 inside the div
div.appendChild(h1);

// Add the div to the page body (or another container)
document.body.appendChild(div);