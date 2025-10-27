
import {useAppSelector} from '../redux/type.ts';
import {
  notificationSlice,
  useGetNotificationsQuery,
  useGetNotificationStatsQuery, useMarkAsViewApplicationMutation, useMarkAsViewEventMutation,
  useMarkAsViewMutation
} from "@/services/slices/notificationSlice.ts";

export const useNotifications = () => {
  const {user} = useAppSelector(state => state.user);
  // const {data: notificationsStats} = useGetNotificationStatsQuery({
  //   id: user?.id
  // }, {skip: !user?.id});
  // const {data: applicationNotifications} = useGetNotificationsQuery({
  //   id: user?.id,
  //   data_type: 'application',
  //   notification_type: 'main',
  //   viewed: false
  // }, {skip: !user?.id});
  // const {data: eventNotifications} = useGetNotificationsQuery({
  //   id: user?.id,
  //   data_type: 'event',
  //   notification_type: 'main',
  //   viewed: false
  // }, {skip: !user?.id});
  const [markAsView, {}] = useMarkAsViewMutation();
  const [eventMarkAsView, {}] = useMarkAsViewEventMutation();
  const [applicationMarkAsView, {}] = useMarkAsViewApplicationMutation();

  // Добавить новое уведомление
  const refetchNotification = async () => {
    notificationSlice.util?.invalidateTags(['Notification']);
  };

  // Отметить как прочитанное
  const markAsRead = async (id: string) => {
    markAsView({notificationId: id});
  };

  // Отметить как прочитанное
  const applicationMarkAsRead = async (id: string) => {
    applicationMarkAsView({applicationId: id});
  };

  // Отметить как прочитанное
  const eventMarkAsRead = async (id: string) => {
    eventMarkAsView({eventId: id});
  };

  return {refetchNotification, markAsRead,
    applicationMarkAsRead, eventMarkAsRead};
};
