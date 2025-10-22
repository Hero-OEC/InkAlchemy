import React from "react";
import { Route, Router } from "wouter";
import { AuthProvider, useAuth } from "./contexts/auth-context";

// Supabase Setup Check
function SupabaseSetupCheck({ children }: { children: React.ReactNode }) {
  const [url, setUrl] = React.useState('');
  const [anonKey, setAnonKey] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  
  // Check if configured from env vars or localStorage
  const envUrl = "https://nkmtcxeahydditymadlw.supabase.co" || 'https://placeholder.supabase.co';
  const envKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5rbXRjeGVhaHlkZGl0eW1hZGx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzNTg5NDEsImV4cCI6MjA2ODkzNDk0MX0.Pj3LuJkY_lREQiwnSb3-kaabPyNXouAp8LZfjg5s3r0" || 'placeholder-key';
  const storageUrl = typeof window !== 'undefined' ? localStorage.getItem('VITE_SUPABASE_URL') : null;
  const storageKey = typeof window !== 'undefined' ? localStorage.getItem('VITE_SUPABASE_ANON_KEY') : null;
  
  const finalUrl = storageUrl || envUrl;
  const finalKey = storageKey || envKey;
  
  const isConfigured = finalUrl !== 'https://placeholder.supabase.co' && finalKey !== 'placeholder-key';
  
  // Allow access to /input page even if not configured
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const isInputPage = currentPath === '/input';
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Save to localStorage
    localStorage.setItem('VITE_SUPABASE_URL', url);
    localStorage.setItem('VITE_SUPABASE_ANON_KEY', anonKey);
    
    // Reload the page to reinitialize Supabase client
    window.location.reload();
  };
  
  if (!isConfigured && !isInputPage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-brand-100">
        <div className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-brand-900 mb-2">Setup Required</h1>
            <p className="text-brand-600">InkAlchemy needs to be connected to Supabase to work properly.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="supabase-url" className="block text-sm font-medium text-brand-900 mb-1">
                Supabase URL
              </label>
              <input
                id="supabase-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://your-project.supabase.co"
                className="w-full px-3 py-2 border border-brand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
                data-testid="input-supabase-url"
              />
            </div>
            
            <div>
              <label htmlFor="supabase-anon-key" className="block text-sm font-medium text-brand-900 mb-1">
                Supabase Anon Key
              </label>
              <input
                id="supabase-anon-key"
                type="text"
                value={anonKey}
                onChange={(e) => setAnonKey(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                className="w-full px-3 py-2 border border-brand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                required
                data-testid="input-supabase-anon-key"
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit-setup"
            >
              {isSubmitting ? 'Saving...' : 'Save & Continue'}
            </button>
          </form>
          
          <div className="mt-6 pt-6 border-t border-brand-200">
            <p className="text-xs text-brand-600 text-center mb-2">
              Or visit <a href="/input" className="text-brand-600 underline font-medium">/input</a> page anytime to configure Supabase
            </p>
            <p className="text-xs text-brand-600 text-center mb-2 mt-3">
              Don't have a Supabase project?
            </p>
            <ol className="text-xs text-brand-700 space-y-1">
              <li>1. Create a free project at <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">supabase.com</a></li>
              <li>2. Get your credentials from Settings → API</li>
              <li>3. Enter them above or at <a href="/input" className="text-brand-600 underline">/input</a></li>
            </ol>
          </div>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
}

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center p-8">
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            <p className="text-muted-foreground mb-4">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded"
            >
              Try again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import ForgotPassword from "./pages/forgot-password";
import ResetPassword from "./pages/reset-password";
import SupabaseInput from "./pages/supabase-input";
import Welcome from "./pages/welcome";
import Dashboard from "./pages/dashboard";
import Characters from "./pages/characters";
import CharacterDetails from "./pages/character-details";
import EditCharacter from "./pages/edit-character";
import CreateCharacter from "./pages/create-character";
import Locations from "./pages/locations";
import LocationDetails from "./pages/location-details";
import CreateLocation from "./pages/create-location";
import EditLocation from "./pages/edit-location";
import Timeline from "./pages/timeline";
import EventDetails from "./pages/event-details";
import EventForm from "./pages/event-form";
import MagicSystems from "./pages/magic-systems";
import MagicSystemDetails from "./pages/magic-system-details";
import CreateMagicSystem from "./pages/create-magic-system";
import EditMagicSystem from "./pages/edit-magic-system";
import SpellDetails from "./pages/spell-details";
import SpellEdit from "./pages/spell-edit";
import SpellCreate from "./pages/spell-create";
import Lore from "./pages/lore";
import LoreDetails from "./pages/lore-details";
import CreateLore from "./pages/create-lore";
import EditLore from "./pages/edit-lore";
import Notes from "./pages/notes";
import NoteDetails from "./pages/note-details";
import CreateNote from "./pages/create-note";
import EditNote from "./pages/edit-note";
import ComponentsShowcase from "./pages/components-showcase";
import RaceDetails from "./pages/race-details";
import CreateRace from "./pages/create-race";
import EditRace from "./pages/edit-race";
import EmailPreview from "./pages/email-preview";
import UserProfile from "./pages/user-profile";
import EditProfile from "./pages/edit-profile";
import NotFound from "./pages/not-found";

// Protected Route wrapper
function ProtectedRoute({ component: Component }: { component: React.ComponentType<any> }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return <Component />;
}

function AppRoutes() {
  return (
    <Router>
      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/reset-password" component={ResetPassword} />
      <Route path="/input" component={SupabaseInput} />
      <Route path="/" component={() => <ProtectedRoute component={Welcome} />} />
      <Route path="/projects/:projectId/dashboard" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/projects/:projectId/characters" component={() => <ProtectedRoute component={Characters} />} />
      <Route path="/projects/:projectId/characters/new" component={() => <ProtectedRoute component={CreateCharacter} />} />
      <Route path="/projects/:projectId/characters/:characterId/edit" component={() => <ProtectedRoute component={EditCharacter} />} />
      <Route path="/projects/:projectId/characters/:characterId" component={() => <ProtectedRoute component={CharacterDetails} />} />
      <Route path="/projects/:projectId/locations" component={() => <ProtectedRoute component={Locations} />} />
      <Route path="/projects/:projectId/locations/new" component={() => <ProtectedRoute component={CreateLocation} />} />
      <Route path="/projects/:projectId/locations/:locationId/edit" component={() => <ProtectedRoute component={EditLocation} />} />
      <Route path="/projects/:projectId/locations/:locationId" component={() => <ProtectedRoute component={LocationDetails} />} />
      <Route path="/projects/:projectId/timeline" component={() => <ProtectedRoute component={Timeline} />} />
      <Route path="/projects/:projectId/events/:eventId" component={() => <ProtectedRoute component={EventDetails} />} />
      <Route path="/projects/:projectId/events/:eventId/edit" component={() => <ProtectedRoute component={EventForm} />} />
      <Route path="/projects/:projectId/timeline/new-event" component={() => <ProtectedRoute component={EventForm} />} />
      <Route path="/projects/:projectId/magic-systems" component={() => <ProtectedRoute component={MagicSystems} />} />
      <Route path="/projects/:projectId/magic-systems/new" component={() => <ProtectedRoute component={CreateMagicSystem} />} />
      <Route path="/projects/:projectId/magic-systems/:systemId" component={() => <ProtectedRoute component={MagicSystemDetails} />} />
      <Route path="/projects/:projectId/magic-systems/:systemId/edit" component={() => <ProtectedRoute component={EditMagicSystem} />} />
      <Route path="/projects/:projectId/spells/:spellId" component={() => <ProtectedRoute component={SpellDetails} />} />
      <Route path="/projects/:projectId/spells/:spellId/edit" component={() => <ProtectedRoute component={SpellEdit} />} />
      <Route path="/projects/:projectId/magic-systems/:systemId/spells/new" component={() => <ProtectedRoute component={SpellCreate} />} />
      <Route path="/projects/:projectId/abilities/:spellId" component={() => <ProtectedRoute component={SpellDetails} />} />
      <Route path="/projects/:projectId/abilities/:spellId/edit" component={() => <ProtectedRoute component={SpellEdit} />} />
      <Route path="/projects/:projectId/magic-systems/:systemId/abilities/new" component={() => <ProtectedRoute component={SpellCreate} />} />
      <Route path="/projects/:projectId/lore/new" component={() => <ProtectedRoute component={CreateLore} />} />
      <Route path="/projects/:projectId/lore/:loreId/edit" component={() => <ProtectedRoute component={EditLore} />} />
      <Route path="/projects/:projectId/lore/:loreId" component={() => <ProtectedRoute component={LoreDetails} />} />
      <Route path="/projects/:projectId/lore" component={() => <ProtectedRoute component={Lore} />} />
      <Route path="/projects/:projectId/notes" component={() => <ProtectedRoute component={Notes} />} />
      <Route path="/projects/:projectId/notes/new" component={() => <ProtectedRoute component={CreateNote} />} />
      <Route path="/projects/:projectId/notes/:noteId/edit" component={() => <ProtectedRoute component={EditNote} />} />
      <Route path="/projects/:projectId/notes/:noteId" component={() => <ProtectedRoute component={NoteDetails} />} />
      <Route path="/projects/:projectId/races" component={() => <ProtectedRoute component={Characters} />} />
      <Route path="/projects/:projectId/races/new" component={() => <ProtectedRoute component={CreateRace} />} />
      <Route path="/projects/:projectId/races/:raceId/edit" component={() => <ProtectedRoute component={EditRace} />} />
      <Route path="/projects/:projectId/races/:raceId" component={() => <ProtectedRoute component={RaceDetails} />} />
      <Route path="/components" component={() => <ProtectedRoute component={ComponentsShowcase} />} />
      <Route path="/profile" component={() => <ProtectedRoute component={UserProfile} />} />
      <Route path="/profile/edit" component={() => <ProtectedRoute component={EditProfile} />} />
      <Route path="/email-preview" component={() => <ProtectedRoute component={EmailPreview} />} />
    </Router>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <SupabaseSetupCheck>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </SupabaseSetupCheck>
    </ErrorBoundary>
  );
}

export default App;