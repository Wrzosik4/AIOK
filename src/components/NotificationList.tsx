import type { Notification } from "../services/NotificationService";

interface Props {
    notifications: Notification[];
}

export default function NotificationList({ notifications }: Props) {

    return (
        <div>
            <h2>Powiadomienia</h2>

            {notifications.length === 0 ? (
                <p>Brak powiadomień.</p>
            ) : (
                notifications.map((notification, index) => (
                    <div key={`${notification.id}-${index}`}>
                        {notification.message}
                    </div>
                ))
            )}
        </div>
    );
}