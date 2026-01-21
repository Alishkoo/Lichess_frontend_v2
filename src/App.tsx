import { LandingPage } from './components/landing-page';
import { Dashboard } from './components/dashboard';
import { LoadingScreen } from './components/loading-screen';
import { useAuth } from './hooks/useAuth';
import { useProfile } from './hooks/useProfile';
import { useGames } from './hooks/useGames';


function App() {
  const { user, loading: authLoading, login, logout } = useAuth();
  const { games, loading: gamesLoading, error: gamesError, gamesList } = useGames();
  const { profile, loading: profileLoading } = useProfile(gamesList);

  if (authLoading || profileLoading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <LandingPage onLogin={login} />;
  }

  if (profile) {
    return (
      <Dashboard
        user={profile}
        games={games}
        isLoading={gamesLoading}
        error={gamesError}
        onLogout={logout}
      />
    );
  }

  return <LoadingScreen />;
}

export default App;
