import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Eg from './Views/Eg';
import AplicationContext from './Context/AplicationContext';

function App() {
  return (
    <AplicationContext>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Eg />} />
        </Routes>
      </BrowserRouter>
    </AplicationContext>
  );
}

export default App;
