import { Inbox, SearchX, AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

const ICONS = {
  empty: Inbox,
  notFound: SearchX,
  error: AlertCircle,
};

export function EmptyState({
  type = 'empty',
  title,
  description,
  actionLabel,
  onAction,
  Icon: CustomIcon,
}) {
  const Icon = CustomIcon || ICONS[type] || Inbox;

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-6">
      <div className="w-16 h-16 rounded-full bg-[#1e1e22] flex items-center justify-center mb-4 text-[#a1a1aa]">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-[#ffffff] mb-1">{title}</h3>
      {description && (
        <p className="text-[#a1a1aa] text-sm max-w-md mb-6">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-8 h-8 border-2 border-[#26262b] border-t-[#6366f1] rounded-full animate-spin mb-3" />
      <p className="text-sm text-[#a1a1aa]">{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-6">
      <div className="w-16 h-16 rounded-full bg-[#7f1d1d]/10 flex items-center justify-center mb-4 text-[#ef4444]">
        <AlertCircle size={24} />
      </div>
      <h3 className="text-lg font-semibold text-[#ffffff] mb-1">Error</h3>
      <p className="text-[#a1a1aa] text-sm max-w-md mb-6">{message}</p>
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          <RefreshCw size={16} className="mr-2" />
          Try again
        </Button>
      )}
    </div>
  );
}
