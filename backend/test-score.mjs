import { calculateMatchScore } from "./services/scoreService.js";

try {
  calculateMatchScore({
    jobSkills: [
      { skill: "Python", importance: "Required" }
    ],
    matchedSkills: ["Python"],
    partialSkills: [],
    missingSkills: ["Python"]
  });

  console.log("FAILED: Invalid classification was accepted.");

} catch (error) {
  console.log(error.message);
}
