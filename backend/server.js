
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { summarizeText } from "./services/aiService.js";
// import { analyzeCareer } from "./services/careerLensService.js";

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Home route
// app.get("/", (req, res) => {
//   res.send("Mini AI Analyzer Backend is Running!");
// });

// // Health check
// app.get("/api/health", (req, res) => {
//   res.json({
//     success: true,
//     message: "Backend is working properly!"
//   });
// });

// // AI analysis API
// app.post("/api/analyze", async (req, res) => {
//   try {
//     const { text } = req.body;

//     if (!text || typeof text !== "string" || !text.trim()) {
//       return res.status(400).json({
//         success: false,
//         message: "Please provide some text."
//       });
//     }

//     const summary = await summarizeText(text);

//     res.json({
//       success: true,
//       summary: summary
//     });

//   } catch (error) {
//     console.error("AI Error:", error);

//     res.status(500).json({
//       success: false,
//       message: "AI analysis failed. Check the backend terminal."
//     });
//   }
// });

// // CareerLens analysis API
// app.post("/api/career-analyze", async (req, res) => {
//   try {
//     const { resumeText, jobDescription } = req.body;

//     if (!resumeText || !jobDescription) {
//       return res.status(400).json({
//         success: false,
//         message: "Resume and job description are required."
//       });
//     }

//     const result = await analyzeCareer(resumeText, jobDescription);

//     res.json({
//       success: true,
//       ...result
//     });

//   } catch (error) {
//     console.error("CareerLens Error:", error.message);

//     res.status(500).json({
//       success: false,
//       message: "Career analysis failed. Please try again."
//     });
//   }
// });
// const PORT = 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
// new version of the code is available in the backend/server.js file.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";

import { extractTextFromPDF } from "./utils/pdfService.js";
import { summarizeText } from "./services/aiService.js";
import { analyzeCareer } from "./services/careerLensService.js";

dotenv.config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CareerLens AI backend is running."
  });
});

// Existing Mini AI Analyzer endpoint
app.post("/api/analyze", async (req, res) => {
  try {
    const { text } = req.body;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid text is required."
      });
    }

    const summary = await summarizeText(text);

    return res.json({
      success: true,
      summary
    });

  } catch (error) {
    console.error("Summary Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Text analysis failed. Please try again."
    });
  }
});

// CareerLens AI endpoint
app.post("/api/career-analyze", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (
      typeof resumeText !== "string" ||
      typeof jobDescription !== "string" ||
      !resumeText.trim() ||
      !jobDescription.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid resume and job description are required."
      });
    }

    const result = await analyzeCareer(
      resumeText,
      jobDescription
    );

    return res.json({
      success: true,
      ...result
    });

   } catch (error) {
  console.error("CareerLens Error:", error.message);

  const isInputError =
    error.message.includes("too long") ||
    error.message.includes("required");

  return res.status(isInputError ? 400 : 500).json({
    success: false,
    message: isInputError
      ? error.message
      : "Career analysis failed. Please try again."
  });
}
});


// CareerLens AI - PDF Resume Analysis
app.post(
  "/api/career-analyze-pdf",
  (req, res, next) => {
    upload.single("resume")(req, res, (error) => {
      if (error) {
        const status = error instanceof multer.MulterError
          ? error.code === "LIMIT_FILE_SIZE" ? 413 : 400
          : 400;

        return res.status(status).json({
          success: false,
          message: error.code === "LIMIT_FILE_SIZE"
            ? "PDF file must be 5 MB or smaller."
            : error.message
        });
      }

      next();
    });
  },
  async (req, res) => {
    try {
      const { jobDescription } = req.body;

      // 1. Validate PDF upload
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please upload a PDF resume."
        });
      }

      // 2. Validate PDF content signature
      const header = req.file.buffer
        .subarray(0, 1024)
        .toString("latin1");

      if (!header.includes("%PDF-")) {
        return res.status(400).json({
          success: false,
          message: "Invalid PDF file."
        });
      }

      // 3. Validate job description
      if (
        typeof jobDescription !== "string" ||
        !jobDescription.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Valid job description is required."
        });
      }

      // 4. Extract text from PDF
      const resumeText = await extractTextFromPDF(
        req.file.buffer
      );

      // 5. Analyze extracted resume text using existing AI service
      const result = await analyzeCareer(
        resumeText,
        jobDescription
      );

      // 6. Return structured result
      return res.json({
        success: true,
        ...result
      });

    } catch (error) {
      console.error("PDF Career Analysis Error:", error.message);

      const isInputError =
        error.message.includes("too long") ||
        error.message.includes("required") ||
        error.message.includes("No readable text");

      return res.status(isInputError ? 400 : 500).json({
        success: false,
        message: isInputError
          ? error.message
          : "PDF career analysis failed. Please try again."
      });
    }
  }
);


// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// Multer setup for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are allowed."));
    }

    cb(null, true);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
