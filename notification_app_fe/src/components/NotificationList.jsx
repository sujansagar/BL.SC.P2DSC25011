import {
  Container,
  Typography,
  Box,
  Stack,
  Divider
} from "@mui/material";
import NotificationCard from "./NotificationCard";
import TuneIcon from '@mui/icons-material/Tune';

function NotificationList({ notifications, viewedIds = [] }) {
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>

      {/* Header Section */}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={3}
      >
        <Box display="flex" alignItems="baseline" gap={1}>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 800,
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              background: 'linear-gradient(90deg, #c4b5fd, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.01em',
            }}
          >
            Priority
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 300,
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '-0.01em',
            }}
          >
            Inbox
          </Typography>
        </Box>

        {/* Count badge */}
        <Box
          display="flex"
          alignItems="center"
          gap={0.75}
          sx={{
            px: 1.5,
            py: 0.6,
            borderRadius: '20px',
            background: 'rgba(167,139,250,0.1)',
            border: '1px solid rgba(167,139,250,0.25)',
          }}
        >
          <TuneIcon sx={{ fontSize: '0.9rem', color: '#a78bfa' }} />
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              fontSize: '0.75rem',
              letterSpacing: '0.08em',
              color: '#c4b5fd',
              fontFamily: '"Syne", "Segoe UI", sans-serif',
            }}
          >
            TOP {notifications.length}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 4, borderColor: 'rgba(255,255,255,0.07)' }} />

      {/* Notifications Stack */}
      <Stack spacing={1.5}>
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
              viewed={viewedIds.includes(notification.ID)}
            />
          ))
        ) : (
          <Box
            textAlign="center"
            py={10}
            sx={{
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px dashed rgba(167,139,250,0.25)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: 'rgba(255,255,255,0.3)',
                fontFamily: '"Syne", "Segoe UI", sans-serif',
                fontWeight: 600,
                mb: 0.5,
              }}
            >
              No notifications at the moment.
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255,255,255,0.18)', fontSize: '0.82rem' }}
            >
              Check back later for campus updates.
            </Typography>
          </Box>
        )}
      </Stack>
    </Container>
  );
}

export default NotificationList;