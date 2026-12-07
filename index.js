// Core Rule: querySelectorAll() returns a list of elements; use a loop to attach an event listener to each one.
// Syntax: elements[i].addEventListener("event", function() { /* code */ });
// Match your selectors! In your snippet, the loop counts ".drum" length, but attaches clicks to "button". If there are extra buttons on the page, the index [i] will mismatch.


var drums = document.querySelectorAll(".drum").length; // returns number of drums in the snippet

for (var i = 0; i < drums; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function() {
        // this.style.color = "white"; // Changes text color ONLY for the clicked button

        var buttoninnerHTML = this.innerHTML;

// Core Rule: Use "switch" to check one value against multiple exact options cleanly, and "new Audio()" to load and play sound files.
//  Syntax:    switch (expression) { 
//             case "val": 
//             /* code */ 
//             break; 
//             default: /* fallback */ 
//         }
//            const sound = new Audio("path/to/file.mp3"); sound.play();
// Never forget "break;" at the end of each case—without it, JS falls through and runs the cases below it too.
// Audio file paths are relative to your HTML file (index.html), NOT your JS folder.
// Unlike if(), "case" does not need parentheses—write `case "w":` instead of `case("w"):`.
        switch(buttoninnerHTML) {
            case("w"): 
                var tom4 = new Audio("sounds/tom-4.mp3");
                tom4.play();
            break;
            
            case("a"): 
                var tom3 = new Audio("sounds/tom-3.mp3");
                tom3.play();
            break;
            
            case("s"): 
                var tom2 = new Audio("sounds/tom-2.mp3");
                tom2.play();
            break;
            
            case("d"): 
                var tom1 = new Audio("sounds/tom-1.mp3");
                tom1.play();
            break;
            
            case("j"): 
                var snare = new Audio("sounds/snare.mp3");
                snare.play();
            break;
            
            case("k"): 
                var kickbass = new Audio("sounds/kick-bass.mp3");
                kickbass.play();
            break;
            
            case("l"): 
                var crash = new Audio("sounds/crash.mp3");
                crash.play();
            break;
            
            default: console.log(buttoninnerHTML);
            
        }
    });
}

