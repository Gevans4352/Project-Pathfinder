import { projects } from './data.js';

// Render project cards
function renderProjects(projects) {
  const projectContainer = document.getElementById('project-container');
  projectContainer.innerHTML = '';

  projects.forEach((project) => {
    const projectCard = document.createElement('div');
    projectCard.classList.add('project-card');

    const projectName = document.createElement('h2');
    projectName.textContent = project.name;

    const projectDescription = document.createElement('p');
    projectDescription.textContent = project.description;

    const projectTags = document.createElement('ul');
    project.tags.forEach((tag) => {
      const tagItem = document.createElement('li');
      tagItem.textContent = tag;
      projectTags.appendChild(tagItem);
    });

    const projectUrl = document.createElement('a');
    projectUrl.href = project.url;
    projectUrl.textContent = 'View on GitHub';

    projectCard.appendChild(projectName);
    projectCard.appendChild(projectDescription);
    projectCard.appendChild(projectTags);
    projectCard.appendChild(projectUrl);

    projectContainer.appendChild(projectCard);
  });
}

// Filter projects by language and difficulty
function filterProjects(projects, language, difficulty) {
  return projects.filter((project) => {
    return (language === '' || project.language === language) && (difficulty === '' || project.difficulty === difficulty);
  });
}

// Initialize project rendering
renderProjects(projects);

// Add event listeners for filter changes
document.getElementById('language-filter').addEventListener('change', (e) => {
  const language = e.target.value;
  const difficulty = document.getElementById('difficulty-filter').value;
  const filteredProjects = filterProjects(projects, language, difficulty);
  renderProjects(filteredProjects);
});

document.getElementById('difficulty-filter').addEventListener('change', (e) => {
  const difficulty = e.target.value;
  const language = document.getElementById('language-filter').value;
  const filteredProjects = filterProjects(projects, language, difficulty);
  renderProjects(filteredProjects);
});