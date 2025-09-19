const nameInput = document.getElementById("Name");
const numInput = document.getElementById("phoneNumber");
const storeContainer = document.getElementById("storeContainer");

function getContacts() {
  const contacts = localStorage.getItem("contacts");
  return contacts ? JSON.parse(contacts) : [];
}

function saveContact(contacts) {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderContacts() {
  storeContainer.innerHTML = "";
  const contacts = getContacts();
  contacts.forEach((contact, index) => {
    let li = document.createElement("li");
    li.innerHTML = `<h3>Name: ${contact.name}</h3>
                    <p>Number: ${contact.phone}</p>`;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "remove";
    deleteBtn.onclick = () => removeContact(index);

    li.appendChild(deleteBtn);
    storeContainer.appendChild(li);
  });
}

function renderLetterCounts() {
  const letterCountsContainer = document.getElementById("letterCounts");
  if (!letterCountsContainer) return;

  const contacts = getContacts();
  const letterCounts = contacts.reduce((acc, contact) => {
    if (contact.name && contact.name.length > 0) {
      const firstLetter = contact.name.charAt(0).toUpperCase();
      if (firstLetter >= "A" && firstLetter <= "Z") {
        acc[firstLetter] = (acc[firstLetter] || 0) + 1;
      }
    }
    return acc;
  }, {});

  letterCountsContainer.innerHTML = "";
  const sortedLetters = Object.keys(letterCounts).sort();

  if (sortedLetters.length > 0) {
    let countsHTML = "<h4>Contacts</h4><h5>by first letter:</h5><ul>";
    sortedLetters.forEach((letter) => {
      countsHTML += `<li>${letter}: ${letterCounts[letter]}</li>`;
    });
    countsHTML += "</ul>";
    letterCountsContainer.innerHTML = countsHTML;
  }
}

function removeContact(index) {
  const contacts = getContacts();
  contacts.splice(index, 1);
  saveContact(contacts);
  updateDisplay();
}

function addNumber(event) {
  event.preventDefault();
  if (nameInput.value === "" || numInput.value === "") {
    alert("please fill the contact details correctly");
  } else {
    const contacts = getContacts();
    const newContact = {
      name: nameInput.value,
      phone: numInput.value,
    };
    contacts.unshift(newContact);
    saveContact(contacts);
    updateDisplay();
    nameInput.value = "";
    numInput.value = "";
  }
}

const searchInput = document.getElementById("searchNum");

searchInput.addEventListener("input", searchContact);
function searchContact() {
  const searchQuery = searchInput.value.toLowerCase();
  const contacts = getContacts();
  const filteredContacts = contacts.filter((contact) => {
    const contactName = contact.name.toLowerCase();
    const contactPhone = contact.phone.toLowerCase();
    return (
      contactName.includes(searchQuery) || contactPhone.includes(searchQuery)
    );
  });
  renderFilteredContacts(filteredContacts);
}

function renderFilteredContacts(filteredContacts) {
  storeContainer.innerHTML = "";
  filteredContacts.forEach((contact) => {
    let li = document.createElement("li");
    li.innerHTML = `<h3>${contact.name}</h3>
                    <p>${contact.phone}</p>`;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "remove";

    deleteBtn.onclick = () => {
      const allContacts = getContacts();
      const contactIndex = allContacts.findIndex(
        (c) => c.name === contact.name && c.phone === contact.phone
      );
      if (contactIndex > -1) {
        removeContact(contactIndex);
      }
    };

    li.appendChild(deleteBtn);
    storeContainer.appendChild(li);
  });
}

function updateDisplay() {
  renderContacts();
  renderLetterCounts();
}

window.onload = updateDisplay;
