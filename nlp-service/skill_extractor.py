
import re

SKILL_DATABASE = {
    "Programming Languages": {
        "Python": ["python"],
        "Java": ["java"],
        "C": ["c"],
        "C++": ["c++"],
        "JavaScript": ["javascript", "js"]
    },

    "Frontend Technologies": {
        "HTML": ["html"],
        "CSS": ["css"],
        "React.js": ["react.js", "react"],
        "Bootstrap": ["bootstrap"],
        "Tailwind CSS": ["tailwind css", "tailwind"]
    },

    "Backend Technologies": {
        "Node.js": ["node.js", "nodejs", "node"],
        "Express.js": ["express.js", "express"],
        "FastAPI": ["fastapi"]
    },

    "Databases": {
        "MongoDB": ["mongodb", "mongo db"],
        "MySQL": ["mysql"],
        "PostgreSQL": ["postgresql", "postgres"]
    },

    "Developer Tools": {
        "Git": ["git"],
        "GitHub": ["github"],
        "Postman": ["postman"],
        "VS Code": ["vs code", "visual studio code"]
    },

    "Core Computer Science": {
        "Data Structures and Algorithms": [
            "data structures and algorithms",
            "data structures",
            "dsa"
        ],
        "DBMS": ["dbms", "database management system"],
        "Operating Systems": ["operating systems", "operating system", "os"],
        "Computer Networks": ["computer networks", "computer network"]
    }
}


def extract_skills(text):

    extracted_skills = {}

    for category, skills in SKILL_DATABASE.items():

        found_skills = []

        for skill, aliases in skills.items():

            for alias in aliases:

                pattern = r"(?<!\w)" + re.escape(alias) + r"(?!\w)"

                if re.search(pattern, text, re.IGNORECASE):
                    found_skills.append(skill)
                    break

        if found_skills:
            extracted_skills[category] = found_skills

    return extracted_skills
