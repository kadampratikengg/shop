import React, { useState } from 'react';

const PageEditorModal = ({ page, onClose }) => {
  const [title, setTitle] = useState(page ? page.name : '');
  const [content, setContent] = useState('');

  const handleSave = () => {
    // Implement save logic here (e.g., API call to save page content)
    console.log(`Saving ${title}: ${content}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
        <h2 className="text-xl font-bold mb-4">
          {page ? `Edit ${page.name}` : 'Add New Page'}
        </h2>
        {page && page.restricted && (
          <p className="text-red-500 mb-4">
            Note: User Dashboard is the same for all users but restricted after an order is placed.
          </p>
        )}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Page Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            disabled={!!page}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            rows="6"
          />
        </div>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 p-2 rounded-md hover:bg-gray-400 transition duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-teal-500 text-white p-2 rounded-md hover:bg-teal-600 transition duration-200"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default PageEditorModal;