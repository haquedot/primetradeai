'use client';

interface AlertProps {
  type: 'error' | 'success' | 'warning' | 'info';
  message: string;
  onDismiss?: () => void;
}

export function Alert({ type, message, onDismiss }: AlertProps) {
  const colors = {
    error: 'bg-red-50 border-red-200 text-red-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const symbols = {
    error: '✕',
    success: '✓',
    warning: '⚠',
    info: 'ⓘ',
  };

  return (
    <div className={`border rounded-lg p-3 flex items-start gap-3 ${colors[type]}`}>
      <span className="text-lg flex-shrink-0">{symbols[type]}</span>
      <div className="flex-grow">
        <p className="text-sm">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-lg flex-shrink-0 hover:opacity-70 transition-opacity"
        >
          ✕
        </button>
      )}
    </div>
  );
}
