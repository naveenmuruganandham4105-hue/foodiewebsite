import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Container,
  Typography,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { NAV_ITEMS } from '../data/foods';
import { brandPalette } from '../theme';

export default function Navbar({ savedCount, onOpenSaved, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(14px)',
          color: brandPalette.indigo,
          boxShadow: '0 6px 24px rgba(20, 25, 55, 0.06)',
          position: 'sticky',
          '&::after': {
            content: '""',
            display: 'block',
            height: 3.5,
            width: '100%',
            background: brandPalette.gradient,
          },
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 70, md: 82 }, gap: 2 }}>
            {/* Brand Logo (foodie-logo.png) */}
            <Box
              onClick={() => handleNavClick('home')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.2,
                cursor: 'pointer',
                mr: 'auto',
                py: 0.5,
              }}
            >
              <Box
                component="img"
                src="/images/foodie-logo.png"
                alt="Foodie logo"
                sx={{
                  height: { xs: 44, sm: 50, md: 58 },
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                  transition: 'transform 0.25s ease',
                  '&:hover': { transform: 'scale(1.04)' },
                }}
              />
            </Box>

            {/* Desktop Nav Links */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.75 }}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    sx={{
                      color: isActive ? brandPalette.berry : brandPalette.indigo,
                      fontSize: '0.96rem',
                      fontWeight: isActive ? 700 : 600,
                      px: 2.2,
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: '20%',
                        right: '20%',
                        bottom: 4,
                        height: 3,
                        borderRadius: 99,
                        background: brandPalette.gradient,
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                        transition: 'transform 0.25s ease',
                      },
                      '&:hover': {
                        color: brandPalette.berry,
                        bgcolor: 'rgba(14, 165, 233, 0.08)',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Saved Dishes Button */}
            <Button
              variant="contained"
              onClick={onOpenSaved}
              startIcon={
                <Badge badgeContent={savedCount} color="warning">
                  <FavoriteIcon fontSize="small" />
                </Badge>
              }
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                ml: 1,
                px: 2.4,
                py: 0.95,
                background: brandPalette.gradientWarm,
                color: '#FFFFFF',
                '&:hover': {
                  background: brandPalette.gradientWarm,
                  filter: 'brightness(0.95)',
                },
              }}
            >
              Saved Picks
            </Button>

            <IconButton
              onClick={onOpenSaved}
              aria-label="Open saved dishes"
              sx={{ display: { xs: 'inline-flex', sm: 'none' }, color: brandPalette.berry }}
            >
              <Badge badgeContent={savedCount} color="primary">
                <FavoriteIcon />
              </Badge>
            </IconButton>

            {/* Mobile Hamburger */}
            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: brandPalette.indigo }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: brandPalette.surface,
            color: brandPalette.indigo,
            borderLeft: `3px solid ${brandPalette.cyan}`,
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Box
            component="img"
            src="/images/foodie-logo.png"
            alt="Foodie"
            sx={{ height: 42, width: 'auto', objectFit: 'contain' }}
          />
          <IconButton onClick={() => setMobileOpen(false)} sx={{ color: brandPalette.indigo }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ pt: 1 }}>
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  onClick={() => handleNavClick(item.id)}
                  sx={{
                    py: 1.5,
                    px: 3,
                    bgcolor: active ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
                    '&:hover': { bgcolor: 'rgba(255, 46, 99, 0.08)' },
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: active ? 700 : 600,
                      color: active ? brandPalette.berry : brandPalette.indigo,
                      fontSize: '1.08rem',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
        <Box sx={{ p: 2, mt: 'auto' }}>
          <Typography variant="caption" sx={{ color: brandPalette.slate }}>
            Chennai&apos;s Playful Budget Food Guide
          </Typography>
        </Box>
      </Drawer>
    </>
  );
}
