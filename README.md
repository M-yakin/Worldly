# Wordly: Dictionary App

A fast, clean dictionary web app built with **vanilla JavaScript**. Type any English word to get its pronunciation, definitions grouped by part of speech, example sentences and synonyms. Data comes live from the [Free Dictionary API](https://dictionaryapi.dev/).

## Features

- **Search any English word** with input validation
- **Phonetic spelling** and a **play button for pronunciation audio** (when available)
- **Definitions grouped by part of speech**, with example sentences
- **Clickable synonyms** that look up the new word instantly
- **Loading state** and friendly **error messages** (for example, word not found)

## Tech stack

- HTML5, CSS3
- JavaScript (ES6+): `async/await`, Fetch API, DOM manipulation, event listeners
- [Free Dictionary API](https://dictionaryapi.dev/)

## How it works

1. The search form's submit handler validates the input and calls `fetchWord(word)`.
2. `fetchWord` requests `https://api.dictionaryapi.dev/api/v2/entries/en/<word>`, shows a loader, and throws a readable error if the word isn't found.
3. `displayWord` builds the results with DOM methods: title, phonetic, meanings, examples and synonym buttons.

## Getting started

No build step or install needed.

```bash
git clone https://github.com/M-yakin/Worldly.git
cd Worldly
```

Open `index.html` in your browser, or use the VS Code Live Server extension.

## What I learned

- Working with a real REST API using `fetch` and `async/await`
- Handling loading, success and error states in the UI
- Building dynamic content safely with `createElement` and `textContent`

## Author

**Yakin**: [github.com/M-yakin](https://github.com/M-yakin)
