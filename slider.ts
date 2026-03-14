//******Slider Using Button******
let lbtn1 = document.querySelector("#lbtn") as HTMLButtonElement;
let rbtn1 = document.querySelector("#rbtn") as HTMLButtonElement;
let slider1 = document.querySelector("#slider") as HTMLImageElement;

let counts: number = 0;

let images3: string[] = [
    "1.jpg",
    "2.jpg",
    "3.jpg"
];

// show first image
slider1.src = images3[counts];

// initial button state
lbtn1.disabled = true;

rbtn1.addEventListener("click", () => {
    if (counts < images3.length - 1) {
        counts++;
        slider1.src = images3[counts];
    }

    // enable left button when moving right
    lbtn1.disabled = false;

    // disable right button at last image
    if (counts === images3.length - 1) {
        rbtn1.disabled = true;
    }
});

lbtn1.addEventListener("click", () => {
    if (counts > 0) {
        counts--;
        slider1.src = images3[counts];
    }

    // enable right button when moving left
    rbtn1.disabled = false;

    // disable left button at first image
    if (counts === 0) {
        lbtn1.disabled = true;
    }
});