import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Divider
} from "@mui/material";
import AccessTimeIcon from '@mui/icons-material/AccessTime';

function NotificationCard({ notification, viewed }) {

  const getTypeTheme = (type) => {
    switch (type) {
      case "Placement": return {
        gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
        glow: 'rgba(244,63,94,0.35)',
        chipBg: 'rgba(244,63,94,0.15)',
        chipColor: '#fb7185',
        border: 'rgba(244,63,94,0.5)',
      };
      case "Result": return {
        gradient: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
        glow: 'rgba(96,165,250,0.35)',
        chipBg: 'rgba(96,165,250,0.15)',
        chipColor: '#93c5fd',
        border: 'rgba(96,165,250,0.5)',
      };
      case "Event": return {
        gradient: 'linear-gradient(135deg, #fb923c, #f97316)',
        glow: 'rgba(251,146,60,0.35)',
        chipBg: 'rgba(251,146,60,0.15)',
        chipColor: '#fdba74',
        border: 'rgba(251,146,60,0.5)',
      };
      default: return {
        gradient: 'linear-gradient(135deg, #94a3b8, #64748b)',
        glow: 'rgba(148,163,184,0.25)',
        chipBg: 'rgba(148,163,184,0.15)',
        chipColor: '#cbd5e1',
        border: 'rgba(148,163,184,0.4)',
      };
    }
  };

  const theme = getTypeTheme(notification.Type);

  return (
    <Card
      elevation={0}
      sx={{
        mb: 2,
        position: 'relative',
        background: viewed
          ? 'rgba(255,255,255,0.03)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)',
        border: `1px solid ${viewed ? 'rgba(255,255,255,0.06)' : theme.border}`,
        borderRadius: '14px',
        backdropFilter: 'blur(10px)',
        overflow: 'visible',
        opacity: viewed ? 0.55 : 1,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: viewed ? 'none' : `0 8px 32px ${theme.glow}`,
        },
        // Glowing left accent bar
        '&::before': viewed ? {} : {
          content: '""',
          position: 'absolute',
          left: '-1px',
          top: '15%',
          bottom: '15%',
          width: '3px',
          borderRadius: '0 3px 3px 0',
          background: theme.gradient,
          boxShadow: `0 0 10px ${theme.glow}`,
        }
      }}
    >
      <CardContent sx={{ py: 1.75, px: 2.25, "&:last-child": { pb: 1.75 } }}>

        {/* Top row: chip + unread dot */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.25}>
          <Chip
            label={notification.Type.toUpperCase()}
            size="small"
            sx={{
              background: theme.chipBg,
              color: theme.chipColor,
              fontWeight: 700,
              fontSize: '0.6rem',
              letterSpacing: '0.1em',
              height: '22px',
              border: `1px solid ${theme.border}`,
              fontFamily: '"Syne", "Segoe UI", sans-serif',
            }}
          />
          {!viewed && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
              <Box sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
                boxShadow: '0 0 6px rgba(167,139,250,0.7)',
              }} />
            </Box>
          )}
        </Box>

        {/* Message */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: viewed ? 400 : 650,
            fontSize: '1rem',
            mb: 1,
            lineHeight: 1.45,
            color: viewed ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.9)',
            fontFamily: '"Syne", "Segoe UI", sans-serif',
            letterSpacing: '0.01em',
          }}
        >
          {notification.Message}
        </Typography>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.07)', mb: 1 }} />

        {/* Timestamp */}
        <Box display="flex" alignItems="center" sx={{ color: 'rgba(255,255,255,0.3)' }}>
          <AccessTimeIcon sx={{ fontSize: '0.8rem', mr: 0.6 }} />
          <Typography
            variant="caption"
            sx={{
              letterSpacing: '0.06em',
              fontSize: '0.7rem',
              fontFamily: 'monospace',
            }}
          >
            {notification.Timestamp}
          </Typography>
        </Box>

      </CardContent>
    </Card>
  );
}

export default NotificationCard;