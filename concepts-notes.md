- Core Rule: `querySelectorAll()` returns a list of elements; use a loop to attach an event listener to each one.
- Syntax: `elements[i].addEventListener("event", function() { /* code */ });`
Match your selectors! In your snippet, the loop counts `".drum"` length, but attaches clicks to `"button"`. If there are extra buttons on the page, the index `[i]` will mismatch.

``` javascript
var drums = document.querySelectorAll(".drum").length; // returns number of drums in the snippet
```
``` javascript
for (var i = 0; i < drums; i++) {
    document.querySelectorAll(".drum")[i].addEventListener("click", function() {
        // this.style.color = "white"; // Changes text color ONLY for the clicked button

        var buttoninnerHTML = this.innerHTML;
        makeSound(buttoninnerHTML);

    });
}
```
***

#### TOPIC: Detecting Keyboard Presses (keydown)

1. `document.addEventListener("keydown", ...)` listens to the WHOLE page for any key press.
   (Unlike "click", you don't attach it to one specific button—you attach it to `document`.)
2. `event` is an info-packet the browser automatically hands to your function when a key is pressed.
3. `event.key` pulls out the exact letter/key that was pressed (like "w", "a", "s", "d").

How it works:
- User presses a key on the keyboard -> browser triggers "keydown".
- Browser passes `event` into your function -> `event.key` grabs the letter -> sends it to `makeSound()`.

Watch out for:
1. Capital letters! If Caps Lock is ON, `event.key` gives `"W"` instead of `"w"`.
   Use `event.key.toLowerCase()` so both `"W"` and `"w"` work.
2. Use `"keydown"`, not `"keypress"` (keypress is outdated and unreliable).

Example:
``` javascript
document.addEventListener("keydown", function (event) {
    makeSound(event.key.toLowerCase());
});
```


***


1. `document.querySelector("." + currentKey)` finds the HTML button with that class name
   (for example, if `currentKey` is `"w"`, it looks for `".w"`).
2. `.classList.add("pressed")` turns ON a CSS class that makes the button look pushed down/dimmed.
3. `setTimeout(function() { ... }, 100)` acts like a kitchen timer—it waits 100 milliseconds
   (0.1 seconds) and then runs `.classList.remove("pressed")` to reset the button back to normal.

How it works:
- User clicks or presses "w" -> ".pressed" CSS class is added -> waits 0.1s -> ".pressed" class is removed.
> we added pressed in css for styling 
```javascript 
function buttonAnimation (currentKey) {
    var activeButton = document.querySelector("." + currentKey);
    activeButton.classList.add("pressed");
    setTimeout(function() {
        activeButton.classList.remove('pressed');
    }, 100);
}
```