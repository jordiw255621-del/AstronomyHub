import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StarField from "@/components/layout/StarField";
import { Toaster } from "sonner";
import { AuthProvider } from "@/hooks/useAuth";
import { NotificationsProvider } from "@/hooks/useNotifications";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const Home = lazy(() => import("@/pages/Home"));
const LearnQuiz = lazy(() => import("@/pages/LearnQuiz"));
const TonightSky = lazy(() => import("@/pages/TonightSky"));
const Weather = lazy(() => import("@/pages/Weather"));
const LightPollution = lazy(() => import("@/pages/LightPollution"));
const Equipment = lazy(() => import("@/pages/Equipment"));
const Journal = lazy(() => import("@/pages/Journal"));
const Settings = lazy(() => import("@/pages/Settings"));
const Login = lazy(() => import("@/pages/Login"));
const Register = lazy(() => import("@/pages/Register"));
const Feed = lazy(() => import("@/pages/Feed"));
const Profile = lazy(() => import("@/pages/Profile"));
const Friends = lazy(() => import("@/pages/Friends"));
const NerdZone = lazy(() => import("@/pages/NerdZone"));
const Notifications = lazy(() => import("@/pages/Notifications"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export default function App() {
  return (
    <AuthProvider>
      <NotificationsProvider>
        <BrowserRouter>
          <StarField />
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<div className="h-96 grid place-items-center text-muted-foreground">Loading the cosmos…</div>}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/learn" element={<LearnQuiz />} />
                  <Route path="/tonight" element={<TonightSky />} />
                  <Route path="/weather" element={<Weather />} />
                  <Route path="/light-pollution" element={<LightPollution />} />
                  <Route path="/equipment" element={<Equipment />} />
                  <Route path="/nerd" element={<NerdZone />} />
                  <Route path="/feed" element={<Feed />} />
                  <Route path="/journal" element={<Journal />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/friends" element={<ProtectedRoute><Friends /></ProtectedRoute>} />
                  <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
          <Toaster theme="dark" position="top-right" richColors closeButton />
        </BrowserRouter>
      </NotificationsProvider>
    </AuthProvider>
  );
}
