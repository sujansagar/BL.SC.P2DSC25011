import { Log } from "./logger";

const API_URL =
  "http://localhost:5000/notifications";
const priorityWeights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export const fetchNotifications =
  async (token) => {

  try {

    Log(
      "frontend",
      "info",
      "api",
      "Fetching notifications from backend"
    );

    const response = await fetch(
      API_URL,
      {
        method: "GET",

        headers: {
          "Content-Type":
            "application/json",

          "Authorization":
            `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {

      throw new Error(
        "Failed to fetch notifications"
      );

    }

    const data =
      await response.json();

    Log(
      "frontend",
      "info",
      "api",
      "Notifications fetched successfully"
    );

    return data.notifications;

  } catch (error) {

    Log(
      "frontend",
      "error",
      "api",
      `Notification fetch failed:
      ${error.message}`
    );

    console.error(error);

    return [];

  }

};

export const getTopNotifications =
  (notifications) => {

  const sortedNotifications =
    [...notifications].sort(
      (a, b) => {

      const priorityA =
        priorityWeights[a.Type] || 0;

      const priorityB =
        priorityWeights[b.Type] || 0;
      if (priorityA !== priorityB) {

        return (
          priorityB - priorityA
        );

      }
      return (
        new Date(b.Timestamp) -
        new Date(a.Timestamp)
      );

    });

  return sortedNotifications
    .slice(0, 10);
};

export const filterNotifications =
  (
    notifications,
    notificationType
  ) => {

  if (
    notificationType === "All"
  ) {

    return notifications;

  }

  return notifications.filter(
    (notification) =>
      notification.Type ===
      notificationType
  );

};

export const paginateNotifications =
  (
    notifications,
    page,
    limit
  ) => {

  const startIndex =
    (page - 1) * limit;

  const endIndex =
    startIndex + limit;

  return notifications.slice(
    startIndex,
    endIndex
  );

};