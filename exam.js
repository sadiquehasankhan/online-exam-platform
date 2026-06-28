

navigator.mediaDevices.getUserMedia({ video: true })
  .then(function(stream) {
    // Camera opened successfully — show live video
    document.getElementById("webcam").srcObject = stream;
    document.getElementById("cam-status").textContent = "Camera ON 🟢";
  })
  .catch(function() {
    // Camera blocked or not available
    document.getElementById("cam-status").textContent = "Camera blocked ❌";
  });


// -------------------------------------------
// TIMER — counts down from 15 minutes
// -------------------------------------------

let timeLeft = 900; // 900 seconds = 15 minutes
let startTime = Date.now(); // record when exam started (used for time taken)

let countdown = setInterval(function () {
  timeLeft = timeLeft - 1;

  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  let displaySeconds = seconds < 10 ? "0" + seconds : seconds;

  // Update timer text on screen
  document.getElementById("timer").textContent = minutes + ":" + displaySeconds;

  // Turn timer orange when 5 minutes left
  if (timeLeft <= 300) {
    document.getElementById("timer").style.backgroundColor = "#d97706";
  }

  // Turn timer red when 1 minute left
  if (timeLeft <= 60) {
    document.getElementById("timer").style.backgroundColor = "#dc2626";
  }

  // Auto submit when time runs out
  if (timeLeft <= 0) {
    clearInterval(countdown);
    submitExam();
  }

}, 1000);


// -------------------------------------------
// SUBMIT FUNCTION
// -------------------------------------------

function submitExam() {
  clearInterval(countdown);

  // Count score
  let score = 0;

  let q1 = document.querySelector('input[name="q1"]:checked');
  if (q1 && q1.value === "correct") { score++; }
  let q2 = document.querySelector('input[name="q2"]:checked');
  if (q2 && q2.value === "correct") { score++; }
  let q3 = document.querySelector('input[name="q3"]:checked');
  if (q3 && q3.value === "correct") { score++; }
  let q4 = document.querySelector('input[name="q4"]:checked');
  if (q4 && q4.value === "correct") { score++; }
  let q5 = document.querySelector('input[name="q5"]:checked');
  if (q5 && q5.value === "correct") { score++; }
  let q6 = document.querySelector('input[name="q6"]:checked');
  if (q6 && q6.value === "correct") { score++; }
  let q7 = document.querySelector('input[name="q7"]:checked');
  if (q7 && q7.value === "correct") { score++; }
  let q8 = document.querySelector('input[name="q8"]:checked');
  if (q8 && q8.value === "correct") { score++; }
  let q9 = document.querySelector('input[name="q9"]:checked');
  if (q9 && q9.value === "correct") { score++; }
  let q10 = document.querySelector('input[name="q10"]:checked');
  if (q10 && q10.value === "correct") { score++; }

  // Count wrong and skipped
  let wrong = 10 - score;

  // Time taken in seconds
  let timeTakenSeconds = Math.floor((Date.now() - startTime) / 1000);
  let mins = Math.floor(timeTakenSeconds / 60);
  let secs = timeTakenSeconds % 60;

  // Accuracy percentage
  let accuracy = Math.round((score / 10) * 100);

  // -------------------------------------------
  // PSEUDO INTELLIGENCE SCORE (0 to 100)
  // Formula: combines accuracy + speed bonus
  // Fast finish = higher score, slow = lower
  // -------------------------------------------

  // Speed bonus: finishing in under 5 mins gives +20, under 10 mins gives +10
  let speedBonus = 0;
  if (timeTakenSeconds < 300) { speedBonus = 20; }       // under 5 mins
  else if (timeTakenSeconds < 600) { speedBonus = 10; }  // under 10 mins

  // Raw intelligence score = accuracy + speed bonus, max 100
  let intelligenceScore = Math.min(100, accuracy + speedBonus);

  // Intelligence label based on score
  let intelligenceLabel = "";
  let intelligenceColor = "";
  if (intelligenceScore >= 90) {
    intelligenceLabel = "Genius 🧠";
    intelligenceColor = "#7c3aed";
  } else if (intelligenceScore >= 75) {
    intelligenceLabel = "Above Average 🌟";
    intelligenceColor = "#2563eb";
  } else if (intelligenceScore >= 60) {
    intelligenceLabel = "Average 👍";
    intelligenceColor = "#16a34a";
  } else if (intelligenceScore >= 40) {
    intelligenceLabel = "Below Average 📚";
    intelligenceColor = "#d97706";
  } else {
    intelligenceLabel = "Needs Practice 💪";
    intelligenceColor = "#dc2626";
  }

  // Hide exam, show results
  document.getElementById("examSection").style.display = "none";
  document.getElementById("resultBox").style.display = "block";

  // Fill in result text
  document.getElementById("resultScore").textContent = "You scored " + score + " out of 10";
  document.getElementById("timeTaken").textContent = mins + "m " + secs + "s";
  document.getElementById("accuracyVal").textContent = accuracy + "%";
  document.getElementById("intelligenceVal").textContent = intelligenceScore;
  document.getElementById("intelligenceLabel").textContent = intelligenceLabel;
  document.getElementById("intelligenceLabel").style.color = intelligenceColor;
  document.getElementById("intelligenceBar").style.width = intelligenceScore + "%";
  document.getElementById("intelligenceBar").style.backgroundColor = intelligenceColor;

  // Pass or fail heading
  if (score >= 6) {
    document.getElementById("resultTitle").textContent = "🎉 You Passed!";
    document.getElementById("resultTitle").className = "passed";
    document.getElementById("resultMessage").textContent = "Great job! You got " + score + "/10.";
  } else {
    document.getElementById("resultTitle").textContent = "❌ You Failed";
    document.getElementById("resultTitle").className = "failed";
    document.getElementById("resultMessage").textContent = "You got " + score + "/10. Passing mark is 6. Try again!";
  }

  // Draw charts after a small delay so the result box is visible first
  setTimeout(function() {
    drawPieChart(score, wrong);
    drawHistogram(score, wrong, accuracy, intelligenceScore);
  }, 300);
}


// -------------------------------------------
// PIE CHART — drawn using HTML Canvas
// Canvas is like a drawing board in the browser
// -------------------------------------------

function drawPieChart(correct, wrong) {
  // Get the canvas element from HTML
  let canvas = document.getElementById("pieChart");
  let ctx = canvas.getContext("2d"); // ctx = the pen/brush to draw with

  let total = correct + wrong;
  let centerX = canvas.width / 2;   // middle of canvas horizontally
  let centerY = canvas.height / 2;  // middle of canvas vertically
  let radius = 90;                   // size of the circle

  // Calculate how big each slice should be (in radians)
  // A full circle = 2 * Math.PI radians
  let correctAngle = (correct / total) * 2 * Math.PI;
  let wrongAngle   = (wrong   / total) * 2 * Math.PI;

  // Clear canvas before drawing
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // --- Draw CORRECT slice (green) ---
  ctx.beginPath();
  ctx.moveTo(centerX, centerY);          // start from center
  ctx.arc(centerX, centerY, radius, 0, correctAngle); // draw arc
  ctx.closePath();
  ctx.fillStyle = "#16a34a";             // green
  ctx.fill();

  // --- Draw WRONG slice (red) ---
  ctx.beginPath();
  ctx.moveTo(centerX, centerY);
  ctx.arc(centerX, centerY, radius, correctAngle, correctAngle + wrongAngle);
  ctx.closePath();
  ctx.fillStyle = "#dc2626";             // red
  ctx.fill();

  // --- Draw centre white circle (makes it a donut chart) ---
  ctx.beginPath();
  ctx.arc(centerX, centerY, 45, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // --- Score text in the centre ---
  ctx.fillStyle = "#111";
  ctx.font = "bold 20px Arial";
  ctx.textAlign = "center";
  ctx.fillText(correct + "/10", centerX, centerY + 7);
}


// -------------------------------------------
// HISTOGRAM — drawn using HTML Canvas
// Shows 4 bars side by side for comparison
// -------------------------------------------

function drawHistogram(correct, wrong, accuracy, intelligenceScore) {
  let canvas = document.getElementById("histChart");
  let ctx = canvas.getContext("2d");

  // The 4 bars we want to show
  let bars = [
    { label: "Correct",  value: correct,          max: 10,  color: "#16a34a" },
    { label: "Wrong",    value: wrong,             max: 10,  color: "#dc2626" },
    { label: "Accuracy", value: accuracy,          max: 100, color: "#2563eb" },
    { label: "IQ Score", value: intelligenceScore, max: 100, color: "#7c3aed" },
  ];

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let barWidth = 60;   // how wide each bar is
  let gap = 30;        // gap between bars
  let chartHeight = 160; // maximum bar height in pixels
  let startX = 40;     // where the first bar starts

  bars.forEach(function(bar, index) {
    // Calculate bar height as a proportion of max value
    // e.g. 7 correct out of 10 max → 70% of chartHeight
    let barHeight = (bar.value / bar.max) * chartHeight;

    // X position of this bar
    let x = startX + index * (barWidth + gap);

    // Y position (canvas Y goes top to bottom, so we subtract from bottom)
    let y = chartHeight + 30 - barHeight; // 30 = bottom padding

    // Draw the bar rectangle
    ctx.fillStyle = bar.color;
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, 6); // 6 = rounded corners
    ctx.fill();

    // Draw value on top of the bar
    ctx.fillStyle = "#111";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.fillText(bar.value, x + barWidth / 2, y - 8);

    // Draw label below the bar
    ctx.fillStyle = "#555";
    ctx.font = "11px Arial";
    ctx.fillText(bar.label, x + barWidth / 2, chartHeight + 52);
  });
}


// -------------------------------------------
// RESTART
// -------------------------------------------

function restartExam() {
  location.reload(); // refreshes the page — easiest restart
}
