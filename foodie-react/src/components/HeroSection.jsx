import React from 'react';
import { Box, Container, Typography, Button, Stack, Chip } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import VerifiedIcon from '@mui/icons-material/Verified';
import { HERO_GALLERY } from '../data/foods';
import { brandPalette } from '../theme';

export default function HeroSection({ onExploreDeals }) {
  const scrollToFoods = () => {
    const el = document.getElementById('foods');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box
      id="home"
      className="spice-pattern"
      sx={{
        position: 'relative',
        pt: { xs: 6, md: 9 },
        pb: { xs: 7, md: 10 },
        overflow: 'hidden',
        borderBottom: `1px solid ${brandPalette.border}`,
        background:
          'linear-gradient(180deg, #FFFFFF 0%, #F2F7FF 52%, #FFF5F8 100%)',
      }}
    >
      {/* Playful colorful glow accents echoing foodie-logo.png */}
      <Box
        sx={{
          position: 'absolute',
          top: -120,
          left: -100,
          width: 380,
          height: 380,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,46,99,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: -80,
          right: -90,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14,165,233,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -100,
          left: '40%',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.16) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Headline Block */}
        <Box sx={{ textAlign: 'center', maxWidth: 840, mx: 'auto', mb: { xs: 5, md: 7 } }}>
          <Chip
            icon={<LocationOnIcon sx={{ fontSize: 16 }} />}
            label="Chennai's Affordable Food Guide"
            sx={{
              mb: 2.5,
              px: 1.2,
              bgcolor: brandPalette.indigo,
              color: brandPalette.cyanBright,
              fontWeight: 700,
              '& .MuiChip-icon': { color: brandPalette.mangoBright },
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.6rem', sm: '3.6rem', md: '4.6rem' },
              lineHeight: 1.08,
              color: brandPalette.indigo,
              mb: 2,
            }}
          >
            Welcome to{' '}
            <Box component="span" className="foodie-gradient-text">
              Foodie
            </Box>
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: brandPalette.slate,
              fontWeight: 500,
              fontSize: { xs: '1rem', md: '1.18rem' },
              lineHeight: 1.65,
              mb: 3.5,
              maxWidth: 660,
              mx: 'auto',
            }}
          >
            Discover tasty, healthy, and pocket-friendly South Indian tiffin, royal biryanis,
            full banana leaf meals, cheesy bites &amp; chilled shakes — curated from Swiggy,
            Zomato &amp; McDonald&apos;s.
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
            alignItems="center"
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<RestaurantMenuIcon />}
              onClick={scrollToFoods}
              sx={{
                px: 3.6,
                py: 1.3,
                fontSize: '1rem',
                background: brandPalette.gradientWarm,
                color: '#FFFFFF',
                '&:hover': {
                  background: brandPalette.gradientWarm,
                  filter: 'brightness(0.95)',
                },
              }}
            >
              Explore 35+ Dishes
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<LocalOfferIcon />}
              onClick={onExploreDeals}
              sx={{
                px: 3.6,
                py: 1.3,
                fontSize: '1rem',
                borderWidth: 2,
                bgcolor: 'rgba(255,255,255,0.9)',
                color: brandPalette.indigo,
                borderColor: brandPalette.cyan,
                '&:hover': {
                  borderWidth: 2,
                  borderColor: brandPalette.berry,
                  color: brandPalette.berry,
                  bgcolor: '#FFFFFF',
                },
              }}
            >
              Deals Under ₹100
            </Button>
          </Stack>
        </Box>

        {/* Staggered 7-Image Showcase */}
        <Box
          sx={{
            display: 'flex',
            gap: { xs: 1.5, md: 2.2 },
            justifyContent: 'center',
            alignItems: 'flex-start',
            overflowX: { xs: 'auto', lg: 'visible' },
            pb: { xs: 2, md: 1 },
            px: { xs: 0.5, md: 0 },
            '&::-webkit-scrollbar': { height: 6 },
            '&::-webkit-scrollbar-thumb': {
              bgcolor: brandPalette.border,
              borderRadius: 99,
            },
          }}
        >
          {HERO_GALLERY.map((item) => (
            <Box
              key={item.id}
              onClick={scrollToFoods}
              sx={{
                mt: { xs: 0, md: `${item.offset.md}px` },
                flex: { xs: '0 0 155px', sm: '0 0 175px', lg: '1 1 0' },
                maxWidth: { lg: item.isLogo ? 225 : 200 },
                borderRadius: item.isLogo ? '28px' : '26px',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
                aspectRatio: item.isLogo ? '1 / 1' : '3 / 4',
                border: item.isLogo
                  ? `3px solid transparent`
                  : `3px solid #FFFFFF`,
                background: item.isLogo
                  ? `linear-gradient(#FFFFFF, #FFFFFF) padding-box, ${brandPalette.gradient} border-box`
                  : brandPalette.indigo,
                boxShadow: item.isLogo
                  ? '0 20px 40px rgba(14, 165, 233, 0.22)'
                  : '0 14px 30px rgba(20, 25, 55, 0.14)',
                display: item.isLogo ? 'flex' : 'block',
                alignItems: 'center',
                justifyContent: 'center',
                p: item.isLogo ? 1.5 : 0,
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease',
                '&:hover': {
                  transform: 'translateY(-10px) scale(1.03)',
                  boxShadow: '0 24px 44px rgba(255, 46, 99, 0.22)',
                  zIndex: 2,
                },
              }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: item.isLogo ? 'contain' : 'cover',
                  display: 'block',
                }}
              />
              {!item.isLogo && (
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(20,25,55,0) 48%, rgba(20,25,55,0.86) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    p: 1.6,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: '#FFFFFF',
                      fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
                      fontWeight: 600,
                      lineHeight: 1.15,
                      fontSize: '0.96rem',
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: brandPalette.cyanBright,
                      fontSize: '0.68rem',
                      fontWeight: 600,
                    }}
                  >
                    {item.subtitle}
                  </Typography>
                </Box>
              )}
            </Box>
          ))}
        </Box>

        {/* Bottom trust ribbon */}
        <Box sx={{ textAlign: 'center', mt: { xs: 2, md: 4 } }}>
          <Typography
            variant="caption"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              color: brandPalette.emeraldDark,
              fontWeight: 700,
              fontSize: '0.8rem',
            }}
          >
            <VerifiedIcon sx={{ fontSize: 16 }} />
            100% Frontend Curated Guide • Direct Links to Official Swiggy, Zomato &amp; McDonald&apos;s
            Pages
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
