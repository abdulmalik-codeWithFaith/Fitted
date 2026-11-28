import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import GeneratePage from "./pages/GeneratePage";
import LandingPage from "./pages/LandingPage";
import ResultsPage from "./pages/ResultsPage";
import SignInPage from "./pages/SignInPage";
import UpdatePage from "./pages/UpdatePage";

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
          <Route path="/results/:id" element={<ResultsPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}