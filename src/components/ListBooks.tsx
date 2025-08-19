import React, { useState } from 'react';
import { useAdmin } from './AdminContext';

const ListBooks: React.FC = () => {
  const { books, authors, editBook, deleteBook } = useAdmin();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewId, setViewId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    image: '',
    title: '',
    authorId: '',
    description: '',
    price: 0,
    status: 'active' as 'active' | 'inactive',
  });

  const startEdit = (book: typeof books[0]) => {
    setEditingId(book.id);
    setEditForm({
      image: book.image,
      title: book.title,
      authorId: book.authorId,
      description: book.description,
      price: book.price,
      status: book.status,
    });
  };

  const saveEdit = () => {
    if (editingId) {
      editBook(editingId, editForm);
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(id);
    }
  };

  const openView = (id: string) => {
    setViewId(id);
  };

  const closeView = () => {
    setViewId(null);
  };

  const getAuthorName = (authorId: string) => {
    const author = authors.find((a) => a.id === authorId);
    return author ? author.name : 'Unknown';
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">List Books</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Image</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Author</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">
                  <img src={book.image} alt={book.title} className="w-10 h-10 rounded-full object-cover" />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{book.title}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{getAuthorName(book.authorId)}</td>
                <td className="px-6 py-4 text-sm text-gray-900">${book.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={book.status === 'active' ? 'text-green-600' : 'text-red-600'}>{book.status}</span>
                </td>
                <td className="px-6 py-4 flex space-x-2">
                  <button
                    onClick={() => openView(book.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm"
                  >
                    View
                  </button>
                  <button
                    onClick={() => startEdit(book)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book.id)}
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
            {books.find((b) => b.id === viewId) && (() => {
              const viewedBook = books.find((b) => b.id === viewId)!;
              return (
                <>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Book Details</h3>
                  <img src={viewedBook.image} alt={viewedBook.title} className="w-32 h-32 rounded object-cover mb-4 mx-auto" />
                  <p className="mb-2"><strong>Title:</strong> {viewedBook.title}</p>
                  <p className="mb-2"><strong>Author:</strong> {getAuthorName(viewedBook.authorId)}</p>
                  <p className="mb-2"><strong>Description:</strong> {viewedBook.description}</p>
                  <p className="mb-2"><strong>Price:</strong> ${viewedBook.price.toFixed(2)}</p>
                  <p className="mb-4"><strong>Status:</strong> <span className={viewedBook.status === 'active' ? 'text-green-600' : 'text-red-600'}>{viewedBook.status}</span></p>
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
            <h3 className="text-xl font-bold mb-4 text-gray-800">Edit Book</h3>
            <div className="mb-4">
              <label htmlFor="edit-image" className="block text-sm font-medium text-gray-700">Book Image</label>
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
                  className="mt-2 w-24 h-24 rounded object-cover"
                />
              )}
            </div>
            <div className="mb-4">
              <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                id="edit-title"
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="edit-author" className="block text-sm font-medium text-gray-700">Author</label>
              <select
                id="edit-author"
                value={editForm.authorId}
                onChange={(e) => setEditForm({ ...editForm, authorId: e.target.value })}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Author</option>
                {authors.map((author) => (
                  <option key={author.id} value={author.id}>
                    {author.name}
                  </option>
                ))}
              </select>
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
              <label htmlFor="edit-price" className="block text-sm font-medium text-gray-700">Price</label>
              <input
                id="edit-price"
                type="number"
                value={editForm.price}
                onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) })}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                step="0.01"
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

export default ListBooks;