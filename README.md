<div align="center">

# 💱 Currency Converter

**Convert between 150+ world currencies with live exchange rates and country flags.**

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-8E2DE2?style=for-the-badge)](https://sunnysingh1008.github.io/currencyConverter/)
<img src="https://skillicons.dev/icons?i=js,html,css" height="28" alt="JavaScript, HTML and CSS"/>

</div>

---

## ✨ Features

- 🌍 **150+ currencies** in searchable dropdowns, each with its country flag
- 📈 **Live exchange rates** fetched from the [fawazahmed0 currency API](https://github.com/fawazahmed0/exchange-api) (via jsDelivr CDN)
- 🇺🇸➡️🇮🇳 Defaults to **USD → INR**, ready to convert on load
- 🚩 Flags update instantly when you change a currency ([FlagsAPI](https://flagsapi.com))
- 🛡️ Amount validation — empty or invalid input safely falls back to 1
- ⚡ Async `fetch` with error handling, result shown to 2 decimal places

## 🛠️ Tech Stack

- **JavaScript (ES6+)** — async/await, fetch API, DOM manipulation
- **HTML5 / CSS3** — clean converter card UI

## 🚀 Run Locally

```bash
git clone https://github.com/SunnySingh1008/currencyConverter.git
cd currencyConverter
```

Open `index.html` in your browser (internet needed for live rates), or try the [live demo](https://sunnysingh1008.github.io/currencyConverter/).

## 📂 Project Structure

```
currencyConverter/
├── index.html     # Converter UI
├── currency.css   # Styles
├── currency.js    # Conversion logic + API calls
└── code.js        # Currency code → country code map
```

## 🎯 What I Learned

Working with real APIs, handling async data and errors, and dynamically building UI (dropdown options, flags) from data.

---

<div align="center">

Built with 💜 by **[Sunny Singh](https://github.com/SunnySingh1008)** · MERN Stack Developer, Kanpur, India

</div>
