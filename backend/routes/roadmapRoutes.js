const express = require('express');

const router = express.Router();

const LEARNING_RESOURCES = {
    HTML: 'Learn semantic HTML5 elements, forms, accessibility, and document structure.',
    CSS: 'Master Flexbox, Grid, responsive design, and modern utility styling with Tailwind CSS.',
    JavaScript: 'Strengthen ES6+ fundamentals, closures, async/await, and DOM manipulation.',
    'React.js': 'Learn components, hooks, state management, and React Router navigation.',
    React: 'Learn components, hooks, state management, and React Router navigation.',
    'Node.js': 'Build backend services with Node.js runtime, modules, streams, and async patterns.',
    'Express.js': 'Design RESTful APIs, middleware pipelines, validation, and authentication.',
    MongoDB: 'Model schemas, indexes, and aggregation pipelines with MongoDB and Mongoose.',
    Python: 'Learn Python fundamentals, functions, OOP, and practical data/backend scripting.',
    Java: 'Practice object-oriented programming, collections, and backend fundamentals in Java.',
    SQL: 'Master queries, joins, indexing, schema design, and analytical aggregations.',
    Excel: 'Build pivot tables, lookup formulas, data cleaning workflows, and summary charts.',
    Statistics: 'Study probability, distributions, hypothesis testing, and A/B test evaluation.',
    'Data Visualization': 'Communicate insights clearly with dashboards, charts, and storytelling.',
    'Machine Learning': 'Learn data preprocessing, supervised/unsupervised models, and evaluation metrics.',
    'Data Structures and Algorithms': 'Practice arrays, trees, graphs, recursion, and complexity analysis.',
    DBMS: 'Understand normalization, ACID transactions, indexing, and query optimization.',
    'Operating Systems': 'Review processes, threads, scheduling, memory management, and concurrency.',
    Linux: 'Get comfortable with shell commands, permissions, services, and process monitoring.',
    AWS: 'Learn cloud fundamentals including S3, EC2, IAM, and deployment workflows.',
    Docker: 'Build container images, Dockerfiles, and multi-service compose environments.',
    'CI/CD': 'Automate testing, linting, and deployments using modern CI/CD pipelines.',
    TypeScript: 'Learn static types, interfaces, generics, and type-safe React patterns.',
    Git: 'Learn version control, branching, pull requests, and merge workflows.'
};

const buildRoadmap = (jobRole, missingSkills = [], matchedSkills = []) => {
    const cleanMissing = Array.isArray(missingSkills)
        ? missingSkills.map((s) => String(s).trim()).filter(Boolean)
        : String(missingSkills || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean);

    const steps = cleanMissing.map((skill, index) => ({
        step: index + 1,
        skill,
        summary:
            LEARNING_RESOURCES[skill] ||
            `Build your knowledge of ${skill} through structured lessons and practical exercises.`,
        recommendedActivity:
            'Complete a beginner-to-intermediate tutorial and build a small hands-on project.'
    }));

    return {
        jobRole: jobRole || 'Target Career Role',
        matchedSkills: Array.isArray(matchedSkills) ? matchedSkills : [],
        missingSkillsCount: steps.length,
        steps,
        learningTip:
            'Focus on one skill at a time. Combine theoretical learning with hands-on projects to strengthen your knowledge.'
    };
};

// GET /api/roadmap?jobRole=...&missingSkills=Python,Docker
router.get('/', (req, res) => {
    const { jobRole, missingSkills } = req.query;
    const roadmap = buildRoadmap(jobRole, missingSkills);

    return res.status(200).json({
        success: true,
        roadmap,
        resources: LEARNING_RESOURCES
    });
});

// POST /api/roadmap/generate
router.post('/generate', (req, res) => {
    const { jobRole, missingSkills, matchedSkills } = req.body || {};
    const roadmap = buildRoadmap(jobRole, missingSkills, matchedSkills);

    return res.status(200).json({
        success: true,
        roadmap
    });
});

module.exports = router;
