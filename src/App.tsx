
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from '../src/pages/Home.tsx';
import Alphabet from '../src/pages/Alphabet.tsx';
import Animals from "../src/pages/Animals.tsx"
import Colours from '../src/pages/Colours.tsx';
import Drinks from '../src/pages/Drinks.tsx';
import FoodVocab from '../src/pages/Food/FoodVocab';
import Hobbies from '../src/pages/Hobbies.tsx';
import Months from '../src/pages/Months.tsx';
import Numbers from '../src/pages/Numbers.tsx';
import Occupations from "../src/pages/Occupations.tsx";
import People from "../src/pages/People";
import Time from "../src/pages/Time.tsx";
import Transport from "../src/pages/Transport.tsx";
import Weather from "../src/pages/Weather.tsx";

import bread from './data/food/bread.json';
import HandS from './data/food/HandS.json';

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
          <Route path="/food/bread" element={<FoodVocab foods={bread} />} />
          <Route path="/food/herbspice" element={<FoodVocab foods={HandS} />} />
          <Route path="/hobbies" element={<Hobbies />} />
          <Route path="/months" element={<Months />} />
          <Route path="/numbers" element={<Numbers />} />
          <Route path="/occupations" element={<Occupations />} />
          <Route path="/people" element={<People />} />
          <Route path="/time" element={<Time />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/weather" element={<Weather />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
