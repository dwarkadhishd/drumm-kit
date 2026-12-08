var drums = document.querySelectorAll(".drum").length; // returns number of drums in the snippet

// detecting button presses 
for (var i = 0; i < drums; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function() {
        // this.style.color = "white"; // Changes text color ONLY for the clicked button

        var buttoninnerHTML = this.innerHTML;
        makeSound(buttoninnerHTML);
        buttonAnimation(buttoninnerHTML);

    });
}
// detecting keyboard presses
document.addEventListener("keydown", function(event){
    makeSound(event.key);
    buttonAnimation(event.key);
});


// Both mouse clicks and keyboard presses now share ONE sound function:
function makeSound (key) {
        switch(key) {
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
            
            default: console.log(key);
            
        }
}


function buttonAnimation (currentKey) {
    var activeButton = document.querySelector("." + currentKey);
    activeButton.classList.add("pressed");
    setTimeout(function() {
        activeButton.classList.remove('pressed');
    }, 100);
}

