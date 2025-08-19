import React, { useState } from 'react';
import { useAdmin } from './AdminContext';

const ListAuthors: React.FC = () => {
  const { authors, editAuthor, deleteAuthor } = useAdmin();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewId, setViewId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    image: '',
    name: '',
    description: '',
    status: 'active' as 'active' | 'inactive',
  });

  const startEdit = (author: typeof authors[0]) => {
    setEditingId(author.id);
    setEditForm({
      image: author.image,
      name: author.name,
      description: author.description,
      status: author.status,
    });
  };

  const saveEdit = () => {
    if (editingId) {
      editAuthor(editingId, editForm);
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this author?')) {
      deleteAuthor(id);
    }
  };

  const openView = (id: string) => {
    setViewId(id);
  };

  const closeView = () => {
    setViewId(null);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">List Authors</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Image</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {authors.map((author) => (
              <tr key={author.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">
                  <img src={author.image} alt={author.name} className="w-10 h-10 rounded-full object-cover" />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{author.name}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={author.status === 'active' ? 'text-green-600' : 'text-red-600'}>{author.status}</span>
                </td>
                <td className="px-6 py-4 flex space-x-2">
                  <button
                    onClick={() => openView(author.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm"
                  >
                    View
                  </button>
                  <button
                    onClick={() => startEdit(author)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(author.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {viewId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            {authors.find((a) => a.id === viewId) && (() => {
              const viewedAuthor = authors.find((a) => a.id === viewId)!;
              return (
                <>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Author Details</h3>
                  <img src={viewedAuthor.image} alt={viewedAuthor.name} className="w-32 h-32 rounded-full object-cover mb-4 mx-auto" />
                  <p className="mb-2"><strong>Name:</strong> {viewedAuthor.name}</p>
                  <p className="mb-2"><strong>Description:</strong> {viewedAuthor.description}</p>
                  <p className="mb-4"><strong>Status:</strong> <span className={viewedAuthor.status === 'active' ? 'text-green-600' : 'text-red-600'}>{viewedAuthor.status}</span></p>
                  <button
                    onClick={closeView}
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                  >
                    Close
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Edit Author</h3>
            <div className="mb-4">
              <label htmlFor="edit-image" className="block text-sm font-medium text-gray-700">Author Image</label>
              <input
                id="edit-image"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setEditForm({ ...editForm, image: reader.result as string });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {editForm.image && (
                <img
                  src={editForm.image}
                  alt="Preview"
                  className="mt-2 w-24 h-24 rounded-full object-cover"
                />
              )}
            </div>
            <div className="mb-4">
              <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700">Name</label>
              <input
                id="edit-name"
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="edit-description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                id="edit-description"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="edit-status" className="block text-sm font-medium text-gray-700">Status</label>
              <select
                id="edit-status"
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value as 'active' | 'inactive' })}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={saveEdit}
                className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={cancelEdit}
                className="flex-1 bg-gray-500 text-white py-2 rounded-md hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListAuthors;