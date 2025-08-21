// Elements 
const screen = document.getElementById("screen");
const one = document.getElementById("one").innerHTML;
const two = document.getElementById("two").innerHTML;
const three = document.getElementById("three").innerHTML;
const four = document.getElementById("four").innerHTML;
const five = document.getElementById("five").innerHTML;
const six = document.getElementById("six").innerHTML;
const seven = document.getElementById("seven").innerHTML;
const eight = document.getElementById("eight").innerHTML;
const nine = document.getElementById("nine").innerHTML;
const zero = document.getElementById("zero").innerHTML;
const comma = document.getElementById("comma").innerHTML;
const equal = document.getElementById("more-space");

let storageFirstNumber = [];
let storageSecondNumber = [];
let state = false;
let add = false;
let substract = false;
let multiply = false;
let divide = false;



// Creating functions


const addingToStorage = (value) => {
    if (state === false) {
        storageFirstNumber.push(value);
        const storageString = storageFirstNumber.toString().replaceAll(",", "");
        const storageNumber = Number(storageString);
        screen.innerHTML = storageNumber;
    } else if (state === true) {
        storageSecondNumber.push(value);
        const storageString = storageSecondNumber.toString().replaceAll(",", "");
        const storageNumber = Number(storageString);
        screen.innerHTML = storageNumber;

    }
}

const gettingValues = (value) => {
    if (value === Number(one)) {
        addingToStorage(Number(one));
    } else if (value === Number(two)){
        addingToStorage(Number(two));
    } else if (value === Number(three)) {
        addingToStorage(Number(three));
    } else if (value === Number(four)) {
        addingToStorage(Number(four));
    } else if (value === Number(five)) {
        addingToStorage(Number(five));
    } else if (value === Number(six)) { 
        addingToStorage(Number(six));
    } else if (value === Number(seven)) {
        addingToStorage(Number(seven));
    } else if (value === Number(eight)) {
        addingToStorage(Number(eight));
    } else if (value === Number(nine)) {
        addingToStorage(Number(nine));
    } else if (value === Number(zero)) {
        addingToStorage(Number(zero));
    } else if (value === ".") {
        addingToStorage(".");
    }
}


const action = (value) => {
    if (value === 'delete') {
        if (state === false) {
            storageFirstNumber.pop();
            const storageString = storageFirstNumber.toString().replaceAll(",", "");
            const storageNumber = Number(storageString);
            screen.innerHTML = storageNumber;
        } else {
            storageSecondNumber.pop();
            const storageString = storageSecondNumber.toString().replaceAll(",", "");
            const storageNumber = Number(storageString);
            screen.innerHTML = storageNumber;
        }
    } else if (value === 'ac') {
        screen.innerHTML = "0";
        storageFirstNumber = [];
        storageSecondNumber = [];
        state = false;
    } else if(value === "plus") {
        screen.innerHTML = "0";
        state = true;
        add = true;
    } else if (value === "substract") {
        screen.innerHTML = "0";
        state = true;
        substract = true;
    } else if (value === "multiply") {
        screen.innerHTML = "0";
        state = true;
        multiply = true;
    } else if (value === "divide") {
        screen.innerHTML = "0";
        state = true;
        divide = true;
    } 

}

const adding = (x, y) => {
        const xString = x.toString().replaceAll(",", "");
        const xNumber = Number(xString);
        const yString = y.toString().replaceAll(",", "");
        const yNumber = Number(yString);
        screen.innerHTML = xNumber + yNumber;
}

const substracting = (x, y) => {
        const xString = x.toString().replaceAll(",", "");
        const xNumber = Number(xString);
        const yString = y.toString().replaceAll(",", "");
        const yNumber = Number(yString);
        screen.innerHTML = xNumber - yNumber;
}

const multiplying = (x, y) => {
        const xString = x.toString().replaceAll(",", "");
        const xNumber = Number(xString);
        const yString = y.toString().replaceAll(",", "");
        const yNumber = Number(yString);
        screen.innerHTML = xNumber * yNumber;
}
const dividing = (x, y) => {
        const xString = x.toString().replaceAll(",", "");
        const xNumber = Number(xString);
        const yString = y.toString().replaceAll(",", "");
        const yNumber = Number(yString);
        screen.innerHTML = xNumber / yNumber;
}


const result = () => {
    if (add === true) {
        adding(storageFirstNumber, storageSecondNumber);
        add = false;
        state = false;
        storageFirstNumber = [];
        storageSecondNumber = [];
    } else if (substract === true) {
        substracting(storageFirstNumber, storageSecondNumber);
        substract = false;
        state = false;
        storageFirstNumber = [];
        storageSecondNumber = [];
    } else if (multiply === true) {
        multiplying(storageFirstNumber, storageSecondNumber);
        multiply = false;
        state = false;
        storageFirstNumber = [];
        storageSecondNumber = [];
    } else if (divide === true) {
        dividing(storageFirstNumber, storageSecondNumber);
        divide = false;
        state = false;
        storageFirstNumber = [];
        storageSecondNumber = [];
    }
}



