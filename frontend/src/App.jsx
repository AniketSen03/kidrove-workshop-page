import React, { useState, useEffect } from 'react';

// Dynamic imports with error handling
const Hero = React.lazy(() => import('./components/Hero').catch(() => ({ default: () => <div>Hero Component Failed to Load</div> })));
const WorkshopDetails = React.lazy(() => import('./components/WorkshopDetails').catch(() => ({ default: () => <div>WorkshopDetails Component Failed to Load</div> })));
const LearningOutcomes = React.lazy(() => import('./components/LearningOutcomes').catch(() => ({ default: () => <div>LearningOutcomes Component Failed to Load</div> })));
const FAQ = React.lazy(() => import('./components/FAQ').catch(() => ({ default: () => <div>FAQ Component Failed to Load</div> })));
const RegistrationForm = React.lazy(() => import('./components/RegistrationForm').catch(() => ({ default: () => <div>RegistrationForm Component Failed to Load</div> })));
const Footer = React.lazy(() => import('./components/Footer').catch(() => ({ default: () => <div>Footer Component Failed to Load</div> })));

function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading App</h1>
          <p className="text-gray-700">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-purple-600 text-white rounded">
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading workshop...</p>
        </div>
      </div>
    );
  }

  return (
    <React.Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
      </div>
    }>
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        <Hero />
        <WorkshopDetails />
        <LearningOutcomes />
        <FAQ />
        <RegistrationForm />
        <Footer />
      </div>
    </React.Suspense>
  );
}

export default App;