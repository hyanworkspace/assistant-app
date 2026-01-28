import { useEffect } from 'react';
import { initFirebase } from './config/firebase';
import { UserProvider, useUser } from './contexts/UserContext';
import { MetabolicDashboard } from './modules/Metabolic';

const AppContent = () => {
  const { profile } = useUser();

  useEffect(() => {
    // Initialize Firebase on app start
    try {
      initFirebase();
      console.log('Firebase initialized');
    } catch (error) {
      console.error('Firebase initialization error:', error);
    }
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <MetabolicDashboard profile={profile} />
    </div>
  );
};

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;
