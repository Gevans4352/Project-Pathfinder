// Define ranking factors
const rankingFactors = {
  difficulty: 0.3,
  popularity: 0.2,
  relevance: 0.5
};

// Create scoring logic
function calculateScore(project, filters) {
  let score = 0;
  if (filters.language && project.language === filters.language) {
    score += rankingFactors.relevance;
  }
  if (filters.difficulty && project.difficulty === filters.difficulty) {
    score += rankingFactors.difficulty;
  }
  // Add more conditions as needed
  return score;
}

// Test ranking output on sample dataset
function rankProjects(projects, filters) {
  return projects.map(project => ({
    ...project,
    score: calculateScore(project, filters)
  })).sort((a, b) => b.score - a.score);
}

// Update the filter handling to use the new ranking system
function updateProjectList(filters) {
  const rankedProjects = rankProjects(projects, filters);
  const projectList = document.getElementById('project-list');
  projectList.innerHTML = '';
  rankedProjects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.classList.add('project-card');
    projectCard.innerHTML = `
      <h2>${project.name}</h2>
      <p>${project.description}</p>
      <p>Language: ${project.language}</p>
      <p>Difficulty: ${project.difficulty}</p>
      <a href="${project.url}">View on GitHub</a>
    `;
    projectList.appendChild(projectCard);
  });
}

// Update the filter event listeners to use the new ranking system
document.getElementById('language-filter').addEventListener('change', (e) => {
  const filters = {
    language: e.target.value,
    difficulty: document.getElementById('difficulty-filter').value
  };
  updateProjectList(filters);
});

document.getElementById('difficulty-filter').addEventListener('change', (e) => {
  const filters = {
    language: document.getElementById('language-filter').value,
    difficulty: e.target.value
  };
  updateProjectList(filters);
});