/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TimelinePage from './pages/TimelinePage';
import ToursPage from './pages/ToursPage';
import VarietyPage from './pages/VarietyPage';
import MessagesPage from './pages/MessagesPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-accent/20">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/variety" element={<VarietyPage />} />
          <Route path="/messages" element={<MessagesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
