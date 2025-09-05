import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, ExternalLink, Bell } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  image_url?: string;
  link_url?: string;
  priority: number;
  created_at: string;
}

const NotificationBanner = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [dismissedNotifications, setDismissedNotifications] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
    
    // Load dismissed notifications from localStorage
    const dismissed = JSON.parse(localStorage.getItem('dismissedNotifications') || '[]');
    setDismissedNotifications(dismissed);
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('is_active', true)
        .order('priority', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const dismissNotification = (id: string) => {
    const newDismissed = [...dismissedNotifications, id];
    setDismissedNotifications(newDismissed);
    localStorage.setItem('dismissedNotifications', JSON.stringify(newDismissed));
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 3: return 'destructive';
      case 2: return 'default';
      default: return 'secondary';
    }
  };

  const getPriorityText = (priority: number) => {
    switch (priority) {
      case 3: return 'عاجل';
      case 2: return 'مهم';
      default: return 'عادي';
    }
  };

  const visibleNotifications = notifications.filter(
    notification => !dismissedNotifications.includes(notification.id)
  );

  if (loading || visibleNotifications.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 mb-6">
      {visibleNotifications.map((notification) => (
        <Card 
          key={notification.id}
          className={`border-l-4 ${
            notification.priority === 3 
              ? 'border-l-destructive' 
              : notification.priority === 2 
              ? 'border-l-primary' 
              : 'border-l-secondary'
          } shadow-medium animate-in slide-in-from-top-2`}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                {notification.image_url && (
                  <img
                    src={notification.image_url}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Bell className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-sm md:text-base">{notification.title}</h3>
                    <Badge 
                      variant={getPriorityColor(notification.priority)}
                      className="text-xs"
                    >
                      {getPriorityText(notification.priority)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {notification.message}
                  </p>
                  {notification.link_url && (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="text-xs"
                    >
                      <a 
                        href={notification.link_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        اقرأ المزيد
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dismissNotification(notification.id)}
                className="flex-shrink-0 p-1 h-auto"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default NotificationBanner;