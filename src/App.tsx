import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import Home from "./pages/Index";
import About from "./pages/About";
import Membership from "./pages/Membership";
import PolicyHub from "./pages/PolicyHub";
import Media from "./pages/Media";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const isDev = import.meta.env.DEV;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="relative min-h-screen">
          <Toaster />
          <Sonner />

          {isDev && (
            <div
              style={{
                position: "fixed",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                opacity: 0.5,
                textAlign: "center",
                pointerEvents: "none",
                zIndex: 9999,
                userSelect: "none",
              }}
            >
              <div
                style={{
                  fontSize: "130px",
                  fontWeight: "500",
                  letterSpacing: "4px",
                  marginBottom: "10px",
                }}
              >
                FOR PREVIEW ONLY
              </div>

              <div
                style={{
                  fontSize: "90px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                }}
              >
                Veroma Media
              </div>

              <div
                style={{
                  fontSize: "80px",
                  fontWeight: "500",
                  letterSpacing: "3px",
                  marginTop: "10px",
                }}
              >
                Private Limited
              </div>
            </div>
          )}

          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/membership" element={<Membership />} />
                <Route path="/policy-hub" element={<PolicyHub />} />
                <Route path="/media" element={<Media />} />
                <Route path="/contact" element={<Contact />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;