import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import GeneratePage from "./pages/GeneratePage";
import LandingPage from "./pages/LandingPage";
import { UpdatePage } from "./pages/PlaceholderPages";
import ResultsPage from "./pages/ResultsPage";
import SignInPage from "./pages/SignInPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/generate" element={<GeneratePage />} />
          <Route path="/update" element={<UpdatePage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}