import React, { useState } from 'react';
import '../styles.css';

const FooterEditorForm = ({ onClose }) => {
  const [backgroundColor, setBackgroundColor] = useState('#1f2937');
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [facebookLink, setFacebookLink] = useState('https://facebook.com');
  const [twitterLink, setTwitterLink] = useState('https://twitter.com');
  const [instagramLink, setInstagramLink] = useState('https://instagram.com');
  const [linkedinLink, setLinkedinLink] = useState('https://linkedin.com');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setBackgroundImage(URL.createObjectURL(file));
      } else {
        alert('Please upload an image in JPEG, PNG, or WebP format.');
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., send data to backend)
    console.log({
      backgroundColor,
      backgroundImage,
      facebookLink,
      twitterLink,
      instagramLink,
      linkedinLink
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Edit Footer</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Background Color</label>
            <input
              type="color"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
              className="w-full h-10 p-1 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Background Image</label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
            <p className="text-gray-600 text-sm mt-1">
              Recommended size: 1920x400 pixels. Supported formats: JPEG, PNG, WebP.
            </p>
            {backgroundImage && (
              <img src={backgroundImage} alt="Background Preview" className="preview-image mt-2" />
            )}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Facebook Link</label>
            <input
              type="url"
              value={facebookLink}
              onChange={(e) => setFacebookLink(e.target.value)}
              placeholder="Enter Facebook URL"
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Twitter Link</label>
            <input
              type="url"
              value={twitterLink}
              onChange={(e) => setTwitterLink(e.target.value)}
              placeholder="Enter Twitter URL"
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Instagram Link</label>
            <input
              type="url"
              value={instagramLink}
              onChange={(e) => setInstagramLink(e.target.value)}
              placeholder="Enter Instagram URL"
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">LinkedIn Link</label>
            <input
              type="url"
              value={linkedinLink}
              onChange={(e) => setLinkedinLink(e.target.value)}
              placeholder="Enter LinkedIn URL"
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 text-gray-700 p-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-teal-500 text-white p-2 rounded-md hover:bg-teal-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FooterEditorForm;