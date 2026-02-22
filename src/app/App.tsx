import { BrowserRouter, Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CountriesPage } from './components/CountriesPage';
import { CountryProfilePage } from './components/CountryProfilePage';
import { ComparePage } from './components/ComparePage';
import { InvestmentPage } from './components/InvestmentPage';
import { AncestryPage } from './components/AncestryPage';
import { AboutPage } from './components/AboutPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/countries" element={<CountriesPage />} />
            <Route path="/country/:id" element={<CountryProfilePage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/investment" element={<InvestmentPage />} />
            <Route path="/ancestry" element={<AncestryPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
