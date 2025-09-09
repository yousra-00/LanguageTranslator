const toggleButton = document.getElementById('btn');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    toggleButton.innerText = 'Light Mode';
}

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        toggleButton.innerText = 'Light Mode';
    } else {
        localStorage.setItem('theme', 'light');
        toggleButton.innerText = 'Dark Mode';
    }
});

const style = document.createElement('style');
style.innerHTML = `
    .dark-mode {
        background-color: #121212;
        color: white;
    }
    .dark-mode .container {
        background-color: #2b2b2b;
        color: #f0f0f0;
        border: 1px solid #333;
    }
    .dark-mode .selectArea {
        background-color: black;
    }
    .dark-mode .select1 {
        border-right: 5px solid #2b2b2b;
    }
    .dark-mode .select2 {
        border-left: 5px solid #2b2b2b;
    }
    .dark-mode #transfer {
        background-color: black;
        color: white;
    }
    button {
        margin: 20px;
        padding: 10px 20px;
        cursor: pointer;
        border-radius: 50px;
    }
`;
document.head.appendChild(style);

const selectTag = document.querySelectorAll("select");
const translateBtn = document.querySelector("#transfer");
const fromText = document.querySelector("#fromText");
const toText = document.querySelector("#toText");

fetch("languages.json")
    .then(res => res.json())
    .then(countries => {
        selectTag.forEach((tag, id) => {
            tag.innerHTML = "";
            for (const code in countries) {
                let selected = "";
                if (id === 0 && code === "en-GB") {
                    selected = "selected"; 
                } else if (id === 1 && code === "ar-SA") {
                    selected = "selected"; 
                     }
                let option = `<option value="${code}" ${selected}>${countries[code]}</option>`;
                tag.insertAdjacentHTML("beforeend", option);
            }
        });
    });

translateBtn.addEventListener("click", () => {
    let text = fromText.value.trim(),
        translateFrom = selectTag[0].value,
        translateTo = selectTag[1].value;

    if (!text) return; 
    let apiURL = `https://api.mymemory.translated.net/get?q=${text}&langpair=${translateFrom}|${translateTo}`;

    fetch(apiURL)
        .then(res => res.json())
        .then(data => {
            toText.value = data.responseData.translatedText;
        })
        .catch(() => {
            toText.value = "Error while translating!";
        });
});
