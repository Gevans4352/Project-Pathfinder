// Define the unified project schema
const projectSchema = {
  id: '',
  name: '',
  description: '',
  language: '',
  difficulty: '',
  tags: [],
  url: '',
  identifiers: {
    github: '',
    npm: '',
    docker: ''
  },
  metadata: {
    created: '',
    updated: '',
    contributors: []
  }
};

// Example project data following the unified schema
const projects = [
  {
    id: 'project-1',
    name: 'Project 1',
    description: 'This is project 1',
    language: 'JavaScript',
    difficulty: 'Easy',
    tags: ['tag1', 'tag2'],
    url: 'https://github.com/project1',
    identifiers: {
      github: 'project1',
      npm: 'project1',
      docker: 'project1'
    },
    metadata: {
      created: '2022-01-01',
      updated: '2022-01-01',
      contributors: ['Contributor 1', 'Contributor 2']
    }
  },
  {
    id: 'project-2',
    name: 'Project 2',
    description: 'This is project 2',
    language: 'Python',
    difficulty: 'Medium',
    tags: ['tag3', 'tag4'],
    url: 'https://github.com/project2',
    identifiers: {
      github: 'project2',
      npm: 'project2',
      docker: 'project2'
    },
    metadata: {
      created: '2022-01-02',
      updated: '2022-01-02',
      contributors: ['Contributor 3', 'Contributor 4']
    }
  }
];

export { projectSchema, projects };