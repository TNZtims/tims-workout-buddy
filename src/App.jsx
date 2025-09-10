import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import AdminPanel from './components/AdminPanel';
import DataMigration from './components/DataMigration';
import PlanEditor from './components/PlanEditor';
import DatabaseWorkoutApp from './components/DatabaseWorkoutApp';
import { initializeApp } from './utils/initializeApp';
import { checkMigrationStatus } from './utils/migrateWorkoutData';


function getInitialProgress(planKey) {
  const saved = localStorage.getItem('workout-progress-' + planKey);
  if (saved) return JSON.parse(saved);
  return PLANS[planKey].map(day => day.exercises.map(() => false));
}

export default function App() {
  const { user, loading, isAdmin, signOut } = useAuth();
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showMigration, setShowMigration] = useState(false);
  const [showPlanEditor, setShowPlanEditor] = useState(false);
  const [migrationStatus, setMigrationStatus] = useState(null);

  useEffect(() => {
    // Initialize app (create admin and demo accounts)
    initializeApp();
  }, []);

  useEffect(() => {
    // Check migration status when user logs in
    if (user) {
      checkUserMigrationStatus();
    }
  }, [user]);

  const checkUserMigrationStatus = async () => {
    try {
      const status = await checkMigrationStatus(user.id);
      setMigrationStatus(status);
      console.log('Migration status for user:', user.username, status);
    } catch (error) {
      console.error('Error checking migration status:', error);
      setMigrationStatus({ hasData: false, planCount: 0, plans: [] });
    }
  };

  // Show loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950">
        <div className="text-center">
          <div className="text-white text-xl mb-4">Loading...</div>
          <div className="text-gray-400 text-sm">Setting up your workout buddy</div>
        </div>
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!user) {
    return <Login />;
  }

  // Show admin panel if admin and toggled
  if (isAdmin && showAdminPanel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950">
        <div className="p-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <div className="space-x-4">
              <button
                onClick={() => setShowAdminPanel(false)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Back to Workout
              </button>
              <button
                onClick={signOut}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
          <AdminPanel />
        </div>
      </div>
    );
  }

  // Show migration panel if admin and toggled
  if (isAdmin && showMigration) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950">
        <div className="p-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-white">Data Migration</h1>
            <div className="space-x-4">
              <button
                onClick={() => setShowMigration(false)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Back to Workout
              </button>
              <button
                onClick={signOut}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
          <DataMigration />
        </div>
      </div>
    );
  }

  // Show plan editor if toggled
  if (showPlanEditor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950">
        <div className="p-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-white">Plan Editor</h1>
            <div className="space-x-4">
              <button
                onClick={() => setShowPlanEditor(false)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Back to Workout
              </button>
              <button
                onClick={signOut}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
          <PlanEditor onClose={() => setShowPlanEditor(false)} />
        </div>
      </div>
    );
  }

  // Show database-driven workout app
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950">
      <div className="p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">{user.username}'s Workout Buddy</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowPlanEditor(true)}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Edit Plans
            </button>
            {isAdmin && (
              <>
                <button
                  onClick={() => setShowMigration(true)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded text-sm transition-colors"
                >
                  Migrate
                </button>
                <button
                  onClick={() => setShowAdminPanel(true)}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-sm transition-colors"
                >
                  Admin
                </button>
              </>
            )}
            <button
              onClick={signOut}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
        
        {/* Show migration status for admin */}
        {isAdmin && (
          <div className="mb-6 p-4 bg-white/10 rounded-lg">
            <p className="text-white">
              <strong>Admin Status:</strong> ✅ You are logged in as admin
            </p>
            {migrationStatus ? (
              <>
                <p className="text-white">
                  <strong>Migration Status:</strong> {migrationStatus.hasData ? '✅ Data migrated' : '⚠️ No data found'}
                </p>
                <p className="text-gray-300">
                  <strong>Plans:</strong> {migrationStatus.planCount}
                </p>
                {!migrationStatus.hasData && (
                  <p className="text-yellow-400 text-sm mt-2">
                    Click "Migrate" to import your workout data to the database.
                  </p>
                )}
              </>
            ) : (
              <p className="text-gray-300">Loading migration status...</p>
            )}
          </div>
        )}
        
        <DatabaseWorkoutApp />
      </div>
    </div>
  );
}