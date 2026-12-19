import React from 'react';
import { Box, Container, Typography, Stack, Divider, Link } from '@mui/material';
import { NAV_ITEMS } from '../data/foods';
import { brandPalette } from '../theme';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: brandPalette.indigo,
        color: '#FFFFFF',
        pt: 0,
        pb: 3.5,
      }}
    >
      {/* Logo-matched rainbow top accent bar */}
      <Box className="foodie-gradient-bar" sx={{ height: 4, width: '100%', mb: 5 }} />

      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 3 }}
        >
          <Stack direction="row" spacing={1.8} alignItems="center">
            <Box
              sx={{
                bgcolor: '#FFFFFF',
                borderRadius: 3,
                px: 1.4,
                py: 0.6,
                display: 'inline-flex',
                alignItems: 'center',
                boxShadow: '0 6px 18px rgba(14, 165, 233, 0.25)',
              }}
            >
              <Box
                component="img"
                src="/images/foodie-logo.png"
                alt="Foodie"
                sx={{
                  height: 36,
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </Box>
            <Typography
              variant="caption"
              sx={{ color: brandPalette.cyanBright, fontWeight: 600 }}
            >
              Affordable Food Guide • Chennai
            </Typography>
          </Stack>

          <Stack direction="row" spacing={3} flexWrap="wrap" justifyContent="center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`#${item.id}`}
                underline="hover"
                sx={{
                  color: 'rgba(255,255,255,0.86)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  '&:hover': { color: brandPalette.cyanBright },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>
        </Stack>

        <Divider sx={{ borderColor: 'rgba(34,211,238,0.22)', mb: 2.5 }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
            © 2026 Foodie. All Rights Reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.62)' }}>
            Built with React + Material UI
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
