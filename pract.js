const buttonElement = document.querySelector('.js-button');

console.log(buttonElement);
console.log(buttonElement.classList.contains('js-button')); // Output: true


function toggledButton(selector){
    const toggledElement = document.querySelector(selector);

  if (!toggledElement.classList.contains('is-toggled')){
    turnOffPreviousButton();
    toggledElement.classList.add('is-toggled');
  } else {
    toggledElement.classList.remove('is-toggled');
  }
   }

function turnOffPreviousButton() {
  const previousButton = document.querySelector('.is-toggled');

  if (previousButton) {
    previousButton.classList.remove('is-toggled');
  }
}


function handleCostKeydown(event) {
  if (event.key === 'Enter') {
    calculateTotal();
  }
}

function calculateTotal() {
  const inputElement = document.querySelector('.js-cost-input');
  let cost = Number(inputElement.value);

  // First, reset all previous messages.
  document.querySelector('.js-total-cost')
    .innerHTML = '';
  document.querySelector('.js-error-message')
    .innerHTML = '';

  if (cost < 0) {
    document.querySelector('.js-error-message')
      .innerHTML = 'Error: cost cannot be less than $0';
    // If we display an error, we can use return to
    // end this function immediately. This is called
    // an "early return" and it makes the code cleaner
    // because it reduces nesting / indents.
    return;
  }

  if (cost < 40) {
    cost = cost + 10;
  }

  document.querySelector('.js-total-cost')
    .innerHTML = `$${cost}`;
}