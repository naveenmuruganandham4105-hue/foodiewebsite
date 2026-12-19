import React, { useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Stack,
  TextField,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Switch,
  Paper,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ExploreIcon from '@mui/icons-material/Explore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import DishVisual, { getCategoryIcon, VegBadge } from './DishVisual';
import { CATEGORIES, FOOD_ITEMS } from '../data/foods';
import { indianPalette } from '../theme';

const PLATFORM_COLORS = {
  Swiggy: '#FC8019',
  Zomato: '#E23744',
  "McDonald's": '#DA291C',
};

const BUDGET_FILTERS = [
  { id: 'all', label: 'All Prices' },
  { id: 'under100', label: 'Under ₹100' },
  { id: '100to200', label: '₹100 – ₹200' },
  { id: 'above200', label: '₹200+' },
];

export default function FoodsSection({
  searchQuery,
  setSearchQuery,
  selectedPlatform,
  setSelectedPlatform,
  budgetFilter,
  setBudgetFilter,
  vegOnly,
  setVegOnly,
  selectedCategory,
  setSelectedCategory,
  savedIds,
  onToggleSave,
  onSelectDish,
}) {
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FOOD_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedPlatform !== 'All' && item.platform !== selectedPlatform) return false;
      if (vegOnly && !item.isVeg) return false;
      if (budgetFilter === 'under100' && item.minPrice > 100) return false;
      if (budgetFilter === '100to200' && (item.minPrice < 100 || item.minPrice > 200)) return false;
      if (budgetFilter === 'above200' && item.minPrice <= 200) return false;
      if (q) {
        const hay = `${item.name} ${item.shortDesc} ${item.platform} ${item.location} ${item.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, selectedPlatform, budgetFilter, vegOnly, selectedCategory]);

  const visibleCategories = useMemo(() => {
    return CATEGORIES.filter((cat) => {
      if (selectedCategory !== 'all' && cat.id !== selectedCategory) return false;
      return filteredItems.some((item) => item.category === cat.id);
    });
  }, [selectedCategory, filteredItems]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedPlatform !== 'All' ||
    budgetFilter !== 'all' ||
    vegOnly ||
    selectedCategory !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedPlatform('All');
    setBudgetFilter('all');
    setVegOnly(false);
    setSelectedCategory('all');
  };

  return (
    <Box
      id="foods"
      className="spice-pattern"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: indianPalette.cream,
        borderBottom: `1px solid ${indianPalette.sandBorder}`,
      }}
    >
      <Container maxWidth="xl">
        {/* Section Title */}
        <Box sx={{ textAlign: 'center', mb: 4.5 }}>
          <Typography
            variant="overline"
            sx={{ color: indianPalette.tandoori, fontWeight: 800, letterSpacing: '0.18em' }}
          >
            Handpicked Chennai Favorites
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '2rem', md: '3rem' }, color: indianPalette.espresso, mt: 0.5 }}
          >
            Foods Menu
          </Typography>
          <Box
            sx={{
              width: 72,
              height: 4,
              borderRadius: 99,
              background: `linear-gradient(90deg, ${indianPalette.saffron}, ${indianPalette.tandoori})`,
              mx: 'auto',
              mt: 1.5,
              mb: 1.5,
            }}
          />
          <Typography variant="body1" sx={{ color: indianPalette.cinnamon, maxWidth: 620, mx: 'auto' }}>
            Filter by craving, platform, budget, or vegetarian options. Click any card to inspect
            details or jump straight to Swiggy, Zomato, or McDonald&apos;s.
          </Typography>
        </Box>

        {/* Filter & Search Control Bar */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, md: 3 },
            mb: 4,
            borderRadius: 4,
            border: `1.5px solid ${indianPalette.sandBorder}`,
            bgcolor: 'rgba(255, 252, 247, 0.96)',
            boxShadow: '0 10px 28px rgba(20, 25, 55, 0.06)',
          }}
        >
          <Grid container spacing={2} alignItems="center">
            {/* Search Input */}
            <Grid size={{ xs: 12, md: 5 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search dosa, biryani, burger, Chennai area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: indianPalette.saffron }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery ? (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <ClearIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                  sx: { borderRadius: 999, bgcolor: '#FFF' },
                }}
              />
            </Grid>

            {/* Platform Chips */}
            <Grid size={{ xs: 12, md: 4.5 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {['All', 'Swiggy', 'Zomato', "McDonald's"].map((plat) => {
                  const active = selectedPlatform === plat;
                  const platColor = PLATFORM_COLORS[plat] || indianPalette.espresso;
                  return (
                    <Chip
                      key={plat}
                      label={plat}
                      clickable
                      onClick={() => setSelectedPlatform(plat)}
                      variant={active ? 'filled' : 'outlined'}
                      sx={{
                        fontWeight: 700,
                        borderColor: active ? platColor : indianPalette.sandBorder,
                        bgcolor: active ? platColor : 'transparent',
                        color: active ? '#FFF' : indianPalette.espresso,
                        '&:hover': {
                          bgcolor: active ? platColor : `${platColor}1A`,
                        },
                      }}
                    />
                  );
                })}
              </Stack>
            </Grid>

            {/* Veg Only Switch */}
            <Grid size={{ xs: 12, md: 2.5 }} sx={{ display: 'flex', justifyContent: { md: 'flex-end' } }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={vegOnly}
                    onChange={(e) => setVegOnly(e.target.checked)}
                    color="success"
                  />
                }
                label={
                  <Stack direction="row" spacing={0.7} alignItems="center">
                    <VegBadge isVeg size={15} />
                    <Typography variant="body2" sx={{ fontWeight: 700, color: indianPalette.cardamom }}>
                      Veg Only
                    </Typography>
                  </Stack>
                }
              />
            </Grid>
          </Grid>

          {/* Budget Row */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            justifyContent="space-between"
            sx={{ mt: 2, pt: 2, borderTop: `1px dashed ${indianPalette.sandBorder}` }}
          >
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
              <Typography variant="caption" sx={{ fontWeight: 700, color: indianPalette.cinnamon, mr: 0.5 }}>
                BUDGET:
              </Typography>
              {BUDGET_FILTERS.map((b) => (
                <Chip
                  key={b.id}
                  label={b.label}
                  size="small"
                  clickable
                  onClick={() => setBudgetFilter(b.id)}
                  color={budgetFilter === b.id ? 'primary' : 'default'}
                  variant={budgetFilter === b.id ? 'filled' : 'outlined'}
                />
              ))}
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center">
              <Typography variant="body2" sx={{ color: indianPalette.cinnamon, fontWeight: 600 }}>
                Showing <strong>{filteredItems.length}</strong> of {FOOD_ITEMS.length} dishes
              </Typography>
              {hasActiveFilters && (
                <Button size="small" color="secondary" onClick={resetFilters}>
                  Reset All
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>

        {/* Category Quick-Jump Pill Bar (Replaces .foodmenu) */}
        <Box
          sx={{
            display: 'flex',
            gap: 1.2,
            overflowX: 'auto',
            pb: 1.5,
            mb: 5,
            justifyContent: { xs: 'flex-start', lg: 'center' },
            '&::-webkit-scrollbar': { height: 5 },
            '&::-webkit-scrollbar-thumb': {
              bgcolor: indianPalette.sandBorder,
              borderRadius: 99,
            },
          }}
        >
          <Chip
            label="All Categories"
            clickable
            onClick={() => setSelectedCategory('all')}
            sx={{
              px: 1,
              py: 2.3,
              fontWeight: 700,
              bgcolor: selectedCategory === 'all' ? indianPalette.espresso : indianPalette.ivory,
              color: selectedCategory === 'all' ? indianPalette.turmeric : indianPalette.espresso,
              border: `1.5px solid ${
                selectedCategory === 'all' ? indianPalette.espresso : indianPalette.sandBorder
              }`,
              '&:hover': {
                bgcolor: indianPalette.espresso,
                color: indianPalette.turmeric,
              },
            }}
          />
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <Chip
                key={cat.id}
                icon={getCategoryIcon(cat.icon, {
                  fontSize: 18,
                  color: active ? '#FFF !important' : `${cat.accent} !important`,
                })}
                label={cat.label}
                clickable
                onClick={() => {
                  setSelectedCategory(cat.id);
                }}
                sx={{
                  px: 1,
                  py: 2.3,
                  fontWeight: 700,
                  bgcolor: active ? cat.accent : indianPalette.ivory,
                  color: active ? '#FFF' : indianPalette.espresso,
                  border: `1.5px solid ${active ? cat.accent : indianPalette.sandBorder}`,
                  '&:hover': {
                    bgcolor: cat.accent,
                    color: '#FFF',
                    '& .MuiChip-icon': { color: '#FFF !important' },
                  },
                }}
              />
            );
          })}
        </Box>

        {/* Empty State */}
        {visibleCategories.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              textAlign: 'center',
              py: 8,
              px: 3,
              borderRadius: 4,
              border: `1.5px dashed ${indianPalette.sandBorder}`,
              bgcolor: indianPalette.ivory,
            }}
          >
            <Typography variant="h5" sx={{ mb: 1, color: indianPalette.espresso }}>
              No matching dishes found
            </Typography>
            <Typography variant="body2" sx={{ color: indianPalette.cinnamon, mb: 3 }}>
              Try clearing your search term or switching off one of the filters.
            </Typography>
            <Button variant="contained" color="primary" onClick={resetFilters}>
              Show All Dishes
            </Button>
          </Paper>
        ) : (
          <Stack spacing={7}>
            {visibleCategories.map((cat) => {
              const items = filteredItems.filter((item) => item.category === cat.id);
              return (
                <Box
                  key={cat.id}
                  id={cat.id}
                  sx={{
                    p: { xs: 2.5, sm: 3.5, md: 4 },
                    borderRadius: 5,
                    bgcolor: cat.softBg,
                    border: `1.5px solid ${cat.accent}28`,
                  }}
                >
                  {/* Category Header Band */}
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    justifyContent="space-between"
                    sx={{ mb: 3.5 }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: 3.5,
                          bgcolor: cat.accent,
                          color: '#FFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: `0 8px 18px ${cat.accent}44`,
                        }}
                      >
                        {getCategoryIcon(cat.icon, { fontSize: 28 })}
                      </Box>
                      <Box>
                        <Typography
                          variant="h4"
                          sx={{
                            color: indianPalette.espresso,
                            fontSize: { xs: '1.6rem', md: '2rem' },
                            lineHeight: 1.15,
                          }}
                        >
                          {cat.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: indianPalette.cinnamon, fontWeight: 500, mt: 0.3 }}
                        >
                          <strong style={{ color: cat.accent }}>{cat.tamilSub}</strong> —{' '}
                          {cat.description}
                        </Typography>
                      </Box>
                    </Stack>

                    <Chip
                      label={`${items.length} curated ${items.length === 1 ? 'dish' : 'dishes'}`}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,252,247,0.9)',
                        color: cat.accent,
                        border: `1px solid ${cat.accent}44`,
                        fontWeight: 700,
                      }}
                    />
                  </Stack>

                  {/* Dish Cards Grid */}
                  <Grid container spacing={3}>
                    {items.map((dish) => {
                      const isSaved = savedIds.includes(dish.id);
                      const platColor = PLATFORM_COLORS[dish.platform] || indianPalette.saffron;
                      return (
                        <Grid key={dish.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                          <Card
                            className="dish-card"
                            sx={{
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              overflow: 'hidden',
                              transition:
                                'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-6px)',
                                borderColor: cat.accent,
                                boxShadow: '0 18px 36px rgba(20, 25, 55, 0.13)',
                              },
                            }}
                          >
                            {/* Visual Header + Overlay Badges */}
                            <Box sx={{ position: 'relative' }}>
                              <Box
                                onClick={() => onSelectDish(dish)}
                                sx={{ cursor: 'pointer' }}
                              >
                                <DishVisual item={dish} height={210} />
                              </Box>

                              {/* Top-left Veg + Tag */}
                              <Stack
                                direction="row"
                                spacing={0.8}
                                alignItems="center"
                                sx={{ position: 'absolute', top: 12, left: 12 }}
                              >
                                <VegBadge isVeg={dish.isVeg} size={18} />
                                <Chip
                                  label={dish.tag}
                                  size="small"
                                  sx={{
                                    height: 22,
                                    fontSize: '0.68rem',
                                    fontWeight: 700,
                                    bgcolor: 'rgba(20, 25, 55, 0.84)',
                                    color: indianPalette.turmeric,
                                    backdropFilter: 'blur(4px)',
                                  }}
                                />
                              </Stack>

                              {/* Top-right Save Heart */}
                              <Tooltip title={isSaved ? 'Remove from Saved' : 'Save dish'}>
                                <IconButton
                                  size="small"
                                  onClick={() => onToggleSave(dish.id)}
                                  sx={{
                                    position: 'absolute',
                                    top: 10,
                                    right: 10,
                                    bgcolor: 'rgba(255, 252, 247, 0.92)',
                                    color: isSaved ? indianPalette.tandoori : indianPalette.cinnamon,
                                    '&:hover': {
                                      bgcolor: '#FFF',
                                      color: indianPalette.tandoori,
                                    },
                                  }}
                                >
                                  {isSaved ? (
                                    <FavoriteIcon fontSize="small" />
                                  ) : (
                                    <FavoriteBorderIcon fontSize="small" />
                                  )}
                                </IconButton>
                              </Tooltip>

                              {/* Bottom-left Price Pill */}
                              <Chip
                                label={dish.priceText}
                                size="small"
                                sx={{
                                  position: 'absolute',
                                  bottom: 12,
                                  left: 12,
                                  fontWeight: 800,
                                  fontSize: '0.8rem',
                                  bgcolor: indianPalette.turmeric,
                                  color: indianPalette.espresso,
                                  boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
                                }}
                              />

                              {/* Bottom-right Platform Pill */}
                              <Chip
                                label={dish.platform}
                                size="small"
                                sx={{
                                  position: 'absolute',
                                  bottom: 12,
                                  right: 12,
                                  fontWeight: 800,
                                  fontSize: '0.72rem',
                                  bgcolor: platColor,
                                  color: '#FFF',
                                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                                }}
                              />
                            </Box>

                            <CardContent sx={{ flexGrow: 1, pb: 1, pt: 2.2 }}>
                              <Typography
                                variant="h6"
                                onClick={() => onSelectDish(dish)}
                                sx={{
                                  fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
                                  fontWeight: 700,
                                  fontSize: '1.18rem',
                                  lineHeight: 1.25,
                                  color: indianPalette.espresso,
                                  cursor: 'pointer',
                                  mb: 0.75,
                                  '&:hover': { color: cat.accent },
                                }}
                              >
                                {dish.name}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ color: indianPalette.cinnamon, lineHeight: 1.55, mb: 1.2 }}
                              >
                                {dish.shortDesc}
                              </Typography>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <LocationOnIcon sx={{ fontSize: 15, color: cat.accent }} />
                                <Typography
                                  variant="caption"
                                  sx={{ color: indianPalette.cinnamon, fontWeight: 600 }}
                                >
                                  {dish.location}
                                </Typography>
                              </Stack>
                            </CardContent>

                            <CardActions sx={{ px: 2, pb: 2.2, pt: 0.5, gap: 1 }}>
                              <Button
                                fullWidth
                                variant="contained"
                                href={dish.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                endIcon={<OpenInNewIcon fontSize="small" />}
                                sx={{
                                  bgcolor: platColor,
                                  color: '#FFF',
                                  fontSize: '0.84rem',
                                  py: 0.85,
                                  '&:hover': {
                                    bgcolor: platColor,
                                    filter: 'brightness(0.92)',
                                  },
                                }}
                              >
                                Order on {dish.platform}
                              </Button>
                              <Tooltip title="Dish Details">
                                <IconButton
                                  onClick={() => onSelectDish(dish)}
                                  sx={{
                                    border: `1.5px solid ${indianPalette.sandBorder}`,
                                    color: indianPalette.espresso,
                                    '&:hover': {
                                      borderColor: cat.accent,
                                      color: cat.accent,
                                    },
                                  }}
                                >
                                  <InfoOutlinedIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </CardActions>
                          </Card>
                        </Grid>
                      );
                    })}

                    {/* 6th Discovery Card: More on Zomato & Swiggy (Preserves original 6th card!) */}
                    <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                      <Card
                        className="espresso-pattern"
                        sx={{
                          height: '100%',
                          minHeight: 330,
                          color: '#FFFFFF',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          textAlign: 'center',
                          p: 3.5,
                          border: `2px solid ${indianPalette.saffron}66`,
                        }}
                      >
                        <Box
                          sx={{
                            width: 62,
                            height: 62,
                            borderRadius: '50%',
                            bgcolor: 'rgba(34, 211, 238, 0.16)',
                            border: `1.5px solid ${indianPalette.turmeric}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 2,
                          }}
                        >
                          <ExploreIcon sx={{ fontSize: 32, color: indianPalette.turmeric }} />
                        </Box>
                        <Typography
                          variant="h5"
                          sx={{ color: indianPalette.turmeric, mb: 1 }}
                        >
                          More {cat.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: 'rgba(255,248,238,0.8)', mb: 3, lineHeight: 1.6 }}
                        >
                          Explore dozens of additional affordable {cat.label.toLowerCase()} spots
                          across Chennai directly on Zomato or Swiggy.
                        </Typography>
                        <Stack spacing={1.2} sx={{ width: '100%', maxWidth: 220 }}>
                          <Button
                            fullWidth
                            variant="contained"
                            href={cat.zomatoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            endIcon={<OpenInNewIcon fontSize="small" />}
                            sx={{ bgcolor: '#E23744', '&:hover': { bgcolor: '#c82b37' } }}
                          >
                            Browse Zomato
                          </Button>
                          <Button
                            fullWidth
                            variant="contained"
                            href={cat.swiggyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            endIcon={<OpenInNewIcon fontSize="small" />}
                            sx={{ bgcolor: '#FC8019', '&:hover': { bgcolor: '#e06e10' } }}
                          >
                            Browse Swiggy
                          </Button>
                        </Stack>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              );
            })}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
