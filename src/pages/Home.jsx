import { useState, useEffect } from "react";
import JournalForm from "../components/JournalForm.jsx";

function Home() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("astroNotes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    localStorage.setItem("astroNotes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const deleteNote = (indexToDelete) => {
    setNotes(notes.filter((_, index) => index !== indexToDelete));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditingText(
      typeof notes[index] === "string" ? notes[index] : notes[index].text
    );
  };

  const saveEdit = () => {
    if (editingText.trim() === "") return;

    const updatedNotes = notes.map((note, index) =>
      index === editingIndex ? editingText : note
    );

    setNotes(updatedNotes);
    setEditingIndex(null);
    setEditingText("");
  };

  return (
    <div className="container">
      <h1>🌙 Astro Günlüğü ✨</h1>
      <p>🔮 Rüyalarını, hislerini ve astroloji notlarını burada sakla.</p>

      <JournalForm addNote={addNote} />

      <h2>📚 Kayıtlarım</h2>

      {notes.map((note, index) => (
        <div key={index} className="card">
          {editingIndex === index ? (
            <>
              <input
                type="text"
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
              />

              <button onClick={saveEdit}>🌟 Kaydet</button>
            </>
          ) : (
            <>
              <p>{typeof note === "string" ? note : note.text}</p>

              <button onClick={() => startEdit(index)}>✏️ Düzenle</button>
              <button onClick={() => deleteNote(index)}>🗑️ Sil</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Home;