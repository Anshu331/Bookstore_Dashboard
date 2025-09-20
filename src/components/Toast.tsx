

// import React from 'react';
// import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
// import { Toast as ToastType } from '../hooks/useToast';

// interface ToastProps {
//   toast: ToastType;
//   onRemove: (id: string) => void;
// }

// const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
//   const getToastStyles = (type: ToastType['type']) => {
//     switch (type) {
//       case 'success':
//         return {
//           container: 'bg-white border-l-4 border-emerald-500 shadow-lg',
//           icon: <CheckCircle className="h-5 w-5 text-emerald-500" />,
//           titleColor: 'text-emerald-800'
//         };
//       case 'error':
//         return {
//           container: 'bg-white border-l-4 border-red-500 shadow-lg',
//           icon: <XCircle className="h-5 w-5 text-red-500" />,
//           titleColor: 'text-red-800'
//         };
//       case 'warning':
//         return {
//           container: 'bg-white border-l-4 border-amber-500 shadow-lg',
//           icon: <AlertCircle className="h-5 w-5 text-amber-500" />,
//           titleColor: 'text-amber-800'
//         };
//       case 'info':
//       default:
//         return {
//           container: 'bg-white border-l-4 border-blue-500 shadow-lg',
//           icon: <Info className="h-5 w-5 text-blue-500" />,
//           titleColor: 'text-blue-800'
//         };
//     }
//   };

//   const styles = getToastStyles(toast.type);

//   return (
//     <div className={`${styles.container} rounded-lg p-4 mb-3 transition-all duration-300 ease-in-out transform hover:scale-105`}>
//       <div className="flex items-start">
//         <div className="flex-shrink-0">
//           {styles.icon}
//         </div>
//         <div className="ml-3 flex-1">
//           <p className={`text-sm font-medium ${styles.titleColor}`}>
//             {toast.message}
//           </p>
//         </div>
//         <div className="ml-4 flex-shrink-0 flex">
//           <button
//             className="rounded-md inline-flex text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
//             onClick={() => onRemove(toast.id)}
//           >
//             <span className="sr-only">Close</span>
//             <X className="h-4 w-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// interface ToastContainerProps {
//   toasts: ToastType[];
//   onRemove: (id: string) => void;
// }

// export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
//   if (toasts.length === 0) return null;

//   return (
//     <div className="fixed top-4 right-4 z-50 w-full max-w-sm">
//       {toasts.map((toast) => (
//         <Toast key={toast.id} toast={toast} onRemove={onRemove} />
//       ))}
//     </div>
//   );
// };

// export default Toast;



import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { Toast as ToastType } from '../hooks/useToast';

interface ToastProps {
  toast: ToastType;
  onRemove: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
  const getToastStyles = (type: ToastType['type']) => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-white border-l-4 border-emerald-500 shadow-lg',
          icon: <CheckCircle className="h-5 w-5 text-emerald-500" />,
          titleColor: 'text-emerald-800'
        };
      case 'error':
        return {
          container: 'bg-white border-l-4 border-red-500 shadow-lg',
          icon: <XCircle className="h-5 w-5 text-red-500" />,
          titleColor: 'text-red-800'
        };
      case 'warning':
        return {
          container: 'bg-white border-l-4 border-amber-500 shadow-lg',
          icon: <AlertCircle className="h-5 w-5 text-amber-500" />,
          titleColor: 'text-amber-800'
        };
      case 'info':
      default:
        return {
          container: 'bg-white border-l-4 border-blue-500 shadow-lg',
          icon: <Info className="h-5 w-5 text-blue-500" />,
          titleColor: 'text-blue-800'
        };
    }
  };

  const styles = getToastStyles(toast.type);

  return (
    <div
      className={`${styles.container} rounded-lg p-4 mb-3 transition-all duration-300 ease-in-out transform hover:scale-105 w-full sm:w-auto`}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">{styles.icon}</div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${styles.titleColor} truncate`}>
            {toast.message}
          </p>
        </div>
        <div className="flex-shrink-0">
          <button
            className="rounded-md inline-flex text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
            onClick={() => onRemove(toast.id)}
          >
            <span className="sr-only">Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastType[];
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 w-full max-w-sm sm:max-w-sm px-4 sm:px-0">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default Toast;
