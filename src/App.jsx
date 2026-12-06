import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ChildPage from "./pages/ChildPage.jsx";
import VaccinationsPage from "./pages/VaccinationsPage.jsx";
import GrowthPage from "./pages/GrowthPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="child" element={<ChildPage />} />
        <Route path="vaccinations" element={<VaccinationsPage />} />
        <Route path="growth" element={<GrowthPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
