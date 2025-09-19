import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SymptomPage from "./pages/SymptomPage";
import DoctorPage from "./pages/DoctorPage";
import DoctorDetailPage from "./pages/DoctorDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/symptoms" element={<SymptomPage />} />
        <Route path="/doctors" element={<DoctorPage />} />
        <Route path="/doctor/:id" element={<DoctorDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
