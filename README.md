# 📝 Live Character Counter

A simple React component that implements a textarea with a live character counter.

## 🚀 Features

- Controlled textarea input
- Real-time character counting
- Counter turns **yellow** at 80% of the limit
- Counter turns **red** when the limit is exceeded
- Submit button is disabled when over the limit
- Clean and minimal UI

## 🛠 Tech Stack

- React
- useState Hook
- Conditional className styling

## 📦 Installation

```bash
git clone https://github.com/your-username/live-character-counter.git
cd live-character-counter
npm install
npm start
```

## 🧠 How It Works

- useState stores the textarea value
- Character count updates on every change
- When count reaches 80% of max limit → warning state (yellow)
- When count exceeds limit → error state (red)
- Submit button becomes disabled if over the limit

## 📂 Project Structure

```
src/
 ├── App.js
 ├── components/
 │    └── CharacterCounter.js
 └── styles.css
```
