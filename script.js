let secretNumber = Math.floor(Math.random() * 9) + 1;

let guess = parseInt(prompt("Guess a number between 1 and 9:"));


switch (guess) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
  case 6:
  case 7:
  case 8:
  case 9:
    if (guess === secretNumber) {
      console.log("Correct! The number was " + secretNumber);
    } else {
      console.log("Wrong! Try Again");
    }
    break;

  default:
    alert("Please enter a number between 1 and 9.");
}

