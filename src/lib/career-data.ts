export const CAREER_DOMAINS = [
  "AI/ML",
  "Web Development",
  "Data Science",
  "Cyber Security",
  "Cloud Computing",
  "Mobile Development"
];

export const DOMAIN_SKILLS: Record<string, string[]> = {
  "AI/ML": ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "Calculus", "Probability", "NLP", "Computer Vision", "Deep Learning"],
  "Web Development": ["JavaScript", "HTML", "CSS", "React", "Node.js", "Express", "MongoDB", "SQL", "TypeScript", "Next.js"],
  "Data Science": ["Python", "R", "Pandas", "NumPy", "Matplotlib", "Statistics", "Machine Learning", "Big Data", "SQL", "Data Visualization"],
  "Cyber Security": ["Network Security", "Cryptography", "Penetration Testing", "Ethical Hacking", "Linux", "OWASP", "Firewalls", "Security Auditing"],
  "Cloud Computing": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Serverless", "Terraform", "Cloud Architecture", "Linux"],
  "Mobile Development": ["Swift", "Kotlin", "React Native", "Flutter", "iOS Development", "Android Development", "Mobile UI/UX", "Firebase"]
};

export const COURSE_MAPPINGS: Record<string, string[]> = {
  "Python": ["Google IT Automation with Python (Coursera)", "Python for Everybody (University of Michigan)"],
  "React": ["Modern React with Redux (Udemy)", "Front-End Web Development with React (Coursera)"],
  "AWS": ["AWS Certified Cloud Practitioner (A Cloud Guru)", "AWS Solutions Architect Associate (Udemy)"],
  "Machine Learning": ["Machine Learning Specialization (Andrew Ng - Coursera)", "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow (Book)"],
  "Cyber Security": ["Introduction to Cyber Security (Cisco)", "CompTIA Security+ Certification (CompTIA)"],
  "Node.js": ["The Complete Node.js Developer Course (Udemy)", "Back-End Web Development with Node.js and Express (Coursera)"]
};

export function extractSkillsFromText(text: string): string[] {
  const allPossibleSkills = Object.values(DOMAIN_SKILLS).flat();
  const uniqueSkillsSet = new Set(allPossibleSkills);
  const foundSkills: string[] = [];
  
  const normalizedText = text.toLowerCase();
  
  uniqueSkillsSet.forEach(skill => {
    // Basic word match with word boundaries
    const regex = new RegExp(`\\b${skill.toLowerCase()}\\b`, 'i');
    if (regex.test(normalizedText)) {
      foundSkills.push(skill);
    }
  });
  
  return [...new Set(foundSkills)];
}

export function predictDomain(skills: string[]): { domain: string; confidence: number; matchScore: number } {
  let bestDomain = CAREER_DOMAINS[0];
  let maxMatch = -1;
  let matchScores: Record<string, number> = {};

  CAREER_DOMAINS.forEach(domain => {
    const required = DOMAIN_SKILLS[domain];
    const matches = skills.filter(s => required.includes(s)).length;
    const score = (matches / required.length) * 100;
    matchScores[domain] = score;
    if (score > maxMatch) {
      maxMatch = score;
      bestDomain = domain;
    }
  });

  return {
    domain: bestDomain,
    confidence: Math.min(Math.round(maxMatch * 1.2), 98), // Simulated confidence
    matchScore: Math.round(maxMatch)
  };
}