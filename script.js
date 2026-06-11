// Data layer: stores project information in a structured format
const projects = [
    {
        id: 1,
        name: 'Project 1',
        description: 'This is project 1',
        language: 'javascript',
        difficulty: 'easy',
        tags: ['tag1', 'tag2'],
        url: 'https://github.com/project1'
    },
    {
        id: 2,
        name: 'Project 2',
        description: 'This is project 2',
        language: 'python',
        difficulty: 'medium',
        tags: ['tag3', 'tag4'],
        url: 'https://github.com/project2'
    },
    {
        id: 3,
        name: 'Project 3',
        description: 'This is project 3',
        language: 'java',
        difficulty: 'hard',
        tags: ['tag5', 'tag6'],
        url: 'https://github.com/project3'
    }
];

// State layer: manages filter selections
let languageFilter = 'all';
let difficultyFilter = 'all';

// UI layer: handles rendering of filters and project cards
const projectGrid = document.getElementById('project-grid');

// Logic layer: handles filtering and data transformation
function filterProjects(projects, languageFilter, difficultyFilter) {
    return projects.filter(project => {
        const languageMatch = languageFilter === 'all' || project.language === languageFilter;
        const difficultyMatch = difficultyFilter === 'all' || project.difficulty === difficultyFilter;
        return languageMatch && difficultyMatch;
    });
}

function renderProjectCards(projects) {
    projectGrid.innerHTML = '';
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.classList.add('project-card');
        projectCard.innerHTML = `
            <h2>${project.name}</h2>
            <p>${project.description}</p>
            <p>Language: ${project.language}</p>
            <p>Difficulty: ${project.difficulty}</p>
            <p>Tags: ${project.tags.join(', ')}</p>
            <a href="${project.url}">View on GitHub</a>
        `;
        projectGrid.appendChild(projectCard);
    });
}

// Event listeners
document.getElementById('language').addEventListener('change', event => {
    languageFilter = event.target.value;
    const filteredProjects = filterProjects(projects, languageFilter, difficultyFilter);
    renderProjectCards(filteredProjects);
});

document.getElementById('difficulty').addEventListener('change', event => {
    difficultyFilter = event.target.value;
    const filteredProjects = filterProjects(projects, languageFilter, difficultyFilter);
    renderProjectCards(filteredProjects);
});

// Initial render
const filteredProjects = filterProjects(projects, languageFilter, difficultyFilter);
renderProjectCards(filteredProjects);