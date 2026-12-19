import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  Chip,
  Stack,
  IconButton,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import DishVisual, { VegBadge } from './DishVisual';
import { indianPalette } from '../theme';

const PLATFORM_COLORS = {
  Swiggy: '#FC8019',
  Zomato: '#E23744',
  "McDonald's": '#DA291C',
};

export default function DishDetailDialog({ dish, open, onClose, isSaved, onToggleSave }) {
  if (!dish) return null;
  const platColor = PLATFORM_COLORS[dish.platform] || indianPalette.saffron;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 5,
          overflow: 'hidden',
          bgcolor: indianPalette.ivory,
          border: `1.5px solid ${indianPalette.sandBorder}`,
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <DishVisual item={dish} height={260} />
        <IconButton
          onClick={onClose}
          aria-label="Close details"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            bgcolor: 'rgba(20, 25, 55, 0.72)',
            color: '#FFFFFF',
            '&:hover': { bgcolor: indianPalette.espresso },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 3.2 }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
          <VegBadge isVeg={dish.isVeg} size={18} />
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: dish.isVeg ? indianPalette.cardamom : indianPalette.tandoori,
            }}
          >
            {dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          </Typography>
          <Chip
            label={dish.tag}
            size="small"
            sx={{
              bgcolor: indianPalette.sand,
              color: indianPalette.espresso,
              fontWeight: 700,
            }}
          />
          <Chip
            label={dish.platform}
            size="small"
            sx={{
              bgcolor: platColor,
              color: '#FFF',
              fontWeight: 700,
            }}
          />
        </Stack>

        <Typography
          variant="h4"
          sx={{ color: indianPalette.espresso, mb: 1, fontSize: { xs: '1.6rem', sm: '1.9rem' } }}
        >
          {dish.name}
        </Typography>

        <Typography variant="body1" sx={{ color: indianPalette.cinnamon, lineHeight: 1.7, mb: 2 }}>
          {dish.shortDesc}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={1.2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <LocalOfferIcon sx={{ color: indianPalette.saffron, fontSize: 20 }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              Price Range:{' '}
              <Box component="span" sx={{ color: indianPalette.tandoori }}>
                {dish.priceText}
              </Box>
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <LocationOnIcon sx={{ color: indianPalette.tandoori, fontSize: 20 }} />
            <Typography variant="body2" sx={{ fontWeight: 600, color: indianPalette.cinnamon }}>
              Availability: {dish.location}
            </Typography>
          </Stack>
        </Stack>

        <Box
          sx={{
            mt: 2.5,
            p: 1.6,
            borderRadius: 2.5,
            bgcolor: '#F0F9FF',
            border: `1px solid ${indianPalette.sandBorder}`,
          }}
        >
          <Typography variant="caption" sx={{ color: indianPalette.cinnamon, lineHeight: 1.5 }}>
            <strong>Foodie Tip:</strong> Prices shown are curated estimates from our original
            Chennai food guide. Actual delivery charges and restaurant offers may vary on{' '}
            {dish.platform}.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3.2, pb: 3, gap: 1.2 }}>
        <Button
          variant="outlined"
          color="secondary"
          startIcon={isSaved ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          onClick={() => onToggleSave(dish.id)}
        >
          {isSaved ? 'Saved' : 'Save Dish'}
        </Button>
        <Button
          variant="contained"
          href={dish.url}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<OpenInNewIcon fontSize="small" />}
          sx={{
            bgcolor: platColor,
            '&:hover': { bgcolor: platColor, filter: 'brightness(0.92)' },
            ml: 'auto',
          }}
        >
          Order on {dish.platform}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
