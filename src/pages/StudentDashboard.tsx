// 1. Make sure the function name matches EXACTLY (Case Sensitive)
const StudentDashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">My Lesson Notes</h1>
      <p>Welcome to your student dashboard!</p>
    </div>
  );
};

// 2. THIS IS THE MISSING PIECE: You must export it!
export default StudentDashboard;
