import { useState } from 'react';
import { Link } from 'react-router-dom';

function MCQPreparation() {
  const [jobRole, setJobRole] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [questionCount, setQuestionCount] = useState('20');

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (event) => {
    event.preventDefault();

    if (!jobRole) {
      setMessage('Please select your target job role.');
      return;
    }

    setLoading(true);
    setMessage('');
    setQuestions([]);
    setAnswers({});
    setSubmitted(false);

    try {
      const response = await fetch(
        'http://localhost:5000/api/mcq/generate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            job_role: jobRole,
            difficulty: difficulty,
            count: Number(questionCount),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : data.message || 'Unable to generate questions.'
        );
      }

      setQuestions(data.questions);
      setMessage(
        `Successfully generated ${data.total_questions} questions!`
      );

    } catch (error) {
      setMessage(error.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionIndex, selectedOption) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionIndex]: selectedOption,
    }));
  };

  const handleSubmitQuiz = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setMessage('Please answer all questions before submitting.');
      return;
    }

    setMessage('');

    const token = sessionStorage.getItem('token');

    // Allow guest users to complete the quiz without saving.
    if (!token) {
      setSubmitted(true);
      setMessage('Quiz completed. Log in to save your result to Quiz History.');
      return;
    }

    try {
      const response = await fetch(
        'http://localhost:5000/api/mcq/save-result',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            jobRole,
            difficulty,
            totalQuestions: questions.length,
            correctAnswers: calculateScore()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save quiz result.');
      }

      setSubmitted(true);
      setMessage('Quiz completed! Your result has been saved successfully.');

    } catch (error) {
      setSubmitted(true);
      setMessage(
        `Quiz completed, but your result could not be saved: ${error.message}`
      );
    }
  };

  const calculateScore = () => {
    return questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;
  };

  const handleNewQuiz = () => {
    setQuestions([]);
    setAnswers({});
    setSubmitted(false);
    setMessage('');
  };

  return (
    <div className="min-vh-100 bg-light">

      {/* Navbar */}
      <nav className="navbar bg-white border-bottom px-4 py-3">
        <div className="container">
          <Link to="/dashboard" className="navbar-brand fw-bold">
            Resume<span className="text-primary">AI</span>
          </Link>

          <Link to="/dashboard" className="btn btn-outline-primary">
            Back to Dashboard
          </Link>
        </div>
      </nav>

      <section className="container py-5">

        {/* Heading */}
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary p-2">
            AI-POWERED PREPARATION
          </span>

          <h1 className="fw-bold mt-3">
            MCQ Preparation
          </h1>

          <p className="text-secondary">
            Practice role-specific multiple-choice questions
            and test your technical knowledge.
          </p>
        </div>

        {/* Configuration Card */}
        {questions.length === 0 && (
          <div
            className="card border-0 shadow-sm mx-auto"
            style={{ maxWidth: '750px' }}
          >
            <div className="card-body p-4 p-md-5">

              <h4 className="fw-bold mb-2">
                Configure Your Practice Test
              </h4>

              <p className="text-secondary mb-4">
                Choose your career role and preferred difficulty
                to prepare for technical assessments.
              </p>

              <form onSubmit={handleGenerate}>

                {/* Job Role */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Select Your Target Job Role
                  </label>

                  <select
                    className="form-select"
                    value={jobRole}
                    onChange={(event) => {
                      setJobRole(event.target.value);
                      setMessage('');
                    }}
                  >
                    <option value="">Choose a job role</option>
                    <option value="Frontend Developer">Frontend Developer</option>
                    <option value="Backend Developer">Backend Developer</option>
                    <option value="Full Stack Developer">Full Stack Developer</option>
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Data Scientist">Data Scientist</option>
                    <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                    <option value="DevOps Engineer">DevOps Engineer</option>
                  </select>
                </div>

                {/* Difficulty */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Question Difficulty
                  </label>

                  <select
                    className="form-select"
                    value={difficulty}
                    onChange={(event) => setDifficulty(event.target.value)}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                {/* Question Count */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Number of Questions
                  </label>

                  <select
                    className="form-select"
                    value={questionCount}
                    onChange={(event) => setQuestionCount(event.target.value)}
                  >
                    <option value="5">5 Questions</option>
                    <option value="10">10 Questions</option>
                    <option value="15">15 Questions</option>
                    <option value="20">20 Questions</option>
                  </select>
                </div>

                {message && (
                  <div className="alert alert-info" role="status">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-semibold"
                  disabled={loading}
                >
                  {loading ? 'Generating Questions...' : 'Generate Practice Questions'}
                </button>

              </form>
            </div>
          </div>
        )}

        {/* Quiz Questions */}
        {questions.length > 0 && (
          <div className="mx-auto" style={{ maxWidth: '850px' }}>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-2">
                  {jobRole} Practice Test
                </h4>

                <p className="text-secondary mb-0">
                  Difficulty: {difficulty} | Questions: {questions.length}
                </p>
              </div>
            </div>

            {questions.map((question, index) => (
              <div
                className="card border-0 shadow-sm mb-4"
                key={index}
              >
                <div className="card-body p-4">

                  <h5 className="fw-bold mb-3">
                    Question {index + 1}. {question.question}
                  </h5>

                  {question.options.map((option, optionIndex) => {
                    const isCorrect = option === question.answer;
                    const isSelected = answers[index] === option;

                    let optionClass = 'border rounded p-3 mb-2';

                    if (submitted && isCorrect) {
                      optionClass += ' border-success bg-success-subtle';
                    } else if (
                      submitted &&
                      isSelected &&
                      !isCorrect
                    ) {
                      optionClass += ' border-danger bg-danger-subtle';
                    }

                    return (
                      <label
                        key={optionIndex}
                        className={optionClass}
                        style={{ display: 'block', cursor: submitted ? 'default' : 'pointer' }}
                      >
                        <input
                          type="radio"
                          name={`question-${index}`}
                          className="form-check-input me-2"
                          value={option}
                          checked={isSelected}
                          disabled={submitted}
                          onChange={() =>
                            handleAnswerChange(index, option)
                          }
                        />

                        {option}
                      </label>
                    );
                  })}

                  {submitted && (
                    <div className="mt-3">
                      <p className={answers[index] === question.answer ? 'text-success fw-semibold' : 'text-danger fw-semibold'}>
                        {answers[index] === question.answer
                          ? 'Correct answer!'
                          : `Incorrect. Correct answer: ${question.answer}`}
                      </p>

                      <div className="alert alert-info mb-0">
                        <strong>Explanation:</strong> {question.explanation}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            ))}

            {!submitted ? (
              <button
                className="btn btn-primary btn-lg w-100"
                onClick={handleSubmitQuiz}
              >
                Submit Answers
              </button>
            ) : (
              <div className="card border-0 shadow-sm text-center">
                <div className="card-body p-4">

                  <h3 className="fw-bold">
                    Your Quiz Result
                  </h3>

                  <h1 className="text-primary fw-bold my-3">
                    {calculateScore()} / {questions.length}
                  </h1>

                  <p className="text-secondary">
                    You scored {Math.round(
                      (calculateScore() / questions.length) * 100
                    )}% in this practice test.
                  </p>

                  <button
                    className="btn btn-primary me-2"
                    onClick={handleNewQuiz}
                  >
                    Try Another Quiz
                  </button>

                  <Link
                    to="/dashboard"
                    className="btn btn-outline-secondary"
                  >
                    Dashboard
                  </Link>

                </div>
              </div>
            )}

            {message && (
              <div className="alert alert-warning mt-3" role="alert">
                {message}
              </div>
            )}

          </div>
        )}

        {/* Information */}
        <div className="text-center mt-4 text-secondary">
          <small>
            Practice technical questions and review explanations
            to strengthen your preparation.
          </small>
        </div>

      </section>
    </div>
  );
}

export default MCQPreparation;