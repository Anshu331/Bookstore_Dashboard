
import React, { useState } from 'react'; 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import BookTable from '../components/BookTable';
import BookModal from '../components/BookModal';
import DeleteConfirmation from '../components/DeleteConfirmation';
import { ToastContainer } from '../components/Toast';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useBooks, useCreateBook, useUpdateBook, useDeleteBook } from '../hooks/useBooks';
import { useToast } from '../hooks/useToast';
import { Book, BookFormData } from '../types/book';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
    mutations: {
      retry: 1,
    },
  },
});

const DashboardContent: React.FC = () => {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const { data: books = [], isLoading, error, refetch } = useBooks();
  const createBookMutation = useCreateBook();
  const updateBookMutation = useUpdateBook();
  const deleteBookMutation = useDeleteBook();
  const { toasts, addToast, removeToast } = useToast();

  const handleAddBook = () => {
    setSelectedBook(null);
    setIsBookModalOpen(true);
  };

  const handleEditBook = (book: Book) => {
    setSelectedBook(book);
    setIsBookModalOpen(true);
  };

  const handleDeleteBook = (book: Book) => {
    setSelectedBook(book);
    setIsDeleteModalOpen(true);
  };

  const handleSubmitBook = async (data: BookFormData) => {
    try {
      if (selectedBook) {
        const bookId = selectedBook.id || selectedBook._id || '';
        if (!bookId) throw new Error('Book ID is missing');
        
        await updateBookMutation.mutateAsync({ id: bookId, data });
        addToast({ type: 'success', message: `Book "${data.title}" updated successfully!` });
      } else {
        await createBookMutation.mutateAsync(data);
        addToast({ type: 'success', message: `Book "${data.title}" added successfully!` });
      }
      setIsBookModalOpen(false);
      setSelectedBook(null);
    } catch (error: any) {
      addToast({ type: 'error', message: `Failed to ${selectedBook ? 'update' : 'add'} book. ${error?.message || ''}` });
      console.error(error);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedBook) return;
    try {
      const bookId = selectedBook.id || selectedBook._id || '';
      if (!bookId) throw new Error('Book ID is missing');
      await deleteBookMutation.mutateAsync(bookId);
      addToast({ type: 'success', message: `Book "${selectedBook.title}" deleted successfully!` });
      setIsDeleteModalOpen(false);
      setSelectedBook(null);
    } catch (error: any) {
      addToast({ type: 'error', message: `Failed to delete book. ${error?.message || ''}` });
      console.error(error);
    }
  };

  const handleCloseModals = () => {
    setIsBookModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedBook(null);
  };

  const handleRetry = () => refetch();

  if (error && books.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 max-w-md w-full">
          <div className="text-center">
            <div className="text-red-500 mb-4">
              <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load books</h3>
            <p className="text-gray-600 mb-4">Error loading books. Please check your connection and try again.</p>
            <div className="space-y-2">
              <button onClick={handleRetry} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">Try Again</button>
              <button onClick={() => window.location.reload()} className="w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors duration-200">Refresh Page</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && books.length > 0 && (
          <div className="mb-4 bg-amber-50 border border-amber-200 rounded-md p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-amber-800">Connection Issue</h3>
                <p className="mt-1 text-sm text-amber-700">Having trouble connecting to the server. Working with cached data.</p>
              </div>
            </div>
          </div>
        )}

        {isLoading && books.length === 0 ? (
          <LoadingSkeleton rows={10} type="table" />
        ) : (
          <BookTable
            books={books}
            onAdd={handleAddBook}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
            isLoading={isLoading}
          />
        )}

        <BookModal
          isOpen={isBookModalOpen}
          onClose={handleCloseModals}
          onSubmit={handleSubmitBook}
          book={selectedBook}
          isSubmitting={createBookMutation.isPending || updateBookMutation.isPending}
        />

        <DeleteConfirmation
          isOpen={isDeleteModalOpen}
          book={selectedBook!}
          onConfirm={handleConfirmDelete}
          onCancel={handleCloseModals}
          isLoading={deleteBookMutation.isPending}
        />

        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <DashboardContent />
  </QueryClientProvider>
);

export default Dashboard;
