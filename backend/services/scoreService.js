
export function calculateMatchScore(result) {
  // 1. Get skill data
  const {
    jobSkills,
    matchedSkills,
    partialSkills,
    missingSkills
  } = result;

  // 2. Validate arrays
  if (
    !Array.isArray(jobSkills) ||
    !Array.isArray(matchedSkills) ||
    !Array.isArray(partialSkills) ||
    !Array.isArray(missingSkills)
  ) {
    throw new Error("Invalid skill analysis data.");
  }

  if (jobSkills.length === 0) {
    throw new Error("No job skills available.");
  }

  // 3. Normalize skill names
  const normalize = (skill) => {
    if (typeof skill !== "string" || !skill.trim()) {
      throw new Error("Invalid skill name.");
    }

    return skill.trim().toLowerCase().replace(/\s+/g, " ");
  };

  // 4. Create skill classification sets
  const matchedSet = new Set(
    matchedSkills.map(normalize)
  );

  const partialSet = new Set(
    partialSkills.map((item) => {
      if (!item || typeof item !== "object") {
        throw new Error("Invalid partial skill data.");
      }

      return normalize(item.skill);
    })
  );

  const missingSet = new Set(
    missingSkills.map(normalize)
  );

  // 5. Validate duplicate classifications
  const categories = [
    matchedSet,
    partialSet,
    missingSet
  ];

  for (let i = 0; i < categories.length; i++) {
    for (let j = i + 1; j < categories.length; j++) {
      for (const skill of categories[i]) {
        if (categories[j].has(skill)) {
          throw new Error(
            `Skill has multiple classifications: ${skill}`
          );
        }
      }
    }
  }

  // 6. Validate duplicate job skills
  const jobSkillNames = jobSkills.map((item) => {
    if (!item || typeof item !== "object") {
      throw new Error("Invalid job skill data.");
    }

    return normalize(item.skill);
  });

  if (new Set(jobSkillNames).size !== jobSkillNames.length) {
    throw new Error("Duplicate job skills found.");
  }

  // 7. Calculate weighted score
  let earnedPoints = 0;
  let totalWeight = 0;

  for (const item of jobSkills) {
    const skill = normalize(item.skill);

    const importance =
      typeof item.importance === "string"
        ? item.importance.trim().toLowerCase()
        : "";

    let weight;

    // Backend controls skill importance
    if (importance === "required") {
      weight = 3;
    } else if (importance === "preferred") {
      weight = 1;
    } else {
      throw new Error(
        `Invalid importance for skill: ${item.skill}`
      );
    }

    // Every job skill must have exactly one classification
    const classificationCount = [
      matchedSet.has(skill),
      partialSet.has(skill),
      missingSet.has(skill)
    ].filter(Boolean).length;

    if (classificationCount !== 1) {
      throw new Error(
        `Skill must have exactly one classification: ${item.skill}`
      );
    }

    totalWeight += weight;

    if (matchedSet.has(skill)) {
      earnedPoints += weight;
    } else if (partialSet.has(skill)) {
      earnedPoints += weight * 0.5;
    }
  }

  // 8. Prevent invalid calculation
  if (totalWeight === 0) {
    throw new Error("Total skill weight cannot be zero.");
  }

  // 9. Return final percentage
  return Number(
    ((earnedPoints / totalWeight) * 100).toFixed(2)
  );
}
