// Import required libraries
const fetch = require('node-fetch');

// GitHub API endpoint and token
const githubApiEndpoint = 'https://api.github.com';
const githubToken = 'YOUR_GITHUB_TOKEN'; // Replace with your GitHub token

// Function to fetch repositories from GitHub API
async function fetchRepositories() {
  const response = await fetch(`${githubApiEndpoint}/repos`, {
    headers: {
      Authorization: `Bearer ${githubToken}`,
      'Content-Type': 'application/json',
    },
  });
  const repositories = await response.json();
  return repositories;
}

// Function to get repository metadata
async function getRepositoryMetadata(repository) {
  const response = await fetch(`${githubApiEndpoint}/repos/${repository.owner.login}/${repository.name}`, {
    headers: {
      Authorization: `Bearer ${githubToken}`,
      'Content-Type': 'application/json',
    },
  });
  const metadata = await response.json();
  return metadata;
}

// Function to handle API rate limits
async function handleRateLimit(response) {
  if (response.status === 403) {
    const retryAfter = response.headers.get('Retry-After');
    console.log(`Rate limit exceeded. Retrying after ${retryAfter} seconds.`);
    await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
    return await fetch(response.url, {
      headers: response.headers,
    });
  }
  return response;
}

// Fetch repositories and display metadata
async function displayRepositories() {
  try {
    const repositories = await fetchRepositories();
    const repositoryMetadata = await Promise.all(repositories.map((repository) => getRepositoryMetadata(repository)));
    repositoryMetadata.forEach((metadata) => {
      console.log(`Repository: ${metadata.name}`);
      console.log(`Stars: ${metadata.stargazers_count}`);
      console.log(`Description: ${metadata.description}`);
      console.log('---');
    });
  } catch (error) {
    console.error(error);
  }
}

displayRepositories();