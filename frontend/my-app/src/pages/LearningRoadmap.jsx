
import { Link, useLocation } from 'react-router-dom';
import './LearningRoadmap.css';

function LearningRoadmap() {
  const location = useLocation();

  // Receive information from the Resume Analyzer
  const jobRole = location.state?.jobRole || 'Your Selected Job Role';
  const missingSkills = location.state?.missingSkills || [];

  const learningResources = {
    Python: 'Learn Python fundamentals, functions, OOP and practical programming.',
    SQL: 'Learn queries, joins, database design and data manipulation.',
    React: 'Learn components, hooks, state management and React routing.',
    'React.js': 'Learn components, hooks, state management and React routing.',
    AWS: 'Learn cloud fundamentals, EC2, S3 and deployment.',
    Docker: 'Learn containers, images, Dockerfiles and deployment.',
    TypeScript: 'Learn types, interfaces, generics and TypeScript with React.',
    MachineLearning: 'Learn data preprocessing, algorithms and model evaluation.',
    'Machine Learning': 'Learn data preprocessing, algorithms and model evaluation.',
    Git: 'Learn version control, branching, merging and collaboration.'
  };

  return (
    <div className="container py-5">

      <div className="mb-4">
        <Link to="/dashboard" className="text-decoration-none">
          Back to Dashboard
        </Link>
      </div>

      <div className="text-center mb-5">
        <span className="badge bg-primary mb-3">
          PERSONALIZED LEARNING
        </span>

        <h1>Your Learning Roadmap</h1>

        <p className="text-muted">
          A guided learning path to help you achieve your career goals.
        </p>
      </div>

      <div className="card shadow-sm border-0 p-4 mb-4">
        <h4>Target Career Role</h4>
        <h2 className="text-primary">{jobRole}</h2>

        <p className="mb-0 text-muted">
          Skills identified for improvement: {missingSkills.length}
        </p>
      </div>

      <h3 className="mb-4">Your Learning Path</h3>

      {missingSkills.length === 0 ? (
        <div className="alert alert-success">
          No missing skills were provided. Your resume currently meets
          the identified skill requirements for this role.
        </div>
      ) : (
        <div className="row g-4">
          {missingSkills.map((skill, index) => (
            <div className="col-md-6" key={skill}>
              <div className="card h-100 shadow-sm border-0 p-3">
                <span className="badge bg-primary mb-3 align-self-start">
                  Step {index + 1}
                </span>

                <h4>{skill}</h4>

                <p className="text-muted">
                  {learningResources[skill] ||
                    `Build your knowledge of ${skill} through structured lessons and practical exercises.`}
                </p>

                <p className="mb-0">
                  <strong>Recommended activity:</strong> Complete a
                  beginner-level tutorial and build a small practical project.
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card border-0 shadow-sm p-4 mt-5">
        <h4>Learning Tip</h4>
        <p className="mb-0 text-muted">
          Focus on one skill at a time. Combine theoretical learning
          with hands-on projects to strengthen your knowledge.
        </p>
      </div>

    </div>
  );
}

export default LearningRoadmap;
