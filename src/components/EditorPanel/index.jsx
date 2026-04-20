import { useAppContext } from '../../context/AppContext';
import { useState } from 'react';
import { NotebookPen, Send, X } from "lucide-react";
import Button from '../Button';

const EditorPanel = () => {
  const { selectedProject, submitNotes, setSelectedProject } = useAppContext();
  const [noteContent, setNoteContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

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

  return (
    <>
      {/* Desktop Modal - Only shows when project is selected */}
      {selectedProject && (
        <>
          <div className="hidden lg:block fixed inset-0 bg-black bg-opacity-50 z-50" onClick={handleClose}></div>
          <div className="hidden lg:block fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50">
            <div className="bg-white rounded-xl p-6 shadow-2xl max-h-[80vh] flex flex-col relative">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close"
              >
                <X size={24} className="text-gray-600" />
              </button>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 pr-8">
                  {selectedProject.title}
                </h2>
                <p className="text-base text-gray-600">{selectedProject.description}</p>
              </div>

              <div className="flex-1 flex flex-col overflow-hidden">
                <label className="text-sm font-semibold text-gray-700 mb-2">
                  Your Notes
                </label>
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Write your notes here..."
                  className="flex-1 p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              {feedback && (
                <div
                  className={`mt-4 p-3 text-base rounded-lg ${
                    feedback.type === 'success'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <div className="mt-4">
                <Button
                  onClick={handleSubmit}
                  variant="primary"
                  icon={<Send size={18} />}
                  disabled={submitting}
                  className="w-full justify-center"
                >
                  {submitting ? 'Submitting...' : 'Submit Notes'}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Mobile View - Always renders */}
      <div className="lg:hidden bg-white rounded-lg p-4 h-full flex flex-col shadow-lg">
        {!selectedProject ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500 flex flex-col justify-center items-center">
              <NotebookPen size={64} className="mb-4 text-gray-400" />
              <p className="text-sm">Select a project to add notes</p>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                {selectedProject.title}
              </h2>
              <p className="text-sm text-gray-600">{selectedProject.description}</p>
            </div>

            <div className="flex-1 flex flex-col">
              <label className="text-xs font-semibold text-gray-700 mb-2">
                Your Notes
              </label>
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Write your notes here..."
                className="flex-1 p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            {feedback && (
              <div
                className={`mt-3 p-2 text-sm rounded-lg ${
                  feedback.type === 'success'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {feedback.message}
              </div>
            )}

            <div className="mt-3">
              <Button
                onClick={handleSubmit}
                variant="primary"
                icon={<Send size={18} />}
                disabled={submitting}
                className="w-full justify-center"
              >
                {submitting ? 'Submitting...' : 'Submit Notes'}
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default EditorPanel;
