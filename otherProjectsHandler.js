export function setupOtherProjects() {
  const otherProjectsButton = document.getElementById('other-projects-button');
  const otherProjectsOverlay = document.getElementById('other-projects-overlay');
  const closeOtherProjectsButton = document.getElementById('close-other-projects');
  const projectsListDiv = document.getElementById('projects-list');

  const projects = [
    {
      name: "Smiling Critters Episode Generator",
      description: "Generate episodes for the Smiling Critters from Poppy Playtime Chapter 3.",
      url: "https://websim.com/@RabieBubFan/smiling-critters-episode-generator"
    },
    {
      name: "Ship Story Generator",
      description: "Create a love story between two characters you choose!",
      url: "https://websim.com/@RabieBubFan/ship-story-generator"
    },
    {
      name: "ABGER - AI-Based Game Engine (R)",
      description: "An experimental AI-based game engine where you describe game elements.",
      url: "https://websim.com/@RabieBubFan/abger"
    },
    // Add more projects here as needed
  ];

  function renderProjects() {
    projectsListDiv.innerHTML = '';
    projects.forEach(project => {
      const projectItem = document.createElement('div');
      projectItem.classList.add('project-item');
      projectItem.innerHTML = `
        <a href="${project.url}" target="_blank">${project.name}</a>
        <p>${project.description}</p>
      `;
      projectsListDiv.appendChild(projectItem);
    });
  }

  otherProjectsButton.addEventListener('click', () => {
    renderProjects(); // Render projects every time it's opened to ensure freshness
    otherProjectsOverlay.style.display = 'flex';
  });

  closeOtherProjectsButton.addEventListener('click', () => {
    otherProjectsOverlay.style.display = 'none';
  });

  otherProjectsOverlay.addEventListener('click', (event) => {
    if (event.target === otherProjectsOverlay) {
      otherProjectsOverlay.style.display = 'none';
    }
  });
}