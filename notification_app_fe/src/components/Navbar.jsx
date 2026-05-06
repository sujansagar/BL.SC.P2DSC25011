import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Stack
} from "@mui/material";
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

function Navbar({ setPage }) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #a78bfa, #60a5fa, #a78bfa, transparent)',
        }
      }}
    >
      <Toolbar sx={{ py: 0.5 }}>
        {/* Brand Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 16px rgba(167,139,250,0.4)',
              flexShrink: 0,
            }}
          >
            <NotificationsActiveIcon sx={{ fontSize: 18, color: '#fff' }} />
          </Box>

          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 800,
              letterSpacing: '0.04em',
              fontSize: { xs: '0.95rem', sm: '1.15rem' },
              fontFamily: '"Syne", "Segoe UI", sans-serif',
              background: 'linear-gradient(90deg, #e2d9f3, #c4b5fd)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Campus{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(90deg, #a78bfa, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Alerts
            </Box>
          </Typography>
        </Box>

        {/* Navigation Buttons */}
        <Stack direction="row" spacing={1}>
          <Button
            color="inherit"
            variant="text"
            onClick={() => setPage("all")}
            sx={{
              fontWeight: 600,
              fontSize: '0.82rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.65)',
              px: 2,
              py: 0.8,
              borderRadius: '8px',
              transition: 'all 0.2s ease',
              '&:hover': {
                color: '#e2d9f3',
                backgroundColor: 'rgba(167,139,250,0.12)',
              }
            }}
          >
            All News
          </Button>

          <Button
            onClick={() => setPage("priority")}
            sx={{
              fontWeight: 700,
              fontSize: '0.82rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              px: 2,
              py: 0.8,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, rgba(167,139,250,0.2), rgba(96,165,250,0.2))',
              border: '1px solid rgba(167,139,250,0.45)',
              color: '#c4b5fd',
              backdropFilter: 'blur(4px)',
              transition: 'all 0.2s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(167,139,250,0.35), rgba(96,165,250,0.35))',
                borderColor: '#a78bfa',
                color: '#fff',
                boxShadow: '0 0 18px rgba(167,139,250,0.3)',
                transform: 'translateY(-1px)',
              }
            }}
          >
            Priority
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;