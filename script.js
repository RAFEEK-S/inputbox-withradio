const results = [];

function submit() {
  const firstRoutine = document.getElementById("daily-routine").value;
  const dailyWorks = document.getElementById("daily-works").value;
  const eveningTime = document.getElementById("radio-evening");
  const morningTime = document.getElementById("radio-morning");
  let time;

  if (eveningTime.checked) {
    time = eveningTime.value;
  } else if (morningTime.checked) {
    time = morningTime.value;
  }

  results.push({ firstRoutine, dailyWorks, time });
  console.log(results);
  clearInput();
}

function clearInput() {
  (document.getElementById("daily-routine").value = "");
 (document.getElementById("daily-works").value = "");
}
