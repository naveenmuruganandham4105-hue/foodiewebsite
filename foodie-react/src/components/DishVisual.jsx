import React from 'react';
import { Box, Typography } from '@mui/material';
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import LocalPizzaIcon from '@mui/icons-material/LocalPizza';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import RiceBowlIcon from '@mui/icons-material/RiceBowl';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import EcoIcon from '@mui/icons-material/Spa';

export function getCategoryIcon(iconKey, sx = {}) {
  switch (iconKey) {
    case 'biryani':
      return <RiceBowlIcon sx={sx} />;
    case 'burger':
      return <LunchDiningIcon sx={sx} />;
    case 'pizza':
      return <LocalPizzaIcon sx={sx} />;
    case 'veg':
      return <EcoIcon sx={sx} />;
    case 'fries':
      return <FastfoodIcon sx={sx} />;
    case 'juice':
      return <LocalBarIcon sx={sx} />;
    case 'tiffin':
      return <RestaurantIcon sx={sx} />;
    default:
      return <RestaurantIcon sx={sx} />;
  }
}

export function VegBadge({ isVeg, size = 16 }) {
  const color = isVeg ? '#059669' : '#E11D48';
  return (
    <Box
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      sx={{
        width: size,
        height: size,
        border: `2px solid ${color}`,
        borderRadius: '4px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'rgba(255, 252, 247, 0.96)',
        flexShrink: 0,
      }}
    >
      {isVeg ? (
        <Box
          sx={{
            width: Math.round(size * 0.45),
            height: Math.round(size * 0.45),
            borderRadius: '50%',
            bgcolor: color,
          }}
        />
      ) : (
        <Box
          sx={{
            width: 0,
            height: 0,
            borderLeft: `${Math.round(size * 0.27)}px solid transparent`,
            borderRight: `${Math.round(size * 0.27)}px solid transparent`,
            borderBottom: `${Math.round(size * 0.46)}px solid ${color}`,
          }}
        />
      )}
    </Box>
  );
}

export default function DishVisual({ item, height = 210 }) {
  if (item.image) {
    return (
      <Box
        sx={{
          position: 'relative',
          height,
          width: '100%',
          overflow: 'hidden',
          bgcolor: '#141937',
        }}
      >
        <Box
          component="img"
          src={item.image}
          alt={item.name}
          loading="lazy"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            '.dish-card:hover &': {
              transform: 'scale(1.07)',
            },
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20,25,55,0.18) 0%, rgba(20,25,55,0) 45%, rgba(20,25,55,0.5) 100%)',
            pointerEvents: 'none',
          }}
        />
      </Box>
    );
  }

  const art = item.art || {
    icon: 'tiffin',
    c1: '#D97706',
    c2: '#7C2D12',
    label: item.tag || 'Indian Special',
  };

  return (
    <Box
      sx={{
        position: 'relative',
        height,
        width: '100%',
        overflow: 'hidden',
        background: `radial-gradient(circle at 28% 22%, ${art.c1} 0%, ${art.c2} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        px: 2,
      }}
    >
      {/* Decorative mandala concentric rings */}
      <Box
        sx={{
          position: 'absolute',
          width: 190,
          height: 190,
          borderRadius: '50%',
          border: '1.5px dashed rgba(255, 248, 238, 0.28)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 142,
          height: 142,
          borderRadius: '50%',
          border: '1px solid rgba(255, 248, 238, 0.22)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: 68,
          height: 68,
          borderRadius: '50%',
          bgcolor: 'rgba(255, 248, 238, 0.16)',
          backdropFilter: 'blur(4px)',
          border: '1.5px solid rgba(255, 248, 238, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 1.5,
          transition: 'transform 0.35s ease',
          '.dish-card:hover &': {
            transform: 'scale(1.1) rotate(-4deg)',
          },
        }}
      >
        {getCategoryIcon(art.icon, { fontSize: 34, color: '#FFFFFF' })}
      </Box>
      <Typography
        variant="subtitle2"
        sx={{
          position: 'relative',
          zIndex: 1,
          fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
          fontWeight: 700,
          fontSize: '1.05rem',
          letterSpacing: '0.02em',
          textAlign: 'center',
          textShadow: '0 2px 8px rgba(0,0,0,0.28)',
        }}
      >
        {art.label}
      </Typography>
      <Typography
        variant="caption"
        sx={{
          position: 'relative',
          zIndex: 1,
          opacity: 0.78,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontSize: '0.62rem',
          mt: 0.35,
        }}
      >
        Curated Menu Pick
      </Typography>
    </Box>
  );
}
