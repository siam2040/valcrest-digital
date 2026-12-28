import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Cursor from "./components/fx/Cursor";
import Preloader from "./components/fx/Preloader";
import SmoothScroll from "./components/fx/SmoothScroll";
import { TransitionProvider } from "./components/fx/Transition";
import WaterOverlay from "./components/fx/WaterOverlay";
import Nav from "./components/layout/Nav";
import FloatingWhatsApp from "./components/layout/FloatingWhatsApp";
import { Toaster } from "./components/ui/sonner";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cookies from "./pages/Cookies";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Project from "./pages/Project";
import Services from "./pages/Services";
import Terms from "./pages/Terms";
import Work from "./pages/Work";

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <SmoothScroll>
            <TransitionProvider>
              <Nav />
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/work" component={Work} />
                <Route path="/portfolio" component={Work} />
                <Route path="/work/:slug" component={Project} />
                <Route path="/services" component={Services} />
                <Route path="/about" component={About} />
                <Route path="/contact" component={Contact} />
                <Route path="/privacy" component={Privacy} />
                <Route path="/terms" component={Terms} />
                <Route path="/cookies" component={Cookies} />
                <Route component={NotFound} />
              </Switch>
            </TransitionProvider>
            <FloatingWhatsApp />
            <WaterOverlay />
            <Cursor />
            <Preloader />
            <Toaster position="bottom-center" />
          </SmoothScroll>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
