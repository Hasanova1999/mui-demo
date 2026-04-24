import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  Chip,
  Container,
  Fade,
  Tab,
  Tabs,
} from '@mui/material';
import { useState } from 'react';
import theme from './theme';
import ButtonSection from './sections/ButtonSection';
import TextFieldSection from './sections/TextFieldSection';
import CardSection from './sections/CardSection';
import LoginFormSection from './sections/LoginFormSection';

function App() {
  const [activeTab, setActiveTab] = useState(0);

  const sections = [
    { label: '🔘 Button', component: <ButtonSection /> },
    { label: '✏️ TextField', component: <TextFieldSection /> },
    { label: '🃏 Card', component: <CardSection /> },
    { label: '🔗 Login Forması', component: <LoginFormSection /> },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* ─── Animated Background ─── */}
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          background: 'linear-gradient(135deg, #f5f7fa 0%, #e8edf5 50%, #f0e6f6 100%)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-50%',
            right: '-30%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(25,118,210,0.06) 0%, transparent 70%)',
            animation: 'float 15s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-40%',
            left: '-20%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(156,39,176,0.06) 0%, transparent 70%)',
            animation: 'float 18s ease-in-out infinite reverse',
          },
          '@keyframes float': {
            '0%, 100%': { transform: 'translate(0, 0)' },
            '50%': { transform: 'translate(40px, -40px)' },
          },
        }}
      />

      {/* ─── Header ─── */}
      <Box
        component="header"
        sx={{
          pt: 6,
          pb: 4,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            background: 'linear-gradient(135deg, #1976d2 0%, #9c27b0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mb: 1,
            animation: 'titleFloat 3s ease-in-out infinite',
            '@keyframes titleFloat': {
              '0%, 100%': { transform: 'translateY(0)' },
              '50%': { transform: 'translateY(-6px)' },
            },
          }}
        >
          📦 Material UI Demo
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          MUI komponentlərinin interaktiv nümayişi
        </Typography>
          <Chip label="React + TypeScript" size="small" color="primary" variant="outlined" />
          <Chip label="Vite" size="small" color="secondary" variant="outlined" />
          <Chip label="Material UI v9" size="small" variant="outlined" />
      </Box>

      {/* ─── Navigation Tabs ─── */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          py: 1,
          background: 'rgba(245,247,250,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <Container maxWidth="md">
          <Tabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '0.95rem',
                minHeight: 48,
              },
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0',
                background: 'linear-gradient(90deg, #1976d2, #9c27b0)',
              },
            }}
          >
            {sections.map((s, i) => (
              <Tab key={i} label={s.label} id={`tab-${i}`} />
            ))}
          </Tabs>
        </Container>
      </Box>

      {/* ─── Content ─── */}
      <Container maxWidth="md" sx={{ py: 4, pb: 8 }}>
        {sections.map((s, i) => (
          <Fade key={i} in={activeTab === i} timeout={400} unmountOnExit>
            <Box>{s.component}</Box>
          </Fade>
        ))}
      </Container>

      {/* ─── Footer ─── */}
      <Box
        component="footer"
        sx={{
          textAlign: 'center',
          py: 4,
          borderTop: '1px solid rgba(0,0,0,0.06)',
          background: 'rgba(255,255,255,0.5)',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Bootcamp UI Kit Dərsi — Material UI Qoşulma və İstifadə
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
          Vite + React + TypeScript + @mui/material
        </Typography>
      </Box>
    </ThemeProvider>
  );
}

export default App;
