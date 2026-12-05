
/* ==========================
   ROSY PAGES ♡
   Digital Diary
========================== */

// Retrieve saved diary entries
function getEntries() {
    return JSON.parse(
        localStorage.getItem("rosyEntries") || "[]"
    );
}


// Save diary entries
function saveEntry() {

    const title = document
        .getElementById("entryTitle")
        .value.trim();

    const text = document
        .getElementById("entryText")
        .value.trim();

    if (!title || !text) {
        alert("Please fill out both fields! ♡");
        return;
    }

    const entries = getEntries();

    const newEntry = {
        id: Date.now(),
        title: title,
        text: text,
        date: new Date().toLocaleDateString()
    };

    entries.unshift(newEntry);

    localStorage.setItem(
        "rosyEntries",
        JSON.stringify(entries)
    );

    document.getElementById("entryTitle").value = "";
    document.getElementById("entryText").value = "";

    displayEntries();

    alert("Your entry has been saved! 🌷");
}


// Display diary entries
function displayEntries() {

    const entries = getEntries();

    const entryList = document.getElementById("entryList");

    entryList.innerHTML = "";

    if (entries.length === 0) {
        entryList.textContent =
            "Your diary is waiting for its first page. ♡";
        return;
    }

    entries.forEach(entry => {

        const card = document.createElement("article");

        const heading = document.createElement("h3");
        heading.textContent = entry.title;

        const date = document.createElement("small");
        date.textContent = "♡ " + entry.date;

        const content = document.createElement("p");
        content.textContent = entry.text;

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(content);

        entryList.appendChild(card);

    });
}


// Load entries when the website opens
document.addEventListener("DOMContentLoaded", displayEntries);
