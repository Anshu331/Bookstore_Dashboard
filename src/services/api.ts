

import axios from 'axios';
import { Book, BookFormData } from '../types/book';

// mock API endpoint
const API_BASE_URL = 'https://6571b98c9d7276a755ea7c4f.mockapi.io/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Local storage for managing books when API fails
let localBooks: Book[] = [];

// Add request/response interceptors for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const bookApi = {
  // Get all books
  getBooks: async (): Promise<Book[]> => {
    try {
      const response = await api.get('/books');
      localBooks = response.data;
      return response.data;
    } catch (error) {
      // If API fails, return local books or sample data
      if (localBooks.length === 0) {
        localBooks = getSampleBooks();
      }
      return localBooks;
    }
  },

  // Get single book
  getBook: async (id: string): Promise<Book> => {
    try {
      const response = await api.get(`/books/${id}`);
      return response.data;
    } catch (error) {
      // Fallback to local books
      const book = localBooks.find(b => b.id === id || b._id === id);
      if (book) {
        return book;
      }
      throw new Error('Book not found');
    }
  },

  // Create book
  createBook: async (book: BookFormData): Promise<Book> => {
    try {
      const response = await api.post('/books', book);
      const newBook = response.data;
      // Update local books
      localBooks.push(newBook);
      return newBook;
    } catch (error) {
      // Simulate successful creation for demo
      const newBook: Book = {
        id: Math.random().toString(36).substr(2, 9),
        ...book,
      };
      // Update local books
      localBooks.push(newBook);
      return newBook;
    }
  },

  // Update book
  updateBook: async (id: string, book: BookFormData): Promise<Book> => {
    try {
      const response = await api.put(`/books/${id}`, book);
      const updatedBook = response.data;
      // Update local books
      const index = localBooks.findIndex(b => b.id === id || b._id === id);
      if (index !== -1) {
        localBooks[index] = updatedBook;
      }
      return updatedBook;
    } catch (error) {
      // Simulate successful update for demo
      const updatedBook: Book = { id, ...book };
      // Update local books
      const index = localBooks.findIndex(b => b.id === id || b._id === id);
      if (index !== -1) {
        localBooks[index] = updatedBook;
      }
      return updatedBook;
    }
  },

  // Delete book
  deleteBook: async (id: string): Promise<void> => {
    try {
      await api.delete(`/books/${id}`);
      // Update local books
      localBooks = localBooks.filter(b => b.id !== id && b._id !== id);
    } catch (error) {
      // Simulate successful deletion for demo
      localBooks = localBooks.filter(b => b.id !== id && b._id !== id);
      console.log(`Book ${id} deleted`);
    }
  },
};

// Sample data for demo purposes
const getSampleBooks = (): Book[] => [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    publishedYear: 1925,
    status: 'Available',
    isbn: '978-0-7432-7356-5',
    description: 'A classic American novel set in the Jazz Age'
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    publishedYear: 1960,
    status: 'Issued',
    isbn: '978-0-06-112008-4',
    description: 'A gripping tale of racial injustice and childhood innocence'
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian Fiction',
    publishedYear: 1949,
    status: 'Available',
    isbn: '978-0-452-28423-4',
    description: 'A dystopian social science fiction novel'
  },
  {
    id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    publishedYear: 1813,
    status: 'Available',
    isbn: '978-0-14-143951-8',
    description: 'A romantic novel of manners'
  },
  {
    id: '5',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    genre: 'Fiction',
    publishedYear: 1951,
    status: 'Issued',
    isbn: '978-0-316-76948-0',
    description: 'A coming-of-age story in New York City'
  },
  {
    id: '6',
    title: 'Lord of the Flies',
    author: 'William Golding',
    genre: 'Fiction',
    publishedYear: 1954,
    status: 'Available',
    isbn: '978-0-571-05686-2',
    description: 'A novel about British boys stranded on a deserted island'
  },
  {
    id: '7',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    publishedYear: 1954,
    status: 'Available',
    isbn: '978-0-544-00341-5',
    description: 'An epic high fantasy novel'
  },
  {
    id: '8',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    genre: 'Fantasy',
    publishedYear: 1997,
    status: 'Issued',
    isbn: '978-0-439-70818-8',
    description: 'The first book in the Harry Potter series'
  },
  {
    id: '9',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    publishedYear: 1937,
    status: 'Available',
    isbn: '978-0-547-92822-7',
    description: 'A fantasy novel about Bilbo Baggins\' adventure'
  },
  {
    id: '10',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Science Fiction',
    publishedYear: 1965,
    status: 'Available',
    isbn: '978-0-441-17271-9',
    description: 'A science fiction epic set in the distant future'
  },
  {
    id: '11',
    title: 'The Handmaid\'s Tale',
    author: 'Margaret Atwood',
    genre: 'Dystopian Fiction',
    publishedYear: 1985,
    status: 'Issued',
    isbn: '978-0-385-49081-8',
    description: 'A dystopian novel set in a totalitarian society'
  },
  {
    id: '12',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    genre: 'Science Fiction',
    publishedYear: 1932,
    status: 'Available',
    isbn: '978-0-06-085052-4',
    description: 'A dystopian social science fiction novel'
  }
];