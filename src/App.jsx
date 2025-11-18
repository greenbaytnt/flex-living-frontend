import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ReviewProvider } from './contexts/ReviewContext';
import theme from './theme';

// Layouts
import MainLayout from './layouts/MainLayout';

// Pages
import Dashboard from './pages/Dashboard';
import PropertyDetail from './pages/PropertyDetail';
import PublicPropertyPage from './pages/PublicPropertyPage';
import Analytics from './pages/Analytics';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ReviewProvider>
        <Router>
          <Routes>
            {/* Manager Dashboard Routes */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="property/:listingName" element={<PropertyDetail />} />
              <Route path="analytics" element={<Analytics />} />
            </Route>

            {/* Public Property Page Route */}
            <Route path="/property-public/:listingName" element={<PublicPropertyPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </ReviewProvider>
    </ThemeProvider>
  );
}

export default App;
