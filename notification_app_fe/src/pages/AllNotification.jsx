import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Pagination,
  Select,
  MenuItem,
  Box,
  FormControl,
  Stack,
  Divider,
} from "@mui/material";
import FilterListIcon from '@mui/icons-material/FilterList';
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../utils/notificationService";

function AllNotification() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("All");
  const limit = 5;

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const data = await fetchNotifications();
    setNotifications(data);
  };

  useEffect(() => {
    setPage(1);
  }, [filter]);

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((n) => n.Type === filter);

  const start = (page - 1) * limit;
  const paginatedNotifications = filteredNotifications.slice(start, start + limit);

  const filterOptions = ["All", "Placement", "Result", "Event"];

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>

      {/* Page Header + Filter */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "flex-end" }}
        mb={3}
        gap={2}
      >
        {/* Title */}
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              background: 'linear-gradient(90deg, #c4b5fd, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.02em',
              lineHeight: 1,
              mb: 0.5,
            }}
          >
            All
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 300,
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              color: 'rgba(255,255,255,0.28)',
              letterSpacing: '0.01em',
            }}
          >
            Notifications Archive
          </Typography>
        </Box>

        {/* Custom pill filter */}
        <FormControl size="small">
          <Box
            display="flex"
            alignItems="center"
            gap={0.75}
            sx={{
              px: 1.5,
              py: 0.5,
              borderRadius: '20px',
              background: 'rgba(167,139,250,0.08)',
              border: '1px solid rgba(167,139,250,0.22)',
            }}
          >
            <FilterListIcon sx={{ fontSize: '0.95rem', color: '#a78bfa' }} />
            <Select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              variant="standard"
              disableUnderline
              sx={{
                fontFamily: '"Syne", "Segoe UI", sans-serif',
                fontWeight: 600,
                fontSize: '0.78rem',
                letterSpacing: '0.07em',
                color: '#c4b5fd',
                minWidth: 110,
                '& .MuiSelect-icon': { color: '#a78bfa' },
                '& .MuiSelect-select': { p: 0 },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    background: 'linear-gradient(135deg, #1e1b4b, #1e1a3a)',
                    border: '1px solid rgba(167,139,250,0.2)',
                    borderRadius: '12px',
                    mt: 1,
                    '& .MuiMenuItem-root': {
                      fontFamily: '"Syne", "Segoe UI", sans-serif',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      color: 'rgba(255,255,255,0.6)',
                      '&:hover': {
                        background: 'rgba(167,139,250,0.12)',
                        color: '#c4b5fd',
                      },
                      '&.Mui-selected': {
                        background: 'rgba(167,139,250,0.15)',
                        color: '#c4b5fd',
                      },
                    },
                  },
                },
              }}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">Placements</MenuItem>
              <MenuItem value="Result">Results</MenuItem>
              <MenuItem value="Event">Events</MenuItem>
            </Select>
          </Box>
        </FormControl>
      </Box>

      <Divider sx={{ mb: 4, borderColor: 'rgba(255,255,255,0.07)' }} />

      {/* Notification List */}
      <Stack spacing={1.5} sx={{ minHeight: '400px' }}>
        {paginatedNotifications.length > 0 ? (
          paginatedNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
              viewed={false}
            />
          ))
        ) : (
          <Box
            textAlign="center"
            py={10}
            sx={{
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px dashed rgba(167,139,250,0.2)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255,255,255,0.25)',
                fontFamily: '"Syne", "Segoe UI", sans-serif',
                fontWeight: 500,
              }}
            >
              No notifications found in this category.
            </Typography>
          </Box>
        )}
      </Stack>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={6}>
        <Pagination
          count={Math.ceil(filteredNotifications.length / limit)}
          page={page}
          onChange={(e, value) => setPage(value)}
          shape="rounded"
          size="large"
          sx={{
            '& .MuiPaginationItem-root': {
              fontWeight: 700,
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              fontSize: '0.82rem',
              color: 'rgba(255,255,255,0.35)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '8px',
              '&:hover': {
                background: 'rgba(167,139,250,0.12)',
                borderColor: 'rgba(167,139,250,0.3)',
                color: '#c4b5fd',
              },
              '&.Mui-selected': {
                background: 'linear-gradient(135deg, rgba(167,139,250,0.25), rgba(96,165,250,0.2))',
                borderColor: 'rgba(167,139,250,0.5)',
                color: '#e2d9f3',
                boxShadow: '0 0 12px rgba(167,139,250,0.25)',
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(167,139,250,0.35), rgba(96,165,250,0.3))',
                },
              },
            },
          }}
        />
      </Box>
    </Container>
  );
}

export default AllNotification;