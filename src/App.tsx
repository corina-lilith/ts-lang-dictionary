
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from '../src/pages/Home.tsx';
import Animals from "../src/pages/Animals.tsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/animals" element={<Animals />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
