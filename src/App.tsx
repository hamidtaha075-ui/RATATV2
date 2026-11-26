import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Live from './pages/Live';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Countries from './pages/Countries';
import CountryDetail from './pages/CountryDetail';
import Languages from './pages/Languages';
import Genres from './pages/Genres';
import Favorites from './pages/Favorites';
import Recent from './pages/Recent';
import Search from './pages/Search';
import Settings from './pages/Settings';
import ChannelDetail from './pages/ChannelDetail';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/live" element={<Live />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/series" element={<Series />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/countries/:code" element={<CountryDetail />} />
        <Route path="/languages" element={<Languages />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/recent" element={<Recent />} />
        <Route path="/search" element={<Search />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/channel/:id" element={<ChannelDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}