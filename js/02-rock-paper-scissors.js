function playRockPaperScissors() {
  // Step 1: Prompt user for their choice
  let userChoice = prompt("Choose rock, paper, or scissors:").toLowerCase();

  // Validate user input
  const validChoices = ["rock", "paper", "scissors"];
  if (!validChoices.includes(userChoice)) {
    alert("Invalid choice! Please enter rock, paper, or scissors.");
    return;
  }

  // Step 2: Generate computer's choice
  const randomNum = Math.floor(Math.random() * 3); // 0, 1, or 2
  const computerChoice = validChoices[randomNum];

  // Step 3: Determine the winner
  let result = "";

  if (userChoice === computerChoice) {
    result = "It's a tie!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper") ||
    (userChoice === "paper" && computerChoice === "rock")
  ) {
    result = "You win!";
  } else {
    result = "Computer wins!";
  }

  // Step 4: Display the result
  alert(`You chose ${userChoice}.\nComputer chose ${computerChoice}.\n${result}`);
}

// Run the game
playRockPaperScissors();