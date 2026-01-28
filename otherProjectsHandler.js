export function setupOtherProjects() {
  const otherProjectsOverlay = document.getElementById('other-projects-overlay');
  
  otherProjectsOverlay.innerHTML = `
    <div id="other-projects-box">
      <button id="close-other-projects">&times;</button>
      <h2>Other Projects</h2>
      <p>Check out some of my other fun projects:</p>
      <ul id="other-projects-list"></ul>
    </div>
  `;

  const otherProjectsButton = document.getElementById('other-projects-button');
  const closeOtherProjectsButton = document.getElementById('close-other-projects');
  const otherProjectsList = document.getElementById('other-projects-list');

  const projects = [
    { name: "Smiling Critters Episode Generator", url: "https://websim.com/@RabieBubFan/smiling-critters-episode-generator" },
    { name: "Ship Story Generator", url: "https://websim.com/@RabieBubFan/ship-story-generator" },
    { name: "Abgerny Episode Generator", url: "https://websim.com/@RabieBubFan/abger" },
    { name: "One Night: Throw Hands", url: "https://websim.com/@RabieBubFan/one-night-throw-hands" },
  ];

  function renderProjects() {
    otherProjectsList.innerHTML = ''; // Clear existing list
    projects.forEach(project => {
      const listItem = document.createElement('li');
      const link = document.createElement('a');
      link.href = project.url;
      link.textContent = project.name;
      link.target = "_blank"; // Open in new tab
      listItem.appendChild(link);
      otherProjectsList.appendChild(listItem);
    });
  }

  otherProjectsButton.addEventListener('click', () => {
    renderProjects(); // Render projects every time the menu is opened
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