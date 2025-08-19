import React from 'react';

interface AdminSidebarProps {
  setCurrentView: (view: 'addAuthor' | 'listAuthors' | 'addBook' | 'listBooks') => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ setCurrentView }) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200">
      <nav className="mt-6">
        <div className="px-4 mb-2 text-sm font-semibold text-gray-500 uppercase">Authors</div>
        <ul>
          <li>
            <button
              onClick={() => setCurrentView('addAuthor')}
              className="w-full px-4 py-2 text-left hover:bg-gray-100"
            >
              Add Author
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView('listAuthors')}
              className="w-full px-4 py-2 text-left hover:bg-gray-100"
            >
              List Authors
            </button>
          </li>
        </ul>
        <div className="px-4 mb-2 text-sm font-semibold text-gray-500 uppercase">Books</div>
        <ul>
          <li>
            <button
              onClick={() => setCurrentView('addBook')}
              className="w-full px-4 py-2 text-left hover:bg-gray-100"
            >
              Add Book
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView('listBooks')}
              className="w-full px-4 py-2 text-left hover:bg-gray-100"
            >
              List Books
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default AdminSidebar;