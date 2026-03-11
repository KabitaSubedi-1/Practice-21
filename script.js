const noteTitle = document.getElementById("noteTitle");
const noteText = document.getElementById("noteText");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  notesContainer.innerHTML = "";

  if (notes.length === 0) {
    notesContainer.innerHTML = "<p>No notes yet. Add your first note.</p>";
    return;
  }

  notes.forEach((note, index) => {
    const noteCard = document.createElement("div");
    noteCard.className = "note-card";

    noteCard.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.text}</p>
      <button onclick="deleteNote(${index})">Delete</button>
    `;

    notesContainer.appendChild(noteCard);
  });
}

function addNote() {
  const title = noteTitle.value.trim();
  const text = noteText.value.trim();

  if (title === "" || text === "") {
    alert("Please fill in both title and note.");
    return;
  }

  notes.push({ title, text });
  saveNotes();
  renderNotes();

  noteTitle.value = "";
  noteText.value = "";
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  renderNotes();
}

addNoteBtn.addEventListener("click", addNote);

renderNotes();