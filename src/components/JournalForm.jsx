import { useState } from "react";

function JournalForm({ addNote }) {
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (note.trim() === "") return;

    addNote(note);

    setNote("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Yeni Not Ekle</h3>

      <input
        type="text"
        placeholder="Notunu yaz..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button type="submit">Kaydet</button>
    </form>
  );
}

export default JournalForm;