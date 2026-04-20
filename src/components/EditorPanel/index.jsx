import { useAppContext } from '../../context/AppContext';
import { useState } from 'react';
import { NotebookPen, Send, X, Trash2, Clock } from "lucide-react";
import Button from '../Button';

const EditorPanel = () => {
  const { selectedProject, submitNotes, setSelectedProject, getProjectNotes, deleteNote } = useAppContext();
  const [noteContent, setNoteContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const projectNotes = selectedProject ? getProjectNotes(selectedProject.id) : [];

  const handleSubmit = async () => {
    if (!selectedProject) {
      setFeedback({ type: 'error', message: 'Please select a project first' });
      return;
    }

    if (!noteContent.trim()) {
      setFeedback({ type: 'error', message: 'Please enter some notes' });
      return;
    }

    setSubmitting(true);
    const result = await submitNotes(selectedProject.id, noteContent);
    
    setFeedback({
      type: result.success ? 'success' : 'error',
      message: result.message,
    });

    if (result.success) {
      setNoteContent('');
    }

    setSubmitting(false);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleClose = () => {
    setSelectedProject(null);
    setNoteContent('');
    setFeedback(null);
  };

  const handleDeleteNote = (noteId) => {
    if (selectedProject) {
      deleteNote(selectedProject.id, noteId);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      {/* Desktop Modal - Only shows when project is selected */}
      {selectedProject && (
        <>
          <div className="hidden lg:block fixed inset-0 bg-black bg-opacity-50 z-50" onClick={handleClose}></div>
          <div className="hidden lg:block fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl z-50 max-h-[85vh]">
            <div className="bg-white rounded-xl p-6 shadow-2xl h-full flex flex-col relative overflow-hidden">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
                aria-label="Close"
              >
                <X size={24} className="text-gray-600" />
              </button>

              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 pr-8">
                  {selectedProject.title}
                </h2>
                <p className="text-base text-gray-600">{selectedProject.description}</p>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="mb-4">
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">
                    Add New Note
                  </label>
                  <textarea
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Write your notes here..."
                    className="w-full p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none h-32"
                  />
                </div>

                {feedback && (
                  <div
                    className={`mb-4 p-3 text-base rounded-lg ${
                      feedback.type === 'success'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {feedback.message}
                  </div>
                )}

                <div className="mb-4">
                  <Button
                    onClick={handleSubmit}
                    variant="primary"
                    icon={<Send size={18} />}
                    disabled={submitting}
                    className="w-full justify-center"
                  >
                    {submitting ? 'Submitting...' : 'Submit Note'}
                  </Button>
                </div>

                {/* Saved Notes List */}
                {projectNotes.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <NotebookPen size={20} />
                      Saved Notes ({projectNotes.length})
                    </h3>
                    <div className="space-y-3">
                      {projectNotes.map((note) => (
                        <div
                          key={note.id}
                          className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-indigo-300 transition-colors"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Clock size={14} />
                              {formatDate(note.timestamp)}
                            </div>
                            <button
                              onClick={() => handleDeleteNote(note.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
                              aria-label="Delete note"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-gray-700 text-sm whitespace-pre-wrap">{note.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Mobile View - Always renders */}
      <div className="lg:hidden bg-white rounded-lg p-4 h-full flex flex-col shadow-lg overflow-hidden">
        {!selectedProject ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500 flex flex-col justify-center items-center">
              <NotebookPen size={64} className="mb-4 text-gray-400" />
              <p className="text-sm">Select a project to add notes</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                {selectedProject.title}
              </h2>
              <p className="text-sm text-gray-600">{selectedProject.description}</p>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="mb-4">
                <label className="text-xs font-semibold text-gray-700 mb-2 block">
                  Add New Note
                </label>
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Write your notes here..."
                  className="w-full p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none h-24"
                />
              </div>

              {feedback && (
                <div
                  className={`mb-3 p-2 text-sm rounded-lg ${
                    feedback.type === 'success'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <div className="mb-4">
                <Button
                  onClick={handleSubmit}
                  variant="primary"
                  icon={<Send size={18} />}
                  disabled={submitting}
                  className="w-full justify-center"
                >
                  {submitting ? 'Submitting...' : 'Submit Note'}
                </Button>
              </div>

              {/* Saved Notes List - Mobile */}
              {projectNotes.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <NotebookPen size={18} />
                    Saved Notes ({projectNotes.length})
                  </h3>
                  <div className="space-y-2">
                    {projectNotes.map((note) => (
                      <div
                        key={note.id}
                        className="bg-gray-50 rounded-lg p-3 border border-gray-200"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock size={12} />
                            {formatDate(note.timestamp)}
                          </div>
                          <button
                            onClick={() => handleDeleteNote(note.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            aria-label="Delete note"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-gray-700 text-xs whitespace-pre-wrap">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default EditorPanel;
