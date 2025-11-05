// first we will get all 7 buttons using 'queryselector', class, id, tags, attribute 
// 7 buttons with class drum we will get using queryselector  
// now we will use for loop because we want to add event listener to each button , so we loop through each
// button , click , which is an inbuilt event type in js 

var numberofdrums = document.querySelectorAll('.drum').length;
// console.log(numberofdrums);
for (let i = 0; i < numberofdrums; i++) {
    document.querySelectorAll('.drum')[i].addEventListener('click', function () {
        var buttonn = this.innerHTML;
        makeSound(buttonn)
        createAnimation(buttonn);
    })
}

// in the code below we are telling the webpage to look for keypress
// event.key tells us which key was pressed 
// makeSound(key) will play sound on a particular keypress 
// createAnimation adds anim effect when a certain key is pressed 
document.addEventListener('keypress', function (event) {
    makeSound(event.key)
    createAnimation(event.key)
})

function makeSound(key) {
    switch (key) {
        case 'w':
            var tom1 = new Audio('sounds/tom-1.mp3');
            tom1.play();
            break;
        case 'a':
            var tom2 = new Audio('sounds/tom-2.mp3');
            tom2.play();
            break;
        case 's':
            var tom3 = new Audio('sounds/tom-3.mp3');
            tom3.play();
            break;
        case 'd':
            var tom4 = new Audio('sounds/tom-4.mp3');
            tom4.play();
            break;
        case 'j':
            var snare = new Audio('sounds/snare.mp3');
            snare.play();
            break;
        case 'k':
            var crash = new Audio('sounds/crash.mp3');
            crash.play();
            break;
        case 'l':
            var kick = new Audio('sounds/kick-bass.mp3');
            kick.play();
            break;

    }
}

function createAnimation(currentKey) {
    var activeButton = document.querySelector('.' + currentKey);
    activeButton.classList.add('pressed');
    setTimeout(function () {
        activeButton.classList.remove('pressed');
    }, 200)
}