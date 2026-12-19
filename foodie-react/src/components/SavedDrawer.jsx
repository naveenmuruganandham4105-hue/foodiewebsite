import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Stack,
  Button,
  Paper,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { FOOD_ITEMS } from '../data/foods';
import { indianPalette } from '../theme';
import { VegBadge } from './DishVisual';

export default function SavedDrawer({ open, onClose, savedIds, onRemove, onClearAll }) {
  const savedDishes = FOOD_ITEMS.filter((item) => savedIds.includes(item.id));
  const estTotal = savedDishes.reduce((sum, item) => sum + item.minPrice, 0);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 390 },
          bgcolor: indianPalette.cream,
          borderLeft: `3px solid ${indianPalette.saffron}`,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Box
        sx={{
          p: 2.5,
          bgcolor: indianPalette.espresso,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Stack direction="row" spacing={1.2} alignItems="center">
          <FavoriteIcon sx={{ color: indianPalette.turmeric }} />
          <Box>
            <Typography variant="h6" sx={{ fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif' }}>
              Saved Picks
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,248,238,0.72)' }}>
              {savedDishes.length} dish{savedDishes.length === 1 ? '' : 'es'} bookmarked locally
            </Typography>
          </Box>
        </Stack>
        <IconButton onClick={onClose} sx={{ color: '#FFFFFF' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2.2 }}>
        {savedDishes.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8, px: 2 }}>
            <FavoriteIcon sx={{ fontSize: 48, color: indianPalette.sandBorder, mb: 1.5 }} />
            <Typography variant="h6" sx={{ color: indianPalette.espresso, mb: 1 }}>
              No saved dishes yet
            </Typography>
            <Typography variant="body2" sx={{ color: indianPalette.cinnamon }}>
              Tap the heart icon on any biryani, dosa, burger, or milkshake to bookmark your
              budget favorites here.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={1.6}>
            {savedDishes.map((dish) => (
              <Paper
                key={dish.id}
                elevation={0}
                sx={{
                  p: 1.6,
                  borderRadius: 3,
                  border: `1px solid ${indianPalette.sandBorder}`,
                  bgcolor: indianPalette.ivory,
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  {dish.image && (
                    <Box
                      component="img"
                      src={dish.image}
                      alt={dish.name}
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.4 }}>
                      <VegBadge isVeg={dish.isVeg} size={14} />
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, color: indianPalette.espresso }}
                        noWrap
                      >
                        {dish.name}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mb: 0.8 }}>
                      <Chip
                        label={dish.priceText}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          bgcolor: indianPalette.sand,
                        }}
                      />
                      <Typography variant="caption" sx={{ color: indianPalette.cinnamon }}>
                        {dish.platform}
                      </Typography>
                    </Stack>
                    <Button
                      size="small"
                      href={dish.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<OpenInNewIcon sx={{ fontSize: 13 }} />}
                      sx={{ px: 0, py: 0, fontSize: '0.75rem', color: indianPalette.tandoori }}
                    >
                      Open on {dish.platform}
                    </Button>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() => onRemove(dish.id)}
                    sx={{ color: indianPalette.cinnamon, '&:hover': { color: indianPalette.tandoori } }}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Paper>
            ))}
          </Stack>
        )}
      </Box>

      {savedDishes.length > 0 && (
        <>
          <Divider />
          <Box sx={{ p: 2.2, bgcolor: indianPalette.ivory }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
              <Typography variant="body2" sx={{ color: indianPalette.cinnamon, fontWeight: 600 }}>
                Estimated Total (starting prices)
              </Typography>
              <Typography variant="h6" sx={{ color: indianPalette.tandoori, fontWeight: 800 }}>
                ₹{estTotal}
              </Typography>
            </Stack>
            <Button
              fullWidth
              variant="outlined"
              color="secondary"
              startIcon={<DeleteOutlineIcon />}
              onClick={onClearAll}
            >
              Clear Saved Picks
            </Button>
          </Box>
        </>
      )}
    </Drawer>
  );
}
