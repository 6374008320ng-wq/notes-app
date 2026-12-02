import { useState } from "react";
import { Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";

function Home({ notes, onDelete }) {
  const [query, setQuery] = useState("");
  const filtered = notes.filter((n) =>
    (n.title + n.content).toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <SearchBar value={query} onChange={setQuery} />
      {filtered.length === 0 ? (
        <p className="empty">No notes found.</p>
      ) : (
        <div className="grid">
          {filtered.map((n) => (
            <NoteCard key={n.id} note={n} onDelete={onDelete} />
          ))}
        </div>
      )}
    </>
  );
}

function AddNote({ onAdd }) {
  const navigate = useNavigate();
  return (
    <NoteForm
      onSubmit={(d) => {
        onAdd(d);
        navigate("/");
      }}
    />
  );
}

function EditNote({ notes, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const note = notes.find((n) => n.id === id);
  if (!note) return <p className="empty">Note not found.</p>;
  return (
    <NoteForm
      initial={note}
      onSubmit={(d) => {
        onUpdate(id, d);
        navigate("/");
      }}
    />
  );
}

export default function App() {
  const [notes, setNotes] = useLocalStorage("notes", []);

  const addNote = (d) =>
    setNotes([{ id: Date.now().toString(), ...d }, ...notes]);
  const updateNote = (id, d) =>
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...d } : n)));
  const deleteNote = (id) => {
    if (window.confirm("Delete this note?"))
      setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="container">
      <header>
        <h1>📝 My Notes</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/add">+ Add Note</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home notes={notes} onDelete={deleteNote} />} />
        <Route path="/add" element={<AddNote onAdd={addNote} />} />
        <Route
          path="/edit/:id"
          element={<EditNote notes={notes} onUpdate={updateNote} />}
        />
      </Routes>
    </div>
  );
}