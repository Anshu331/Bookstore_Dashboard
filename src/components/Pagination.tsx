// import React from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// interface PaginationProps {
//   currentPage: number;
//   totalPages: number;
//   onPageChange: (page: number) => void;
//   totalItems: number;
//   itemsPerPage: number;
// }

// const Pagination: React.FC<PaginationProps> = ({
//   currentPage,
//   totalPages,
//   onPageChange,
//   totalItems,
//   itemsPerPage,
// }) => {
//   const startItem = (currentPage - 1) * itemsPerPage + 1;
//   const endItem = Math.min(currentPage * itemsPerPage, totalItems);

//   const getPageNumbers = () => {
//     const pages: number[] = [];
//     const maxVisiblePages = 5;
    
//     if (totalPages <= maxVisiblePages) {
//       for (let i = 1; i <= totalPages; i++) {
//         pages.push(i);
//       }
//     } else {
//       if (currentPage <= 3) {
//         pages.push(1, 2, 3, 4, 5);
//       } else if (currentPage >= totalPages - 2) {
//         for (let i = totalPages - 4; i <= totalPages; i++) {
//           pages.push(i);
//         }
//       } else {
//         for (let i = currentPage - 2; i <= currentPage + 2; i++) {
//           pages.push(i);
//         }
//       }
//     }
    
//     return pages;
//   };

//   if (totalPages <= 1) return null;

//   return (
//     <div className="bg-white px-6 py-4 border-t border-gray-200">
//       <div className="flex items-center justify-between">
//         <div className="flex items-center text-sm text-gray-500">
//           <span>
//             Showing {startItem} to {endItem} of {totalItems} results
//           </span>
//         </div>
        
//         <div className="flex items-center space-x-2">
//           {/* Previous button */}
//           <button
//             onClick={() => onPageChange(currentPage - 1)}
//             disabled={currentPage === 1}
//             className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
//               currentPage === 1
//                 ? 'text-gray-300 cursor-not-allowed'
//                 : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
//             }`}
//           >
//             <ChevronLeft className="h-4 w-4 mr-1" />
//             Previous
//           </button>

//           {/* Page numbers */}
//           <div className="flex items-center space-x-1">
//             {getPageNumbers().map((page) => (
//               <button
//                 key={page}
//                 onClick={() => onPageChange(page)}
//                 className={`inline-flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
//                   currentPage === page
//                     ? 'bg-blue-600 text-white shadow-lg'
//                     : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
//                 }`}
//               >
//                 {page}
//               </button>
//             ))}
//           </div>

//           {/* Next button */}
//           <button
//             onClick={() => onPageChange(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
//               currentPage === totalPages
//                 ? 'text-gray-300 cursor-not-allowed'
//                 : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
//             }`}
//           >
//             Next
//             <ChevronRight className="h-4 w-4 ml-1" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Pagination;




import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5);
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
      }
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="bg-white px-4 sm:px-6 py-4 border-t border-gray-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
        <div className="text-sm text-gray-500">
          Showing {startItem} to {endItem} of {totalItems} results
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto">
          {/* Previous button */}
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 flex-shrink-0 ${
              currentPage === 1
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </button>

          {/* Page numbers */}
          <div className="flex items-center space-x-1 flex-shrink-0">
            {getPageNumbers().map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`inline-flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 flex-shrink-0 ${
                  currentPage === page
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 flex-shrink-0 ${
              currentPage === totalPages
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
