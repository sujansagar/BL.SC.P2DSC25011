import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Stack,
  Divider,
  CircularProgress,
  Fade
} from "@mui/material";
import StarRateIcon from '@mui/icons-material/StarRate';
import NotificationCard from "../components/NotificationCard";
import {
  fetchNotifications,
  getTopNotifications
} from "../utils/notificationService";

function PriorityPage() {
  const [priorityNotifications, setPriorityNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPriorityNotifications();
  }, []);

  const loadPriorityNotifications = async () => {
    setLoading(true);
    try {
      const data = await fetchNotifications();
      const top = getTopNotifications(data);
      setPriorityNotifications(top);
    } catch (error) {
      console.error("Failed to load priority inbox:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>

      {/* Header */}
      <Box mb={3}>
        <Box display="flex" alignItems="center" gap={1.25} mb={0.75}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, rgba(167,139,250,0.2), rgba(250,204,21,0.15))',
              border: '1px solid rgba(250,204,21,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 14px rgba(250,204,21,0.15)',
            }}
          >
            <StarRateIcon sx={{ fontSize: '1.2rem', color: '#fbbf24' }} />
          </Box>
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
            }}
          >
            Priority
          </Typography>
        </Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 300,
            fontFamily: '"Syne", "Segoe UI", sans-serif',
            color: 'rgba(255,255,255,0.28)',
            ml: '50px',
            letterSpacing: '0.01em',
          }}
        >
          Top Important Updates
        </Typography>
      </Box>

      <Divider sx={{ mb: 4, borderColor: 'rgba(255,255,255,0.07)' }} />

      {/* Loading or Content */}
      {loading ? (
        <Box display="flex" flexDirection="column" alignItems="center" gap={2.5} py={12}>
          <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            {/* Outer glow ring */}
            <CircularProgress
              size={56}
              thickness={2}
              sx={{
                color: 'rgba(167,139,250,0.15)',
                position: 'absolute',
                top: 0,
                left: 0,
              }}
              variant="determinate"
              value={100}
            />
            <CircularProgress
              size={56}
              thickness={2.5}
              sx={{
                color: '#a78bfa',
                filter: 'drop-shadow(0 0 8px rgba(167,139,250,0.6))',
              }}
            />
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.25)',
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              letterSpacing: '0.1em',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            Fetching updates…
          </Typography>
        </Box>
      ) : (
        <Fade in={!loading} timeout={800}>
          <Stack spacing={1.5}>
            {priorityNotifications.length > 0 ? (
              priorityNotifications.map((notification) => (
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
                  variant="h6"
                  sx={{
                    color: 'rgba(255,255,255,0.25)',
                    fontFamily: '"Syne", "Segoe UI", sans-serif',
                    fontWeight: 500,
                  }}
                >
                  Your priority inbox is empty.
                </Typography>
              </Box>
            )}
          </Stack>
        </Fade>
      )}
    </Container>
  );
}

export default PriorityPage;