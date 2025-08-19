import React, { useState } from 'react';
import { AdminProvider } from '../components/AdminContext';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import AddAuthor from '../components/AddAuthor';
import ListAuthors from '../components/ListAuthors';
import AddBook from '../components/AddBook';
import ListBooks from '../components/ListBooks';

type View = 'addAuthor' | 'listAuthors' | 'addBook' | 'listBooks';

const AdminPanel: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('listAuthors');

  return (
    <AdminProvider>
      <div className="flex h-screen bg-gray-100">
        <AdminSidebar setCurrentView={setCurrentView} />
        <div className="flex-1 flex flex-col">
          <AdminHeader />
          <main className="flex-1 p-6 overflow-y-auto">
            {currentView === 'addAuthor' && <AddAuthor />}
            {currentView === 'listAuthors' && <ListAuthors />}
            {currentView === 'addBook' && <AddBook />}
            {currentView === 'listBooks' && <ListBooks />}
            {currentView === null && <ListAuthors />}
          </main>
        </div>
      </div>
    </AdminProvider>
  );
};

export default AdminPanel;