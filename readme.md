 1. Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll
getElementById(id)

Returns a single element whose id matches the given string.
Always returns one element or null if no element is found.
Example:
const header = document.getElementById('main-header');
getElementsByClassName(className)
Returns a live HTMLCollection of all elements that have the specified class.
Changes in the DOM automatically update the collection.
Example:
const buttons = document.getElementsByClassName('btn');
querySelector(selector)
Returns the first element that matches any CSS selector.
Supports complex selectors like .class, #id, or div > p.
Example:
const firstButton = document.querySelector('.btn');
querySelectorAll(selector)
Returns a static NodeList of all elements matching the CSS selector.
Unlike getElementsByClassName, the list does not update automatically if the DOM changes.
Example:
const allButtons = document.querySelectorAll('.btn');

2. How to create and insert a new element into the DOM
Steps to create and insert elements:
Create an element
const newDiv = document.createElement('div');
Set attributes or content
newDiv.textContent = 'Hello World';
newDiv.className = 'my-class';
Insert into the DOM
Using appendChild:
document.body.appendChild(newDiv);
Using insertBefore:
const parent = document.getElementById('container');
const referenceNode = document.getElementById('reference');
parent.insertBefore(newDiv, referenceNode);

3. What is Event Bubbling and how does it work?
Event Bubbling is a mechanism where an event starts from the innermost element (the target) and then propagates up through its ancestors in the DOM tree.
Example: If a button inside a div is clicked, the click event triggers first on the button, then the div, then the body, and so on.
Useful for understanding how events propagate and for controlling event flow.

4. What is Event Delegation in JavaScript? Why is it useful?
Event Delegation is a technique where you attach a single event listener to a parent element instead of adding listeners to multiple child elements.
It works because events bubble up from the target element to the parent.
Benefits:
Reduces memory usage.
Dynamically handles future child elements added after page load.
Example:
const list = document.getElementById('my-list');
list.addEventListener('click', function(e) {
    if (e.target && e.target.nodeName === 'LI') {
        console.log('List item clicked:', e.target.textContent);
    }
});

5. Difference between preventDefault() and stopPropagation()
preventDefault()
Stops the default action of an element.
Example: Preventing a form from submitting or a link from navigating.
document.querySelector('a').addEventListener('click', function(e) {
    e.preventDefault(); // Link won't navigate
});
stopPropagation()
Stops the event from bubbling up the DOM tree.
Example: Prevent a click on a button from triggering a parent’s click handler.
document.getElementById('child').addEventListener('click', function(e) {
    e.stopPropagation();
  console.log('Child clicked');
});