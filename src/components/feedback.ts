export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export type ToastMessage = {
  id: string;
  message: string;
  title?: string;
  progress?: { label: string; value?: number };
  action?: { label: string; onaction: () => void };
  variant?: ToastVariant;
  dismissing?: boolean;
};

export type NotificationItem = {
  id: string;
  title: string;
  detail?: string;
  reason?: string;
  createdAt: string;
  dateLabel: string;
  read: boolean;
  tone?: ToastVariant;
  action?: { href: string; label: string };
};
