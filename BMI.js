const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseFloat(document.querySelector('#height').value);
  const weight = parseFloat(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  // Clear previous results
  results.innerHTML = '';

  // Validation
  if (isNaN(height) || height <= 0) {
    results.innerHTML = `❌ Please enter a valid height (positive number)`;
    return;
  }

  if (isNaN(weight) || weight <= 0) {
    results.innerHTML = `❌ Please enter a valid weight (positive number)`;
    return;
  }

  // Calculate BMI (height in cm, weight in kg)
  const bmi = (weight / ((height * height) / 10000)).toFixed(2);

  // Determine BMI category
  let category = '';
  let emoji = '';

  if (bmi < 18.6) {
    category = 'Underweight';
    emoji = '⬇️';
  } else if (bmi >= 18.6 && bmi <= 24.9) {
    category = 'Normal weight';
    emoji = '✅';
  } else {
    category = 'Overweight';
    emoji = '⬆️';
  }

  // Display result
  results.innerHTML = `<span>BMI: ${bmi} - ${category} ${emoji}</span>`;
});