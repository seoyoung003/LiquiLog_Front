import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css'
import { StoreCodeInput } from './pages/StoreCodeInput';

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StoreCodeInput />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
