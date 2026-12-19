import React, { useState, useEffect } from 'react';
import { Box, Fab, Zoom } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FoodsSection from './components/FoodsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DishDetailDialog from './components/DishDetailDialog';
import SavedDrawer from './components/SavedDrawer';
import { NAV_ITEMS } from './data/foods';

const STORAGE_KEY = 'foodie_saved_dishes_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeDish, setActiveDish] = useState(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExploreDeals = () => {
    setBudgetFilter('under100');
    setSelectedCategory('all');
    const el = document.getElementById('foods');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        activeSection={activeSection}
      />

      <Box component="main" sx={{ flexGrow: 1 }}>
        <HeroSection onExploreDeals={handleExploreDeals} />
        <AboutSection />
        <FoodsSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedPlatform={selectedPlatform}
          setSelectedPlatform={setSelectedPlatform}
          budgetFilter={budgetFilter}
          setBudgetFilter={setBudgetFilter}
          vegOnly={vegOnly}
          setVegOnly={setVegOnly}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectDish={(dish) => setActiveDish(dish)}
        />
        <ContactSection />
      </Box>

      <Footer />

      <DishDetailDialog
        dish={activeDish}
        open={Boolean(activeDish)}
        onClose={() => setActiveDish(null)}
        isSaved={activeDish ? savedIds.includes(activeDish.id) : false}
        onToggleSave={handleToggleSave}
      />

      <SavedDrawer
        open={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedIds={savedIds}
        onRemove={(id) => setSavedIds((prev) => prev.filter((item) => item !== id))}
        onClearAll={() => setSavedIds([])}
      />

      <Zoom in={showTop}>
        <Fab
          color="primary"
          size="medium"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            background: 'linear-gradient(135deg, #FF2E63 0%, #F59E0B 50%, #0EA5E9 100%)',
            color: '#FFFFFF',
            boxShadow: '0 8px 22px rgba(20, 25, 55, 0.25)',
            '&:hover': {
              filter: 'brightness(0.95)',
            },
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Zoom>
    </Box>
  );
}
