// 1. Define the component
const BossDashboard = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900">Admin Overview</h1>
      <p className="text-gray-600">Welcome, Victor. Monitoring all lessons...</p>
    </div>
  );
};

// 2. THIS IS THE CRITICAL LINE YOU ARE MISSING:
export default BossDashboard;
