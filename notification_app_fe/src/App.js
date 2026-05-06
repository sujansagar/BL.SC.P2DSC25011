import { useEffect, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Pagination,
  Select,
  MenuItem,
  Card,
  CardContent,
  Chip,
  Grid
} from "@mui/material";

import {
  fetchNotifications,
  getTopNotifications
} from "./utils/notificationService";

function App() {

  const [allNotifications,
    setAllNotifications] = useState([]);

  const [priorityNotifications,
    setPriorityNotifications] = useState([]);

  const [pageType,
    setPageType] = useState("all");

  const [page,
    setPage] = useState(1);

  const [filter,
    setFilter] = useState("All");

  const limit = 5;
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJibC5zYy5wMmNzZTI1MDAxQGJsLnN0dWRlbnRzLmFtcml0YS5lZHUiLCJleHAiOjE3NzgwNjA0OTgsImlhdCI6MTc3ODA1OTU5OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImU5ZWRhMzEwLWFlYmMtNDViYy1hZDc4LTYzZjZmMGJmM2Q2YiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFsdm4gbWFuaWthbnRoYSBzdWRhcnNoYW4iLCJzdWIiOiI0MDhkZGIxMC0zMDE0LTRhNGYtODI5Ny1iNzJkMzQ3MmVjYTYifSwiZW1haWwiOiJibC5zYy5wMmNzZTI1MDAxQGJsLnN0dWRlbnRzLmFtcml0YS5lZHUiLCJuYW1lIjoiYWx2biBtYW5pa2FudGhhIHN1ZGFyc2hhbiIsInJvbGxObyI6ImJsLnNjLnAyY3NlMjUwMDEiLCJhY2Nlc3NDb2RlIjoiUFRCTW1RIiwiY2xpZW50SUQiOiI0MDhkZGIxMC0zMDE0LTRhNGYtODI5Ny1iNzJkMzQ3MmVjYTYiLCJjbGllbnRTZWNyZXQiOiJHVWdUV0FKU3NQQWphRXNiIn0.aJNV_DmQ1yonEHbbJfgiU5jxtwehb6uP5SQO1mBnLk0";

  useEffect(() => {

    loadNotifications();

  }, []);

  // Load Notifications
  const loadNotifications = async () => {

    const notifications =
      await fetchNotifications(token);

    setAllNotifications(notifications);

    const topNotifications =
      getTopNotifications(notifications);

    setPriorityNotifications(
      topNotifications
    );

  };
  const filteredNotifications =
    filter === "All"
      ? allNotifications
      : allNotifications.filter(
          (notification) =>
            notification.Type === filter
        );
  const startIndex =
    (page - 1) * limit;

  const paginatedNotifications =
    filteredNotifications.slice(
      startIndex,
      startIndex + limit
    );

  const renderNotificationCard =
    (notification, viewed = false) => (

    <Card
      key={notification.ID}
      sx={{
        marginBottom: 2,
        backgroundColor:
          viewed ? "#f5f5f5" : "#ffffff",
        borderRadius: 3,
        boxShadow: 3
      }}
    >

      <CardContent>

        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
        >

          <Grid item>

            <Chip
              label={notification.Type}

              color={
                notification.Type === "Placement"
                  ? "success"
                  : notification.Type === "Result"
                  ? "primary"
                  : "warning"
              }

              sx={{ mb: 1 }}
            />

          </Grid>

          <Grid item>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {
                viewed
                  ? "Viewed"
                  : "New"
              }
            </Typography>

          </Grid>

        </Grid>

        <Typography
          variant="h6"
          gutterBottom
        >
          {notification.Message}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {notification.Timestamp}
        </Typography>

      </CardContent>

    </Card>

  );

  return (

    <div>

      {/* NAVBAR */}

      <AppBar position="static">

        <Toolbar>

          <Typography
            variant="h6"
            sx={{ flexGrow: 1 }}
          >
            Campus Notification System
          </Typography>

          <Button
            color="inherit"
            onClick={() =>
              setPageType("all")
            }
          >
            All Notifications
          </Button>

          <Button
            color="inherit"
            onClick={() =>
              setPageType("priority")
            }
          >
            Priority Notifications
          </Button>

        </Toolbar>

      </AppBar>

      {/* MAIN CONTENT */}

      <Container sx={{ mt: 4 }}>

        {
          pageType === "all"
            ? (
              <>
                <Typography
                  variant="h4"
                  gutterBottom
                >
                  All Notifications
                </Typography>

                {/* FILTER */}

                <Select
                  value={filter}
                  onChange={(e) => {
                    setFilter(e.target.value);
                    setPage(1);
                  }}

                  sx={{
                    mb: 3,
                    minWidth: 200
                  }}
                >

                  <MenuItem value="All">
                    All
                  </MenuItem>

                  <MenuItem value="Placement">
                    Placement
                  </MenuItem>

                  <MenuItem value="Result">
                    Result
                  </MenuItem>

                  <MenuItem value="Event">
                    Event
                  </MenuItem>

                </Select>

                {/* NOTIFICATION LIST */}

                {
                  paginatedNotifications.map(
                    (notification) =>

                      renderNotificationCard(
                        notification,
                        false
                      )

                  )
                }

                {/* PAGINATION */}

                <Pagination

                  count={
                    Math.ceil(
                      filteredNotifications.length /
                      limit
                    )
                  }

                  page={page}

                  onChange={(e, value) =>
                    setPage(value)
                  }

                  sx={{ mt: 3 }}

                />

              </>
            )

            : (

              <>
                <Typography
                  variant="h4"
                  gutterBottom
                >
                  Priority Notifications
                </Typography>

                {
                  priorityNotifications.map(
                    (notification) =>

                      renderNotificationCard(
                        notification,
                        true
                      )

                  )
                }

              </>
            )
        }

      </Container>

    </div>

  );

}

export default App;