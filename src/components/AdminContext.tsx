import { createContext, useContext, useState } from 'react';

interface Author {
  id: string;
  image: string; // Base64 string for image
  name: string;
  description: string;
  status: 'active' | 'inactive';
}

interface Book {
  id: string;
  image: string; // Base64 string for image
  title: string;
  authorId: string;
  description: string;
  price: number;
  status: 'active' | 'inactive';
}

interface AdminContextType {
  authors: Author[];
  addAuthor: (author: Omit<Author, 'id' | 'status'>) => void;
  editAuthor: (id: string, updated: Partial<Omit<Author, 'id'>>) => void;
  deleteAuthor: (id: string) => void;
  books: Book[];
  addBook: (book: Omit<Book, 'id' | 'status'>) => void;
  editBook: (id: string, updated: Partial<Omit<Book, 'id'>>) => void;
  deleteBook: (id: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [books, setBooks] = useState<Book[]>([]);

  const addAuthor = (newAuthor: Omit<Author, 'id' | 'status'>) => {
    const id = crypto.randomUUID();
    setAuthors([...authors, { ...newAuthor, id, status: 'active' }]);
  };

  const editAuthor = (id: string, updated: Partial<Omit<Author, 'id'>>) => {
    setAuthors(authors.map(a => (a.id === id ? { ...a, ...updated } : a)));
  };

  const deleteAuthor = (id: string) => {
    setAuthors(authors.filter(a => a.id !== id));
  };

  const addBook = (newBook: Omit<Book, 'id' | 'status'>) => {
    const id = crypto.randomUUID();
    setBooks([...books, { ...newBook, id, status: 'active' }]);
  };

  const editBook = (id: string, updated: Partial<Omit<Book, 'id'>>) => {
    setBooks(books.map(b => (b.id === id ? { ...b, ...updated } : b)));
  };

  const deleteBook = (id: string) => {
    setBooks(books.filter(b => b.id !== id));
  };

  return (
    <AdminContext.Provider value={{ authors, addAuthor, editAuthor, deleteAuthor, books, addBook, editBook, deleteBook }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};