
// function - Takes in block of code and does not execute unless triggered

// function changeParagraph () {
//   firstParagraph.innerHTML = 'loading...'
//   console.log(firstParagraph.innerHTML);
// }
// changeParagraph()


function showMyName() {
  console.log(myName.innerHTML);
  myName.innerHTML = 'Oluwalayomi'
}

function showGrade() {
  console.log(userInput.value);
  const score = Number(userInput.value)
  console.log(score);
}

function printSomething() {
  window.print()
}