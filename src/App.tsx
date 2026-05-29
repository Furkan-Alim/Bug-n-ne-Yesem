import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { WizardProvider } from "./context/WizardContext";
import { FOODS } from "./data/foods";
import { HomePage } from "./pages/HomePage";
import { WizardPage } from "./pages/WizardPage";
import { ResultsPage } from "./pages/ResultsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { StatisticsPage } from "./pages/StatisticsPage";
import { LoginPage } from "./pages/LoginPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { ProtectedRoute } from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FavoritesProvider allFoods={FOODS}>
          <WizardProvider>
            <Routes>
              <Route path="/giris" element={<LoginPage />} />
              <Route path="/sifre-yenile" element={<ResetPasswordPage />} />
              <Route path="/" element={<HomePage />} />
              <Route
                path="/basla"
                element={
                  <ProtectedRoute>
                    <WizardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/sonuc"
                element={
                  <ProtectedRoute>
                    <ResultsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/favoriler"
                element={
                  <ProtectedRoute>
                    <FavoritesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/istatistikler"
                element={
                  <ProtectedRoute>
                    <StatisticsPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </WizardProvider>
        </FavoritesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
