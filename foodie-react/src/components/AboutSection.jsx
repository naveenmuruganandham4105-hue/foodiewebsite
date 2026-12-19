import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
  Avatar,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SavingsIcon from '@mui/icons-material/Savings';
import EcoIcon from '@mui/icons-material/Spa';
import GroupsIcon from '@mui/icons-material/Groups';
import { PARTNERS } from '../data/foods';
import { indianPalette } from '../theme';

const PILLARS = [
  {
    icon: <SavingsIcon sx={{ fontSize: 28, color: indianPalette.saffron }} />,
    title: 'Budget-Friendly',
    desc: 'Every dish is handpicked for value, from ₹15 idly to full ₹200 banana leaf meals.',
  },
  {
    icon: <EcoIcon sx={{ fontSize: 28, color: indianPalette.cardamom }} />,
    title: 'Tasty & Healthy',
    desc: 'Balanced traditional meals and everyday staples alongside occasional treats.',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 28, color: indianPalette.tandoori }} />,
    title: 'For Everyone',
    desc: 'Made for students, working professionals, and families eating smart in Chennai.',
  },
];

export default function AboutSection() {
  return (
    <Box
      id="aboutus"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: indianPalette.ivory,
        borderBottom: `1px solid ${indianPalette.sandBorder}`,
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography
            variant="overline"
            sx={{
              color: indianPalette.saffron,
              fontWeight: 800,
              letterSpacing: '0.18em',
            }}
          >
            Our Mission
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.9rem' },
              color: indianPalette.espresso,
              mt: 0.5,
            }}
          >
            About Us
          </Typography>
          <Box
            sx={{
              width: 72,
              height: 4,
              borderRadius: 99,
              background: `linear-gradient(90deg, ${indianPalette.saffron}, ${indianPalette.tandoori})`,
              mx: 'auto',
              mt: 1.5,
            }}
          />
        </Box>

        {/* Story Card */}
        <Card
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4.5, md: 5 },
            mb: 5,
            background: `linear-gradient(135deg, ${indianPalette.sand} 0%, #FFF1F6 100%)`,
            border: `1.5px solid ${indianPalette.sandBorder}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="h5"
                sx={{ color: indianPalette.tandoori, mb: 2, fontStyle: 'italic' }}
              >
                &ldquo;Good food should be affordable, tasty, and accessible to everyone.&rdquo;
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: indianPalette.espressoSoft, lineHeight: 1.85, mb: 2, fontSize: '1.02rem' }}
              >
                <strong>Foodie</strong> is an online platform created for people who love good food
                and also care about their health and budget. Our mission is to bring together
                affordable, tasty, and healthy food options in one place, making it easier for
                everyone to enjoy better eating choices without spending too much.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: indianPalette.cinnamon, lineHeight: 1.85, mb: 2 }}
              >
                In today&apos;s fast-paced lifestyle, finding food that balances taste, nutrition,
                and affordability can be a challenge. We collect and curate meal ideas from
                traditional South Indian tiffins to everyday dishes for students, working
                professionals, and families — presented in a simple, user-friendly experience.
              </Typography>
              <Typography variant="body2" sx={{ color: indianPalette.cinnamon, lineHeight: 1.8 }}>
                As we grow, we plan to expand Foodie with healthy food recommendations, budget meal
                guides, nutrition tips, and local Chennai food discoveries.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 4,
                  overflow: 'hidden',
                  border: `4px solid ${indianPalette.ivory}`,
                  boxShadow: '0 16px 36px rgba(20, 25, 55, 0.16)',
                }}
              >
                <Box
                  component="img"
                  src="/images/madras-meals.jpg"
                  alt="Traditional South Indian banana leaf meals"
                  sx={{ width: '100%', height: 270, objectFit: 'cover', display: 'block' }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 12,
                    left: 12,
                    right: 12,
                    bgcolor: 'rgba(20, 25, 55, 0.88)',
                    color: '#FFFFFF',
                    borderRadius: 2.5,
                    px: 1.8,
                    py: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <FavoriteBorderIcon sx={{ color: indianPalette.turmeric, fontSize: 18 }} />
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    Traditional Meals &amp; Smart Eats
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* 3 Mission Pillars */}
          <Grid container spacing={2.5} sx={{ mt: 3 }}>
            {PILLARS.map((pillar) => (
              <Grid key={pillar.title} size={{ xs: 12, sm: 4 }}>
                <Box
                  sx={{
                    bgcolor: 'rgba(255,252,247,0.85)',
                    borderRadius: 3,
                    p: 2.2,
                    height: '100%',
                    border: `1px solid ${indianPalette.sandBorder}`,
                  }}
                >
                  <Box sx={{ mb: 1 }}>{pillar.icon}</Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.4 }}>
                    {pillar.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: indianPalette.cinnamon, lineHeight: 1.55 }}>
                    {pillar.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Card>

        {/* Partner Platform Cards (Replaces .four, .five, .six) */}
        <Typography
          variant="h4"
          sx={{
            textAlign: 'center',
            color: indianPalette.espresso,
            mb: 3.5,
            fontSize: { xs: '1.5rem', md: '1.9rem' },
          }}
        >
          Curated From Your Favorite Platforms
        </Typography>

        <Grid container spacing={3}>
          {PARTNERS.map((partner) => (
            <Grid key={partner.id} size={{ xs: 12, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    borderColor: partner.color,
                    boxShadow: '0 18px 36px rgba(20, 25, 55, 0.12)',
                  },
                }}
              >
                <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 58,
                        height: 58,
                        bgcolor: partner.color,
                        color: partner.id === 'mcdonalds' ? '#FFD700' : '#FFFFFF',
                        fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
                        fontWeight: 800,
                        fontSize: '1.8rem',
                        border: `4px double ${partner.bgTint}`,
                        boxShadow: `0 6px 16px ${partner.color}44`,
                      }}
                    >
                      {partner.monogram}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.15 }}>
                        {partner.name}
                      </Typography>
                      <Chip
                        label={partner.tagline}
                        size="small"
                        sx={{
                          mt: 0.5,
                          bgcolor: partner.bgTint,
                          color: partner.color,
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          height: 22,
                        }}
                      />
                    </Box>
                  </Stack>

                  <Typography
                    variant="body2"
                    sx={{ color: indianPalette.cinnamon, lineHeight: 1.7, mb: 2.5, flexGrow: 1 }}
                  >
                    {partner.description}
                  </Typography>

                  <Button
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    endIcon={<OpenInNewIcon fontSize="small" />}
                    sx={{
                      alignSelf: 'flex-start',
                      borderColor: partner.color,
                      color: partner.color,
                      '&:hover': {
                        bgcolor: partner.color,
                        color: '#FFF',
                        borderColor: partner.color,
                      },
                    }}
                  >
                    Visit {partner.name}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
