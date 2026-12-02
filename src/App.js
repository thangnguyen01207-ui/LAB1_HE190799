import studentProfile from "./data/student";
import friends from "./data/friends";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";

function App() {
  return (
    <main className="page">
      <StudentProfile student={studentProfile} />
      <FriendList friends={friends} />
    </main>
  );
}

export default App;