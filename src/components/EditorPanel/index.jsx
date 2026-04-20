import { useAppContext } from '../../context/AppContext';
import { useState } from 'react';
import { NotebookPen, Send } from "lucide-react";
import Button from '../Button';

const EditorPanel = () => {
  const { selectedProject, submitNotes } = useAppContext();
  const [noteContent, setNoteContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async () => {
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

  if (!selectedProject) {
    return (
      <div className="bg-gray-50 rounded-lg md:rounded-xl p-4 md:p-6 h-full flex items-center justify-center">
        <div className="text-center text-gray-500 flex flex-col justify-center items-center">
          <NotebookPen size={64} className="md:w-24 md:h-24 mb-4" />
          <p className="text-sm md:text-lg">Select a project to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg md:rounded-xl p-4 md:p-6 h-full flex flex-col shadow-lg">
      <div className="mb-4 md:mb-6">
        <h2 className="text-lg md:text-2xl font-bold text-gray-800 mb-2">
          {selectedProject.title}
        </h2>
        <p className="text-sm md:text-base text-gray-600">{selectedProject.description}</p>
      </div>

      <div className="flex-1 flex flex-col">
        <label className="text-xs md:text-sm font-semibold text-gray-700 mb-2">
          Your Notes
        </label>
        <textarea
          value={noteContent}
          onChange={(e) => setNoteContent(e.target.value)}
          placeholder="Write your notes here..."
          className="flex-1 p-3 md:p-4 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
        />
      </div>

      {feedback && (
        <div
          className={`mt-3 md:mt-4 p-2 md:p-3 text-sm md:text-base rounded-lg ${
            feedback.type === 'success'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div className="mt-3 md:mt-4">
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
  );
};

export default EditorPanel;
