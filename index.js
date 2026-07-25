const searchForm = document.getElementById("search-form");
const wordInput = document.getElementById("word-input");
const resultsDiv = document.getElementById("results");
const errorDiv = document.getElementById("error-message");
const wordTitle = document.getElementById("word-title");
const phonetic = document.getElementById("phonetic");
const meaningsDiv = document.getElementById("meanings");
const synonymsDiv = document.getElementById("synonyms");
const synonymsSection = document.getElementById("synonyms-section");
const audioBtn = document.getElementById("audio-btn");

const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

searchForm.addEventListener("submit", handleSearch);

async function handleSearch(e) {
  e.preventDefault();
  const word = wordInput.value.trim().toLowerCase();

  if (!word) {
    showError("Please enter a word");
    return;
  }

  await fetchWord(word);
  wordInput.value = "";
}

async function fetchWord(word) {
  try {
    hideError();
    resultsDiv.classList.add("hidden");
    document.getElementById("loading").classList.remove("hidden");

    const response = await fetch(API_URL + word);

    if (!response.ok) {
      throw new Error(`Word "${word}" not found`);
    }

    const data = await response.json();
    displayWord(data[0]);
    document.getElementById("loading").classList.add("hidden");
  } catch (error) {
    document.getElementById("loading").classList.add("hidden");
    showError(error.message);
  }
}

function displayWord(wordData) {
  wordTitle.textContent = wordData.word;
  phonetic.textContent = wordData.phonetic || "Pronunciation not available";

  meaningsDiv.innerHTML = "";

  wordData.meanings.forEach((meaning) => {
    const meaningDiv = document.createElement("div");
    meaningDiv.className = "meaning";

    const partOfSpeech = document.createElement("h3");
    partOfSpeech.textContent = meaning.partOfSpeech;
    meaningDiv.appendChild(partOfSpeech);

    meaning.definitions.forEach((def) => {
      const defDiv = document.createElement("div");
      defDiv.className = "definition";
      defDiv.textContent = "• " + def.definition;
      meaningDiv.appendChild(defDiv);

      if (def.example) {
        const exDiv = document.createElement("div");
        exDiv.className = "example";
        exDiv.textContent = '"' + def.example + '"';
        meaningDiv.appendChild(exDiv);
      }
    });

    meaningsDiv.appendChild(meaningDiv);
  });

  displaySynonyms(wordData);
  displayAudio(wordData);
  resultsDiv.classList.remove("hidden");
}

function displaySynonyms(wordData) {
  let allSynonyms = [];

  wordData.meanings.forEach((meaning) => {
    if (meaning.synonyms) {
      allSynonyms = allSynonyms.concat(meaning.synonyms);
    }
  });

  if (allSynonyms.length > 0) {
    synonymsDiv.innerHTML = "";
    allSynonyms.slice(0, 10).forEach((syn) => {
      const synBtn = document.createElement("span");
      synBtn.className = "synonym";
      synBtn.textContent = syn;
      synBtn.onclick = () => searchForWord(syn);
      synonymsDiv.appendChild(synBtn);
    });
    synonymsSection.classList.remove("hidden");
  } else {
    synonymsSection.classList.add("hidden");
  }
}

function displayAudio(wordData) {
  const phonetics = wordData.phonetics || [];
  const audioFile = phonetics.find((p) => p.audio)?.audio;

  if (audioFile) {
    audioBtn.onclick = () => {
      new Audio(audioFile).play();
    };
    audioBtn.style.display = "inline-block";
  } else {
    audioBtn.style.display = "none";
  }
}

function searchForWord(word) {
  wordInput.value = word;
  fetchWord(word);
}

function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
  resultsDiv.classList.add("hidden");
}

function hideError() {
  errorDiv.classList.add("hidden");
  errorDiv.textContent = "";
}
