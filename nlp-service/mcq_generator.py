from mcq_roles_extension import QUESTION_BANK_ADDITIONS

QUESTION_BANK = {
    "Full Stack Developer": {
"Easy": [
    {
        "question": "Which technology is commonly used to build user interfaces in React applications?",
        "options": ["React Components", "MongoDB", "Express Server", "MySQL"],
        "answer": "React Components",
        "explanation": "React uses reusable components to build user interfaces."
    },
    {
        "question": "Which language is primarily used to interact with MongoDB in Node.js applications?",
        "options": ["SQL", "JavaScript", "HTML", "CSS"],
        "answer": "JavaScript",
        "explanation": "JavaScript is commonly used with MongoDB through its Node.js driver."
    },
    {
        "question": "What does CSS stand for?",
        "options": ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        "answer": "Cascading Style Sheets",
        "explanation": "CSS is used to style and format web pages."
    },
    {
        "question": "Which HTML tag is used to create a hyperlink?",
        "options": ["<link>", "<a>", "<href>", "<url>"],
        "answer": "<a>",
        "explanation": "The HTML anchor tag creates hyperlinks using the href attribute."
    },
    {
        "question": "Which HTTP method is commonly used to retrieve data?",
        "options": ["POST", "DELETE", "GET", "PATCH"],
        "answer": "GET",
        "explanation": "GET requests are used to retrieve resources from a server."
    },
    {
        "question": "What is the primary purpose of Node.js?",
        "options": ["Styling web pages", "Running JavaScript outside the browser", "Managing CSS files", "Designing databases"],
        "answer": "Running JavaScript outside the browser",
        "explanation": "Node.js allows JavaScript to run outside the browser, commonly on servers."
    },
    {
        "question": "Which database is a NoSQL database?",
        "options": ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
        "answer": "MongoDB",
        "explanation": "MongoDB is a document-oriented NoSQL database."
    },
    {
        "question": "What is the purpose of HTML?",
        "options": ["To structure web pages", "To manage databases", "To execute server code", "To style animations"],
        "answer": "To structure web pages",
        "explanation": "HTML defines the structure and content of web pages."
    },
    {
        "question": "Which React feature helps create reusable UI elements?",
        "options": ["Components", "Collections", "Queries", "Middleware"],
        "answer": "Components",
        "explanation": "React components are reusable building blocks of user interfaces."
    },
    {
        "question": "What does API stand for?",
        "options": ["Application Programming Interface", "Advanced Programming Internet", "Automated Program Integration", "Application Process Information"],
        "answer": "Application Programming Interface",
        "explanation": "An API allows different software applications to communicate."
    },
    {
        "question": "Which command is commonly used to install packages with npm?",
        "options": ["npm install", "npm create", "node start", "npm execute"],
        "answer": "npm install",
        "explanation": "npm install downloads and installs project dependencies."
    },
    {
        "question": "Which CSS property changes the text color?",
        "options": ["background", "font-size", "color", "text-style"],
        "answer": "color",
        "explanation": "The CSS color property sets the foreground color of text."
    },
    {
        "question": "What is Express.js?",
        "options": ["A JavaScript backend framework", "A database", "A CSS library", "An operating system"],
        "answer": "A JavaScript backend framework",
        "explanation": "Express.js is a web framework commonly used with Node.js."
    },
    {
        "question": "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
        "options": ["const", "let", "static", "define"],
        "answer": "let",
        "explanation": "The let keyword declares a block-scoped variable that can be reassigned."
    },
    {
        "question": "What is the purpose of JSON?",
        "options": ["To style web pages", "To store and exchange structured data", "To compile JavaScript", "To create database indexes"],
        "answer": "To store and exchange structured data",
        "explanation": "JSON is a lightweight format for representing and exchanging data."
    },
    {
        "question": "Which tool is commonly used for version control?",
        "options": ["Git", "Postman", "Figma", "Chrome"],
        "answer": "Git",
        "explanation": "Git tracks changes in source code and supports collaboration."
    },
    {
        "question": "What is the DOM in web development?",
        "options": ["A database model", "A programming language", "A representation of an HTML document", "A server framework"],
        "answer": "A representation of an HTML document",
        "explanation": "The Document Object Model represents a web page as a tree of objects."
    },
    {
        "question": "Which React hook is used to manage state in a functional component?",
        "options": ["useEffect", "useState", "useRouter", "useFetch"],
        "answer": "useState",
        "explanation": "The useState hook allows functional components to manage state."
    },
    {
        "question": "What is the purpose of a primary key in a database?",
        "options": ["To identify each record uniquely", "To format database output", "To delete all records", "To connect CSS files"],
        "answer": "To identify each record uniquely",
        "explanation": "A primary key uniquely identifies each row in a database table."
    },
    {
        "question": "Which status code indicates a successful HTTP request?",
        "options": ["404", "500", "200", "301"],
        "answer": "200",
        "explanation": "HTTP status code 200 indicates that the request succeeded."
    }
],
"Medium": [
    {
        "question": "Which HTTP method is commonly used to update an existing resource?",
        "options": ["GET", "POST", "PUT", "DELETE"],
        "answer": "PUT",
        "explanation": "PUT is commonly used to replace or update an existing resource."
    },
    {
        "question": "What is the primary purpose of React's useEffect hook?",
        "options": ["Manage side effects", "Create database tables", "Define CSS styles", "Create server routes"],
        "answer": "Manage side effects",
        "explanation": "useEffect handles side effects such as API calls and subscriptions."
    },
    {
        "question": "What is Express middleware?",
        "options": ["A database", "A function that processes requests and responses", "A React component", "A programming language"],
        "answer": "A function that processes requests and responses",
        "explanation": "Middleware can execute code, modify request and response objects, and pass control."
    },
    {
        "question": "What is the purpose of React props?",
        "options": ["Store database records", "Pass data between components", "Create API endpoints", "Manage server sessions"],
        "answer": "Pass data between components",
        "explanation": "Props allow parent components to pass data to child components."
    },
    {
        "question": "Which MongoDB method is commonly used to retrieve multiple documents?",
        "options": ["find()", "insertOne()", "deleteOne()", "updateOne()"],
        "answer": "find()",
        "explanation": "The find() method retrieves documents matching a specified query."
    },
    {
        "question": "What is the purpose of CORS?",
        "options": ["Compress database records", "Control cross-origin resource access", "Style React components", "Encrypt passwords"],
        "answer": "Control cross-origin resource access",
        "explanation": "CORS controls whether resources can be requested from different origins."
    },
    {
        "question": "What does REST stand for?",
        "options": ["Representational State Transfer", "Remote Execution State Technology", "Request Exchange System Transfer", "Representational Server Technique"],
        "answer": "Representational State Transfer",
        "explanation": "REST is an architectural style for designing networked applications."
    },
    {
        "question": "Which React hook is used to access a DOM element directly?",
        "options": ["useState", "useEffect", "useRef", "useMemo"],
        "answer": "useRef",
        "explanation": "useRef can hold a reference to a DOM element or a mutable value."
    },
    {
        "question": "What is the purpose of async and await in JavaScript?",
        "options": ["Handle asynchronous operations", "Create HTML elements", "Define database schemas", "Style web pages"],
        "answer": "Handle asynchronous operations",
        "explanation": "async and await provide a readable way to work with Promises."
    },
    {
        "question": "Which SQL clause is used to filter records?",
        "options": ["ORDER BY", "WHERE", "GROUP BY", "JOIN"],
        "answer": "WHERE",
        "explanation": "WHERE filters rows based on specified conditions."
    },
    {
        "question": "What is the purpose of JWT in web applications?",
        "options": ["Image compression", "Token-based authentication", "Database indexing", "CSS styling"],
        "answer": "Token-based authentication",
        "explanation": "JSON Web Tokens are commonly used to transmit authentication claims."
    },
    {
        "question": "What does the npm package.json file contain?",
        "options": ["Only HTML code", "Project metadata and dependencies", "Database records", "Browser history"],
        "answer": "Project metadata and dependencies",
        "explanation": "package.json stores project information, scripts, and dependencies."
    },
    {
        "question": "Which method converts a JSON string into a JavaScript object?",
        "options": ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        "answer": "JSON.parse()",
        "explanation": "JSON.parse() parses a JSON string into a JavaScript value."
    },
    {
        "question": "What is the purpose of React Router?",
        "options": ["Manage database connections", "Handle navigation between application views", "Compile CSS", "Create API tokens"],
        "answer": "Handle navigation between application views",
        "explanation": "React Router enables client-side navigation in React applications."
    },
    {
        "question": "Which HTTP status code indicates that a resource was not found?",
        "options": ["200", "201", "404", "500"],
        "answer": "404",
        "explanation": "HTTP 404 indicates that the requested resource could not be found."
    },
    {
        "question": "What is the purpose of database indexing?",
        "options": ["Improve data retrieval speed", "Delete duplicate databases", "Encrypt all records", "Create frontend components"],
        "answer": "Improve data retrieval speed",
        "explanation": "Indexes help databases locate records more efficiently."
    },
    {
        "question": "What does the useMemo hook help optimize?",
        "options": ["Database storage", "Expensive calculations", "HTTP routing", "CSS animations"],
        "answer": "Expensive calculations",
        "explanation": "useMemo caches a calculated value between renders when dependencies have not changed."
    },
    {
        "question": "What is the purpose of bcrypt in a backend application?",
        "options": ["Password hashing", "API routing", "Database querying", "Frontend rendering"],
        "answer": "Password hashing",
        "explanation": "bcrypt hashes passwords so plaintext passwords do not need to be stored."
    },
    {
        "question": "Which MongoDB operator is used to match a value greater than a specified value?",
        "options": ["$lt", "$eq", "$gt", "$in"],
        "answer": "$gt",
        "explanation": "$gt selects documents where a field value is greater than the specified value."
    },
    {
        "question": "What is the main purpose of environment variables in a Node.js application?",
        "options": ["Store configuration outside source code", "Create React components", "Replace database queries", "Generate CSS"],
        "answer": "Store configuration outside source code",
        "explanation": "Environment variables keep configuration such as ports and credentials outside application code."
    }
],
"Hard": [
    {
        "question": "What is the primary purpose of a MongoDB compound index?",
        "options": ["Encrypt documents", "Index multiple fields", "Create React components", "Automatically delete records"],
        "answer": "Index multiple fields",
        "explanation": "A compound index improves query performance when filtering or sorting using multiple fields."
    },
    {
        "question": "What security problem does refresh-token rotation help reduce?",
        "options": ["CSS vulnerabilities", "Long-lived refresh-token reuse", "Database normalization", "React component duplication"],
        "answer": "Long-lived refresh-token reuse",
        "explanation": "Rotation replaces refresh tokens and can help detect reuse of previously issued tokens."
    },
    {
        "question": "Why are database transactions useful?",
        "options": ["They group related operations atomically", "They improve CSS styling", "They replace authentication", "They remove database indexes"],
        "answer": "They group related operations atomically",
        "explanation": "Transactions ensure a group of operations succeeds together or is rolled back."
    },
    {
        "question": "What is the main purpose of React's reconciliation process?",
        "options": ["Compare virtual DOM changes and update the actual DOM efficiently", "Create database indexes", "Encrypt API requests", "Manage server sessions"],
        "answer": "Compare virtual DOM changes and update the actual DOM efficiently",
        "explanation": "React compares previous and new element trees to determine the necessary DOM updates."
    },
    {
        "question": "What can cause a memory leak in a React application?",
        "options": ["Cleaning up every subscription", "Unremoved event listeners or subscriptions", "Using semantic HTML", "Using CSS modules"],
        "answer": "Unremoved event listeners or subscriptions",
        "explanation": "Unreleased listeners, timers, and subscriptions can retain resources after a component is no longer needed."
    },
    {
        "question": "What is the purpose of database normalization?",
        "options": ["Reduce data redundancy and improve data integrity", "Increase image resolution", "Encrypt API responses", "Improve CSS performance"],
        "answer": "Reduce data redundancy and improve data integrity",
        "explanation": "Normalization organizes relational data to reduce unnecessary duplication and update anomalies."
    },
    {
        "question": "What is a race condition in a web application?",
        "options": ["A CSS rendering error", "Program behavior that depends on the timing of concurrent operations", "A database backup", "A failed HTML validation"],
        "answer": "Program behavior that depends on the timing of concurrent operations",
        "explanation": "Race conditions occur when concurrent operations access shared state and their execution order affects the result."
    },
    {
        "question": "Why should passwords be hashed instead of encrypted for storage?",
        "options": ["Hashes are designed to be one-way", "Hashes are always shorter", "Encryption cannot store passwords", "Hashes improve network speed"],
        "answer": "Hashes are designed to be one-way",
        "explanation": "Password hashing is designed to be computationally difficult to reverse, unlike reversible encryption."
    },
    {
        "question": "What is the purpose of a database connection pool?",
        "options": ["Reuse database connections efficiently", "Store frontend images", "Replace SQL queries", "Create authentication tokens"],
        "answer": "Reuse database connections efficiently",
        "explanation": "Connection pools reuse established connections and reduce the overhead of repeatedly opening new ones."
    },
    {
        "question": "What is the purpose of an HTTP-only cookie?",
        "options": ["Prevent JavaScript from accessing the cookie", "Allow cross-origin requests automatically", "Encrypt the entire database", "Replace HTTPS"],
        "answer": "Prevent JavaScript from accessing the cookie",
        "explanation": "The HttpOnly attribute prevents client-side JavaScript from reading the cookie."
    },
    {
        "question": "What does optimistic UI updating mean in React?",
        "options": ["Update the interface before the server confirms success", "Wait for every server response before rendering", "Disable all user interactions", "Store all data in local storage"],
        "answer": "Update the interface before the server confirms success",
        "explanation": "Optimistic updates immediately show the expected result and can roll back if the server operation fails."
    },
    {
        "question": "What is the main purpose of a database migration?",
        "options": ["Manage controlled changes to database structure", "Compress frontend assets", "Replace API authentication", "Clear browser cookies"],
        "answer": "Manage controlled changes to database structure",
        "explanation": "Migrations provide a versioned and repeatable way to change database schemas."
    },
    {
        "question": "Which approach helps prevent SQL injection?",
        "options": ["String concatenation in queries", "Parameterized queries", "Disabling database indexes", "Using longer table names"],
        "answer": "Parameterized queries",
        "explanation": "Parameterized queries separate SQL instructions from user-supplied values."
    },
    {
        "question": "What is the purpose of lazy loading in a React application?",
        "options": ["Load code only when needed", "Load every component immediately", "Delete unused database records", "Disable browser caching"],
        "answer": "Load code only when needed",
        "explanation": "Lazy loading can reduce the initial JavaScript bundle by loading components on demand."
    },
    {
        "question": "What does horizontal scaling mean for a backend application?",
        "options": ["Increasing the resources of one server", "Adding more server instances", "Reducing database columns", "Changing the frontend framework"],
        "answer": "Adding more server instances",
        "explanation": "Horizontal scaling distributes workloads across multiple server instances."
    },
    {
        "question": "Why is idempotency important in API design?",
        "options": ["Repeated identical requests have the same intended effect", "Every request creates a new record", "Requests always bypass authentication", "Responses contain no status codes"],
        "answer": "Repeated identical requests have the same intended effect",
        "explanation": "Idempotent operations help clients safely retry requests without unintentionally repeating an effect."
    },
    {
        "question": "What is the main purpose of a reverse proxy?",
        "options": ["Forward client requests to backend servers", "Replace the database", "Compile React components", "Store passwords in plaintext"],
        "answer": "Forward client requests to backend servers",
        "explanation": "A reverse proxy sits in front of backend servers and can route requests, terminate TLS, and balance traffic."
    },
    {
        "question": "What is the purpose of the React useCallback hook?",
        "options": ["Memoize a function reference", "Create a database connection", "Send HTTP requests automatically", "Replace component state"],
        "answer": "Memoize a function reference",
        "explanation": "useCallback caches a function definition between renders while its dependencies remain unchanged."
    },
    {
        "question": "What is eventual consistency in distributed systems?",
        "options": ["All replicas update at exactly the same moment", "Replicas converge to the same value if no new updates occur", "Data is never replicated", "Every query must use a transaction"],
        "answer": "Replicas converge to the same value if no new updates occur",
        "explanation": "Eventual consistency means replicas may temporarily differ but converge when updates stop propagating."
    },
    {
        "question": "Why is rate limiting used in backend APIs?",
        "options": ["Restrict excessive requests over a period", "Increase image quality", "Remove authentication requirements", "Automatically normalize databases"],
        "answer": "Restrict excessive requests over a period",
        "explanation": "Rate limiting helps protect APIs from abuse and excessive traffic."
    }
],
    }
}

QUESTION_BANK.update(QUESTION_BANK_ADDITIONS)


def generate_mcqs(job_role, difficulty, count):

    if job_role not in QUESTION_BANK:
        raise ValueError(
            f"Question bank is not available for {job_role} yet."
        )

    if difficulty not in ["Easy", "Medium", "Hard"]:
        raise ValueError("Invalid difficulty level.")

    if count < 1 or count > 20:
        raise ValueError("Question count must be between 1 and 20.")

    questions = QUESTION_BANK[job_role][difficulty]

    if len(questions) < count:
        raise ValueError(
            f"Only {len(questions)} questions are currently available "
            f"for {job_role} at {difficulty} difficulty."
        )

    selected_questions = questions[:count]

    return {
        "success": True,
        "job_role": job_role,
        "difficulty": difficulty,
        "total_questions": len(selected_questions),
        "questions": selected_questions
    }