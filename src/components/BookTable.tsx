
import React, { useState, useMemo } from 'react'; 
import { Edit2, Trash2, Plus, Book, Grid, List } from 'lucide-react';
import { Book as BookType, BookFilters } from '../types/book';
import SearchBar from './SearchBar';
import FilterDropdown from './FilterDropdown';
import Pagination from './Pagination';

interface BookTableProps {
  books: BookType[];
  onEdit: (book: BookType) => void;
  onDelete: (book: BookType) => void;
  onAdd: () => void;
  isLoading?: boolean;
}

const BookTable: React.FC<BookTableProps> = ({
  books,
  onEdit,
  onDelete,
  onAdd,
  isLoading = false,
}) => {
  const [filters, setFilters] = useState<BookFilters>({
    search: '',
    genre: '',
    status: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const booksPerPage = 10;

  const uniqueGenres = useMemo(() => [...new Set(books.map(b => b.genre))].sort(), [books]);
  const uniqueStatuses = useMemo(() => [...new Set(books.map(b => b.status))].sort(), [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        book.author.toLowerCase().includes(filters.search.toLowerCase());
      const matchesGenre = !filters.genre || book.genre === filters.genre;
      const matchesStatus = !filters.status || book.status === filters.status;
      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [books, filters]);

  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * booksPerPage;
    return filteredBooks.slice(startIndex, startIndex + booksPerPage);
  }, [filteredBooks, currentPage, booksPerPage]);

  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const handleFilterChange = (key: keyof BookFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const genreOptions = [{ value: '', label: 'All Genres' }, ...uniqueGenres.map(g => ({ value: g, label: g }))];
  const statusOptions = [{ value: '', label: 'All Status' }, ...uniqueStatuses.map(s => ({ value: s, label: s }))];

  const BookCard: React.FC<{ book: BookType }> = ({ book }) => (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200 p-4 sm:p-6 flex flex-col justify-between">
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-900 truncate">{book.title}</h3>
        <p className="text-sm text-gray-600 mt-1">by {book.author}</p>
        <div className="flex items-center mt-3 space-x-2 flex-wrap">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{book.genre}</span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${book.status === 'Available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
            {book.status}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-2">Published: {book.publishedYear}</p>
        {book.description && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{book.description}</p>}
      </div>
      <div className="flex items-center justify-end mt-4 space-x-2">
        <button onClick={() => onEdit(book)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200" title="Edit book">
          <Edit2 className="h-4 w-4" />
        </button>
        <button onClick={() => onDelete(book)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all duration-200" title="Delete book">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center flex-wrap">
            <Book className="h-8 w-8 mr-2 text-blue-600" />
            Book Management Dashboard
          </h1>
          <p className="text-gray-600 mt-1">Manage your book collection with ease</p>
        </div>
        <button onClick={onAdd} className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-sm hover:shadow-md">
          <Plus className="h-4 w-4 mr-2" /> Add New Book
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1 max-w-full sm:max-w-md">
            <SearchBar value={filters.search} onChange={(val) => handleFilterChange('search', val)} />
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
            <FilterDropdown label="Genre" value={filters.genre} onChange={(val) => handleFilterChange('genre', val)} options={genreOptions} />
            <FilterDropdown label="Status" value={filters.status} onChange={(val) => handleFilterChange('status', val)} options={statusOptions} />
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button onClick={() => setViewMode('table')} className={`p-2 ${viewMode === 'table' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'} hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 rounded-l-lg`} title="Table view">
                <List className="h-5 w-5" />
              </button>
              <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'} hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 rounded-r-lg`} title="Grid view">
                <Grid className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="text-sm text-gray-600">
        Showing {filteredBooks.length} of {books.length} books
      </div>

      {/* Content */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
          <Book className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
          <p className="text-gray-500">{books.length === 0 ? "Get started by adding your first book." : "Try adjusting your search or filters."}</p>
        </div>
      ) : (
        <>
          {viewMode === 'table' ? (
            <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Book Details</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Author</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Genre</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Year</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paginatedBooks.map((book) => (
                    <tr key={book.id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-4 py-3">
                        <div className="text-gray-900 font-medium">{book.title}</div>
                        {book.isbn && <div className="text-gray-500 text-xs sm:text-sm">ISBN: {book.isbn}</div>}
                      </td>
                      <td className="px-4 py-3 text-gray-900">{book.author}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{book.genre}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-900">{book.publishedYear}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${book.status === 'Available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{book.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          <button onClick={() => onEdit(book)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200" title="Edit book">
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button onClick={() => onDelete(book)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all duration-200" title="Delete book">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filteredBooks.length} itemsPerPage={booksPerPage} />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {paginatedBooks.map((book) => <BookCard key={book.id} book={book} />)}
              </div>
              <div className="bg-white rounded-lg shadow-sm border overflow-hidden mt-4">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={filteredBooks.length} itemsPerPage={booksPerPage} />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default BookTable;
