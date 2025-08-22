'use client';

interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'new_ico' | 'deadline' | 'milestone' | 'update';
  timestamp: string;
  read: boolean;
}

interface AlertNotificationProps {
  alert: Alert;
  onMarkRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function AlertNotification({ alert, onMarkRead, onDismiss }: AlertNotificationProps) {
  const getAlertIcon = () => {
    switch (alert.type) {
      case 'new_ico':
        return '🚀';
      case 'deadline':
        return '⏰';
      case 'milestone':
        return '🎯';
      case 'update':
        return 'ℹ️';
      default:
        return '📢';
    }
  };
  
  const getAlertColor = () => {
    switch (alert.type) {
      case 'new_ico':
        return 'border-accent/30 bg-accent/5';
      case 'deadline':
        return 'border-red-400/30 bg-red-400/5';
      case 'milestone':
        return 'border-primary/30 bg-primary/5';
      case 'update':
        return 'border-blue-400/30 bg-blue-400/5';
      default:
        return 'border-white/20 bg-white/5';
    }
  };
  
  return (
    <div className={`border rounded-lg p-4 ${getAlertColor()} ${alert.read ? 'opacity-60' : 'animate-fade-in'}`}>
      <div className="flex justify-between items-start">
        <div className="flex items-start space-x-3">
          <span className="text-lg">{getAlertIcon()}</span>
          <div className="flex-1">
            <h4 className="font-medium text-text-primary text-sm">{alert.title}</h4>
            <p className="text-text-secondary text-xs mt-1">{alert.message}</p>
            <span className="text-text-secondary text-xs">
              {new Date(alert.timestamp).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {!alert.read && (
            <button
              onClick={() => onMarkRead(alert.id)}
              className="text-accent hover:text-accent/80 text-xs"
            >
              Mark Read
            </button>
          )}
          <button
            onClick={() => onDismiss(alert.id)}
            className="text-text-secondary hover:text-text-primary text-xs"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
