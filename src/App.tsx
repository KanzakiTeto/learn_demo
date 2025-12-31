import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';

import SpeakingHome from './pages/Speaking/SpeakingHome';
import SpeakingSession from './pages/Speaking/SpeakingSession';
import VocabHome from './pages/Vocab/VocabHome';
import VocabSession from './pages/Vocab/VocabSession';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/speaking" element={<SpeakingHome />} />
          <Route path="/speaking/session/:part" element={<SpeakingSession />} />
          <Route path="/vocab" element={<VocabHome />} />
          <Route path="/vocab/:topicId" element={<VocabSession />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
