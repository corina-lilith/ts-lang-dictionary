
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from '../src/pages/Home.tsx';
import Alphabet from '../src/pages/Alphabet.tsx';
import Animals from "../src/pages/Animals.tsx"
import Colours from '../src/pages/Colours.tsx';
import Drinks from '../src/pages/Drinks.tsx';
import Occupations from "../src/pages/Occupations.tsx"
import Time from "../src/pages/Time.tsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/alphabet" element={<Alphabet />} />
          <Route path="/animals" element={<Animals />} />
          <Route path="/colours" element={<Colours />} />
          <Route path="/drinks" element={<Drinks />} />
          <Route path="/occupations" element={<Occupations />} />
          <Route path="/time" element={<Time />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
