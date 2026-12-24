"use client";

import { useEffect, useRef, useState } from "react";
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
    <section className="notes-section section-shell motion-section" id="notes" aria-labelledby="notes-title">
      <div className="section-rail">
        <p className="section-number">04</p>
        <p className="rail-label">Notes</p>
      </div>
      <div className="notes-content">
        <h2 id="notes-title">Field notes.</h2>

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
                <article className="note-row" key={note.id}>
                  <h3>{note.title}</h3>
                  <time dateTime={note.date || undefined}>{formatDate(note.date)}</time>
                  <p className="note-summary">{summary}</p>
                  <button
                    className="note-toggle"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelectedNote(note)}
                  >
                    Read note <span aria-hidden="true">→</span>
                  </button>
                </article>
              );
            })}
          </div>

          {notes.length > visibleCount && (
            <button
              className="note-toggle notes-more"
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
                <span>Field notes</span>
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
