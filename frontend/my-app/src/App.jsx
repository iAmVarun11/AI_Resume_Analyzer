
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landingpage from './pages/Landingpage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import QuizHistory from './pages/QuizHistory';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import JobRecommendations from './pages/JobRecommendations';
import LearningRoadmap from './pages/LearningRoadmap';
import MCQPreparation from './pages/MCQPreparation';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/job-recommendations" element={<JobRecommendations />} />
        <Route path="/learning-roadmap" element={<LearningRoadmap />} />
        <Route path="/mcq-preparation" element={<MCQPreparation />} />
        <Route path="/quiz-history" element={<QuizHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;