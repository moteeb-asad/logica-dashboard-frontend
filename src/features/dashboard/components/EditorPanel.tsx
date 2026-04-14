"use client";

import { FormEvent, memo, useState } from "react";

import { useNotes, useSelectedProject } from "../context/DashboardContext";

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Memoized note item
const NoteItem = memo(function NoteItem({
  content,
  createdAt,
}: {
  content: string;
  createdAt: string;
}) {
  return (
    <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
      <p className="text-sm text-gray-700">{content}</p>
      <p className="text-[10px] text-gray-400 mt-1">{formatDate(createdAt)}</p>
    </div>
  );
});

export default function EditorPanel() {
  const { selectedProject, selectProject } = useSelectedProject();
  const { notes, addNote, isSubmittingNote } = useNotes(selectedProject?.id);
  const [noteContent, setNoteContent] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !noteContent.trim()) return;

    await addNote(selectedProject.id, noteContent.trim());
    setNoteContent("");
  };

  const handleClose = () => {
    selectProject(null);
  };

  if (!selectedProject) {
    return null;
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0088CC]/10 rounded-full flex items-center justify-center">
            <i className="fas fa-folder-open text-[#0088CC]"></i>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0088CC]">
              {selectedProject.title}
            </h3>
            <p className="text-xs text-gray-400">
              Last updated: {formatDate(selectedProject.updatedAt)}
            </p>
          </div>
        </div>
        <button
          onClick={handleClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close panel"
        >
          <i className="fas fa-times text-gray-400"></i>
        </button>
      </div>

      {/* Description */}
      <div className="p-4 border-b border-gray-100 shrink-0">
        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">
          Description
        </h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          {selectedProject.description}
        </p>
      </div>

      {/* Notes section */}
      <div className="flex-1 min-h-0 flex flex-col p-4">
        <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 shrink-0">
          Notes ({notes.length})
        </h4>

        {/* Notes list */}
        <div className="flex-1 min-h-0 overflow-y-auto space-y-2 custom-scrollbar mb-4">
          {notes.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">
              No notes yet. Add your first note below.
            </p>
          ) : (
            notes.map((note) => (
              <NoteItem
                key={note.id}
                content={note.content}
                createdAt={note.createdAt}
              />
            ))
          )}
        </div>

        {/* Add note form */}
        <form onSubmit={handleSubmit} className="shrink-0">
          <div className="flex gap-2">
            <input
              type="text"
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Add a note..."
              className="flex-1 px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088CC]/30 focus:border-[#0088CC]"
              disabled={isSubmittingNote}
            />
            <button
              type="submit"
              disabled={isSubmittingNote || !noteContent.trim()}
              className="px-4 py-2 bg-[#0088CC] text-white text-sm font-bold rounded-lg hover:bg-[#0077b3] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmittingNote ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                <i className="fas fa-paper-plane"></i>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
