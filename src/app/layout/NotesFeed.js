"use client";

import { useEffect, useRef, useState } from "react";
import SectionHead from "../components/SectionHead";
import { lockScroll } from "../components/smoothScroll";

const visibleCount = 4;

function formatDate(date) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export default function NotesFeed({ notes, unavailable }) {
  const [showAll, setShowAll] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const dialogRef = useRef(null);
  const visibleNotes = showAll ? notes : notes.slice(0, visibleCount);

  useEffect(() => {
    if (!selectedNote || !dialogRef.current) return undefined;

    const dialog = dialogRef.current;
    dialog.showModal();
    lockScroll(true);

    return () => {
      lockScroll(false);
      if (dialog.open) dialog.close();
    };
  }, [selectedNote]);

  return (
    <section className="section" id="notes" aria-labelledby="notes-title">
      <SectionHead eyebrow="Writing" id="notes-title" title="Notes from the build." aside="Short write-ups on what I learn while shipping. Mostly in Bahasa Indonesia." />
      <div className="notes-content">

      {unavailable ? (
        <p className="notes-state">Notes are temporarily unavailable.</p>
      ) : notes.length === 0 ? (
        <p className="notes-state">No notes published yet.</p>
      ) : (
        <>
          <div className="notes-list">
            {visibleNotes.map((note) => {
              const summary = note.content.length > 190
                ? `${note.content.slice(0, 190).trimEnd()}…`
                : note.content;

              return (
                <article className="note-row" key={note.id} data-reveal>
                  <time dateTime={note.date || undefined}>{formatDate(note.date)}</time>
                  <div className="note-main">
                    <h3>{note.title}</h3>
                    <p className="note-summary">{summary}</p>
                  </div>
                  <button
                    className="note-open"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelectedNote(note)}
                  >
                    <span className="visually-hidden">Read note: {note.title}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </article>
              );
            })}
          </div>

          {notes.length > visibleCount && (
            <button
              className="pill notes-more"
              type="button"
              onClick={() => setShowAll((value) => !value)}
            >
              {showAll ? "Show fewer notes" : `Show all ${notes.length} notes`}
            </button>
          )}
        </>
      )}
        <dialog
          className="note-dialog"
          ref={dialogRef}
          data-lenis-prevent
          aria-labelledby="note-dialog-title"
          onClose={() => setSelectedNote(null)}
        >
          {selectedNote && (
            <>
              <div className="note-dialog-topline">
                <span>Writing</span>
                <button className="note-dialog-close" type="button" onClick={() => dialogRef.current?.close()}>
                  Close
                </button>
              </div>
              <time className="note-dialog-date" dateTime={selectedNote.date || undefined}>
                {formatDate(selectedNote.date)}
              </time>
              <h3 id="note-dialog-title">{selectedNote.title}</h3>
              <p className="note-dialog-body">{selectedNote.content || "This note has no body text."}</p>
            </>
          )}
        </dialog>
      </div>
    </section>
  );
}
