import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Lesson from "./pages/Lesson";
import Quiz from "./pages/Quiz";
import Notification from "./components/Notification";
import Score from "./pages/_Score";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/lesson/:lessonId" element={<Lesson />} />
        <Route path="/quiz/:lessonId" element={<Quiz />} />
        <Route path="/score" element={<Score />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Notification />
    </>
  )
}

export default App;
