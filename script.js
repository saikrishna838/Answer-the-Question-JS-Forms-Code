let questionsFormEl = document.getElementById("questionsForm");
let submitBtnEl = document.getElementById("submitBtn");
let resultMsgEl = document.getElementById("resultMsg");

let capitalCity = "Delhi";

questionsFormEl.addEventListener("change", function(event) {
    event.preventDefault(); // Prevent form submission from refreshing the page

    let selectedOption = document.querySelector('input[name="city"]:checked'); // Get selected radio button

    if (!selectedOption) { // If no option is selected
        resultMsgEl.textContent = "Please select the city!";
        resultMsgEl.style.color = "#dc3545";
    } else if (selectedOption.value === capitalCity) { // If correct answer is selected
        resultMsgEl.textContent = "Correct Answer!";
        resultMsgEl.style.color = "#2b9a40";
    } else { // If wrong answer is selected
        resultMsgEl.textContent = "Wrong Answer!";
        resultMsgEl.style.color = "#dc3545";
    }
});