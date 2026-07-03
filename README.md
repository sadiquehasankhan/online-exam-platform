# 📝 Online Examination Platform

A fully functional browser-based exam system built using pure
HTML, CSS, and JavaScript — no frameworks, no libraries.

---

## 🔗 Live Demo
👉 https://sadiquehasankhan.github.io/online-exam-platform/exam.html

---

## ✅ Features

- 10 multiple choice questions(can be improved in numbers)
- 15 minute live countdown timer
  - Green → Orange (5 mins left) → Red (1 min left)
  - Auto submits when time runs out
- Webcam based proctoring using WebRTC
- Auto grading system
- Result screen with:
  - Score out of 10
  - Accuracy percentage
  - Time taken
  - Pie chart — Correct vs Wrong
  - Intelligence Score out of 100
  - Speed bonus system

---

## 🧠 Intelligence Score System

| Score | Label |
|-------|-------|
| 90-100 | Genius 🧠 |
| 75-89 | Above Average 🌟 |
| 60-74 | Average 👍 |
| 40-59 | Below Average 📚 |
| 0-39 | Needs Practice 💪 |

Score = Accuracy % + Speed Bonus
- Finish under 5 mins → +20 bonus
- Finish under 10 mins → +10 bonus

---

## 🛠️ Tech Stack

| Technology | Used For |
|------------|----------|
| HTML5 | Page structure and questions |
| CSS3 | Styling, colours, animations |
| JavaScript | Timer, scoring, charts |
| HTML Canvas API | Drawing the pie chart |
| WebRTC getUserMedia | Webcam proctoring |
| GitHub Pages | Live deployment |

---

## 📁 File Structure

online-exam-platform/
│
├── exam.html        → All questions and result screen
├── exam.css         → All styling and colours
├── exam.js          → Timer, scoring, webcam, pie chart
└── images_exam.jpeg → Background image for result screen

---

## 🚀 How to Run Locally

1. Download all 4 files
2. Keep them in the same folder
3. Double click exam.html
4. Opens in your browser — done!

---

## 📖 What I Learned

- JavaScript timers using setInterval
- Reading form inputs using querySelector
- Showing and hiding elements using display
- Drawing charts using HTML Canvas
- Accessing webcam using getUserMedia API
- Connecting HTML CSS and JS as separate files
- Deploying a live website using GitHub Pages

---

## 👨‍💻 Author

Sadique Hasan Khan
 — Web Development internship opportunity offered by Codec Technologies

---

## 🙏 Acknowledgement

Built as part of the Codec Technologies Web Development
learning program.
