// Core Rule: querySelectorAll() returns a list of elements; use a loop to attach an event listener to each one.
// Syntax: elements[i].addEventListener("event", function() { /* code */ });
// Match your selectors! In your snippet, the loop counts ".drum" length, but attaches clicks to "button". If there are extra buttons on the page, the index [i] will mismatch.


var drums = document.querySelectorAll(".drum").length; // returns number of drums in the snippet

for (var i = 0; i < drums; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function() {
        var audio = new Audio("sounds/tom-1.mp3");
        audio.play();
    });
}