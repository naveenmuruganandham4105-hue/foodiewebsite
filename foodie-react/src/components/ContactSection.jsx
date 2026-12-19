import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Snackbar,
  Alert,
  Avatar,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import SendIcon from '@mui/icons-material/Send';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { indianPalette } from '../theme';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', dish: '', area: '', notes: '' });
  const [toastOpen, setToastOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.dish.trim()) return;
    setToastOpen(true);
    setForm({ name: '', dish: '', area: '', notes: '' });
  };

  return (
    <Box
      id="contactus"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: indianPalette.ivory,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: indianPalette.saffron, fontWeight: 800, letterSpacing: '0.18em' }}
          >
            Get In Touch
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '2rem', md: '2.9rem' }, color: indianPalette.espresso, mt: 0.5 }}
          >
            Contact Us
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

        <Grid container spacing={4} alignItems="stretch">
          {/* Contact Info Panel */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Card
              className="espresso-pattern"
              sx={{
                height: '100%',
                color: '#FFFFFF',
                p: { xs: 3, sm: 4 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: `2px solid ${indianPalette.saffron}55`,
              }}
            >
              <Box>
                <Typography variant="h4" sx={{ color: indianPalette.turmeric, mb: 1.5 }}>
                  Know a hidden budget gem?
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'rgba(255,248,238,0.82)', lineHeight: 1.7, mb: 4 }}
                >
                  Help Chennai food lovers discover great taste at fair prices. Reach out to share
                  a restaurant, meal deal, or feedback.
                </Typography>

                <Stack spacing={2.5}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: indianPalette.saffron, color: indianPalette.espresso }}>
                      <LocationOnIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ color: indianPalette.turmeric, fontWeight: 700 }}>
                        LOCATION
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        Chennai, India
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: indianPalette.tandoori, color: '#FFF' }}>
                      <EmailIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ color: indianPalette.turmeric, fontWeight: 700 }}>
                        EMAIL
                      </Typography>
                      <Typography
                        component="a"
                        href="mailto:Foodie2026@gmail.com"
                        variant="body1"
                        sx={{
                          fontWeight: 600,
                          color: '#FFFFFF',
                          textDecoration: 'none',
                          display: 'block',
                          '&:hover': { color: indianPalette.turmeric },
                        }}
                      >
                        Foodie2026@gmail.com
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: indianPalette.cardamom, color: '#FFF' }}>
                      <AccessTimeIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ color: indianPalette.turmeric, fontWeight: 700 }}>
                        CURATION FOCUS
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        Daily Tiffin, Meals &amp; Late-Night Eats
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Box>

              <Box
                sx={{
                  mt: 4,
                  pt: 2.5,
                  borderTop: '1px solid rgba(245,158,11,0.28)',
                }}
              >
                <Typography variant="caption" sx={{ color: 'rgba(255,248,238,0.68)' }}>
                  Frontend-only React + MUI demo — form submissions trigger an instant local
                  confirmation.
                </Typography>
              </Box>
            </Card>
          </Grid>

          {/* Suggest a Dish Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                border: `1.5px solid ${indianPalette.sandBorder}`,
                bgcolor: indianPalette.cream,
              }}
            >
              <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                <Typography variant="h5" sx={{ color: indianPalette.espresso, mb: 0.5 }}>
                  Suggest a Budget Dish
                </Typography>
                <Typography variant="body2" sx={{ color: indianPalette.cinnamon, mb: 3 }}>
                  Found a tasty ₹50 biryani or great tiffin stall in Chennai? Drop a recommendation!
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                  <Grid container spacing={2.2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Your Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Naveen"
                        sx={{ bgcolor: '#FFF', borderRadius: 2 }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Area in Chennai"
                        value={form.area}
                        onChange={(e) => setForm({ ...form, area: e.target.value })}
                        placeholder="e.g., Anna Nagar, Egmore"
                        sx={{ bgcolor: '#FFF', borderRadius: 2 }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        required
                        label="Dish & Restaurant Name"
                        value={form.dish}
                        onChange={(e) => setForm({ ...form, dish: e.target.value })}
                        placeholder="e.g., Sambar Idly at Hotel Saravana — ₹45"
                        sx={{ bgcolor: '#FFF', borderRadius: 2 }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Why do you love it?"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Portion size, platform link, or best time to order..."
                        sx={{ bgcolor: '#FFF', borderRadius: 2 }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        size="large"
                        endIcon={<SendIcon />}
                        sx={{ px: 4 }}
                      >
                        Send Suggestion
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={toastOpen}
        autoHideDuration={4000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity="success"
          variant="filled"
          sx={{ borderRadius: 99, fontWeight: 600 }}
        >
          Nandri! Your food suggestion has been noted locally.
        </Alert>
      </Snackbar>
    </Box>
  );
}
