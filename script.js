// Add a function to sort projects by difficulty level
function sortProjectsByDifficulty(projects) {
  return projects.sort((a, b) => {
    const difficultyLevels = ['easy', 'medium', 'hard'];
    return difficultyLevels.indexOf(a.difficulty) - difficultyLevels.indexOf(b.difficulty);
  });
}

// Add a function to toggle sorting
let isSortedByDifficulty = false;
function toggleSorting(projects) {
  if (isSortedByDifficulty) {
    // Reset sorting
    isSortedByDifficulty = false;
    return projects;
  } else {
    // Sort by difficulty
    isSortedByDifficulty = true;
    return sortProjectsByDifficulty(projects);
  }
}

// Define “trending” criteria
function getTrendingProjects(projects) {
  const trendingProjects = projects.filter(project => project.tags.includes('trending'));
  return trendingProjects;
}

// Add scoring or sorting logic
function scoreProjects(projects) {
  projects.forEach(project => {
    project.score = 0;
    if (project.tags.includes('trending')) {
      project.score += 1;
    }
    if (project.difficulty === 'easy') {
      project.score += 1;
    }
  });
  return projects.sort((a, b) => b.score - a.score);
}

// Display trending section in UI
function displayTrendingProjects(projects) {
  const trendingProjects = getTrendingProjects(projects);
  const trendingSection = document.getElementById('trending-projects');
  trendingSection.innerHTML = '';
  trendingProjects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.innerHTML = `
      <h2>${project.name}</h2>
      <p>${project.description}</p>
      <p>Difficulty: ${project.difficulty}</p>
      <p>Tags: ${project.tags.join(', ')}</p>
    `;
    trendingSection.appendChild(projectCard);
  });
}

// Update the renderProjects function to include sorting and trending logic
function renderProjects(projects) {
  const sortedProjects = toggleSorting(projects);
  const scoredProjects = scoreProjects(sortedProjects);
  displayTrendingProjects(scoredProjects);
  const projectGrid = document.getElementById('project-grid');
  projectGrid.innerHTML = '';
  scoredProjects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.innerHTML = `
      <h2>${project.name}</h2>
      <p>${project.description}</p>
      <p>Difficulty: ${project.difficulty}</p>
      <p>Tags: ${project.tags.join(', ')}</p>
    `;
    projectGrid.appendChild(projectCard);
  });
}