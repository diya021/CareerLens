
# CareerLens AI - Backend API Documentation

## Base URL
http://localhost:5000

## 1. Health Check
GET /api/health

## 2. Career Analysis - Text Resume
POST /api/career-analyze

Content-Type: application/json

Request:
{
  "resumeText": "Resume content here",
  "jobDescription": "Job description here"
}

## 3. Career Analysis - PDF Resume
POST /api/career-analyze-pdf

Content-Type: multipart/form-data

Fields:
- resume: PDF file (maximum 5 MB)
- jobDescription: Job description text

## Response
- success
- resumeSkills
- jobSkills
- matchedSkills
- partialSkills
- missingSkills
- skillGapPriority
- roadmap
- interviewQuestions
- resumeSuggestions
- matchScore

## 4. Existing Text Summarizer
POST /api/analyze

## Important
- Backend runs on port 5000.
- Do not expose Gemini API keys in frontend code.
- PDF upload field name must be "resume".
