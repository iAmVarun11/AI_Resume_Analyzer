from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from pydantic import BaseModel
from pypdf import PdfReader
from io import BytesIO
import re

from skill_extractor import extract_skills
from mcq_generator import generate_mcqs


app = FastAPI(
    title="ResumeAI NLP Service",
    description="AI-powered resume analysis and skill extraction service",
    version="1.0.0"
)

MAX_FILE_SIZE = 10 * 1024 * 1024
MAX_PAGES = 20


class ResumeText(BaseModel):
    text: str


class MCQRequest(BaseModel):
    job_role: str
    difficulty: str
    count: int


# Skills required for different job roles
ROLE_REQUIREMENTS = {
    "Frontend Developer": [
        "HTML", "CSS", "JavaScript", "React.js", "Git"
    ],

    "Backend Developer": [
        "JavaScript", "Node.js", "Express.js",
        "MongoDB", "SQL", "Git"
    ],

    "Full Stack Developer": [
        "HTML", "CSS", "JavaScript", "React.js",
        "Node.js", "Express.js", "MongoDB", "Git"
    ],

    "Software Engineer": [
        "Python", "Java", "Data Structures and Algorithms",
        "DBMS", "Operating Systems", "Git"
    ],

    "Data Analyst": [
        "Python", "SQL", "Excel", "Statistics",
        "Data Visualization"
    ],

    "Data Scientist": [
        "Python", "SQL", "Statistics",
        "Machine Learning", "Data Visualization"
    ],

    "Machine Learning Engineer": [
        "Python", "Machine Learning", "SQL",
        "Data Structures and Algorithms"
    ],

    "DevOps Engineer": [
        "Linux", "Git", "Docker",
        "AWS", "Python", "CI/CD"
    ]
}


def normalize_skill(skill):
    skill = skill.lower().strip()

    aliases = {
        "react.js": "react",
        "react": "react",
        "node.js": "node",
        "node": "node",
        "express.js": "express",
        "express": "express",
        "data structures and algorithms": "dsa",
        "data structures": "dsa",
        "sql": "sql",
        "mysql": "sql",
        "mongodb": "mongodb",
        "javascript": "javascript",
        "html": "html",
        "css": "css",
        "git": "git",
        "python": "python",
        "java": "java"
    }

    return aliases.get(skill, skill)


def clean_extracted_text(text):
    text = text.replace("\x7f", "•")

    text = re.sub(
        r"[\x00-\x08\x0b\x0c\x0e-\x1f]",
        "",
        text
    )

    return text.strip()


def process_pdf(contents):
    pdf = PdfReader(BytesIO(contents))

    if pdf.is_encrypted:
        raise ValueError("Password-protected PDFs are not supported.")

    if len(pdf.pages) > MAX_PAGES:
        raise ValueError("Resume cannot contain more than 20 pages.")

    extracted_text = ""

    for page in pdf.pages:
        extracted_text += (page.extract_text() or "") + "\n"

    extracted_text = clean_extracted_text(extracted_text)

    if not extracted_text:
        raise ValueError(
            "No readable text found. Scanned PDFs require OCR."
        )

    return extracted_text, len(pdf.pages)


def calculate_job_match(skills, job_role):

    required_skills = ROLE_REQUIREMENTS.get(job_role)

    if not required_skills:
        raise ValueError("Unsupported job role selected.")

    extracted_skills = [
        skill
        for category_skills in skills.values()
        for skill in category_skills
    ]

    normalized_extracted = {
        normalize_skill(skill)
        for skill in extracted_skills
    }

    matched_skills = []
    missing_skills = []

    for required_skill in required_skills:

        normalized_required = normalize_skill(required_skill)

        if normalized_required in normalized_extracted:
            matched_skills.append(required_skill)
        else:
            missing_skills.append(required_skill)

    total_required = len(required_skills)

    match_percentage = round(
        (len(matched_skills) / total_required) * 100
    )

    return {
        "job_role": job_role,
        "match_percentage": match_percentage,
        "total_required_skills": total_required,
        "matched_count": len(matched_skills),
        "missing_count": len(missing_skills),
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }


@app.get("/")
def home():
    return {
        "message": "ResumeAI NLP Service is running!",
        "status": "success"
    }


@app.get("/health")
def health_check():
    return {
        "service": "ResumeAI NLP",
        "status": "healthy"
    }


@app.post("/extract-text")
async def extract_resume_text(file: UploadFile = File(...)):

    try:
        if not file.filename or not file.filename.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=400,
                detail="Only PDF files are supported."
            )

        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=400,
                detail="Invalid PDF content type."
            )

        contents = await file.read(MAX_FILE_SIZE + 1)

        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="File size must not exceed 10 MB."
            )

        if not contents:
            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )

        try:
            extracted_text, total_pages = process_pdf(contents)
        except ValueError as error:
            raise HTTPException(status_code=400, detail=str(error))

        return {
            "success": True,
            "filename": file.filename,
            "total_pages": total_pages,
            "extracted_text": extracted_text
        }

    finally:
        await file.close()


@app.post("/extract-skills")
def extract_resume_skills(resume: ResumeText):

    if not resume.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Resume text cannot be empty."
        )

    skills = extract_skills(resume.text)

    total_skills = sum(
        len(category_skills)
        for category_skills in skills.values()
    )

    return {
        "success": True,
        "total_skills": total_skills,
        "skills": skills
    }


@app.post("/analyze-resume")
async def analyze_resume(
    file: UploadFile = File(...),
    job_role: str = Form(...)
):

    try:
        if not file.filename or not file.filename.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=400,
                detail="Only PDF files are supported."
            )

        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=400,
                detail="Invalid PDF content type."
            )

        contents = await file.read(MAX_FILE_SIZE + 1)

        if len(contents) > MAX_FILE_SIZE:
            raise HTTPException(
                status_code=413,
                detail="File size must not exceed 10 MB."
            )

        if not contents:
            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )

        try:
            extracted_text, total_pages = process_pdf(contents)
        except ValueError as error:
            raise HTTPException(status_code=400, detail=str(error))

        skills = extract_skills(extracted_text)

        total_skills = sum(
            len(category_skills)
            for category_skills in skills.values()
        )

        try:
            job_match = calculate_job_match(skills, job_role)
        except ValueError as error:
            raise HTTPException(status_code=400, detail=str(error))

        return {
            "success": True,
            "message": "Resume analyzed successfully!",
            "filename": file.filename,
            "total_pages": total_pages,
            "extracted_text": extracted_text,
            "total_skills": total_skills,
            "skills": skills,
            "job_match": job_match
        }

    finally:
        await file.close()


@app.post("/generate-mcqs")
def generate_resume_mcqs(request: MCQRequest):
    if request.count < 1 or request.count > 20:
        raise HTTPException(
            status_code=400,
            detail="Question count must be between 1 and 20."
        )
    try:
        result = generate_mcqs(
            request.job_role,
            request.difficulty,
            request.count
        )
        return result
    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="127.0.0.1", port=8005)