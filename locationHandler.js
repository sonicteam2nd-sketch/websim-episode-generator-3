export const locations = [
  { id: "loc1", name: "Grassy Plains", description: "A wide, open field of lush green grass under a clear sky." },
  { id: "loc2", name: "Sprunkville City", description: "The bustling heart of the town, filled with shops, cars, and urban life." },
  { id: "loc3", name: "Sprunkville Outskirts", description: "The quiet, industrial or residential edges of the city." },
  { id: "loc4", name: "The Park", description: "A peaceful area with benches, trees, and a small pond." },
  { id: "loc5", name: "Funfair", description: "A colorful and loud carnival area with rides, games, and snack stands." },
  { id: "loc6", name: "The Laboratory", description: "A high-tech facility filled with scientific equipment and mysterious experiments." },
  { id: "loc7", name: "Sherrifs Building", description: "The center of local law enforcement, featuring offices and holding cells." },
  { id: "loc8", name: "The Forest", description: "A dense and potentially mysterious woods filled with tall trees." },
  { id: "loc9", name: "The Farm", description: "A rustic area with barns, fields, and agricultural equipment." },
  { id: "loc10", name: "The Subway Station", description: "An underground transit hub with tracks, platforms, and tiles." },
];

export function renderLocations() {
  const container = document.getElementById('location-sections-container');
  if (!container) return;
  
  // Only render once
  if (container.children.length > 0) return;

  const section = document.createElement('div');
  section.className = 'character-section'; // Re-use character styling
  section.id = 'locations-section';

  const h2 = document.createElement('h2');
  h2.textContent = 'Locations';
  
  const search = document.createElement('input');
  search.type = 'text';
  search.className = 'search-bar';
  search.placeholder = 'Search locations...';
  
  const buttonContainer = document.createElement('div');
  buttonContainer.className = 'section-buttons-container';

  const selectAll = document.createElement('button');
  selectAll.className = 'select-all-section-loc';
  selectAll.textContent = 'Select All';
  selectAll.style.cssText = 'flex: 1; padding: 6px 12px; font-size: 14px; background-color: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;';

  const unselectAll = document.createElement('button');
  unselectAll.className = 'unselect-all-section-loc';
  unselectAll.textContent = 'Unselect All';
  unselectAll.style.cssText = 'flex: 1; padding: 6px 12px; font-size: 14px; background-color: #f44336; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 500;';

  buttonContainer.appendChild(selectAll);
  buttonContainer.appendChild(unselectAll);
  
  const list = document.createElement('div');
  list.className = 'character-list'; // Re-use list styling
  list.id = 'list-locations';

  locations.forEach(loc => {
    const item = document.createElement('div');
    item.className = 'character-item-container';
    
    item.innerHTML = `
      <div class="character-row">
        <input type="checkbox" id="${loc.id}" name="location" value="${loc.name}">
        <label for="${loc.id}">${loc.name}</label>
      </div>
      <div class="character-description">${loc.description}</div>
    `;
    list.appendChild(item);
  });

  section.appendChild(h2);
  section.appendChild(search);
  section.appendChild(buttonContainer);
  section.appendChild(list);
  container.appendChild(section);

  // Event Listeners
  h2.addEventListener('click', () => section.classList.toggle('collapsed'));
  
  search.addEventListener('input', () => {
    const term = search.value.toLowerCase();
    list.querySelectorAll('.character-item-container').forEach(item => {
      const name = item.querySelector('label').textContent.toLowerCase();
      item.style.display = name.includes(term) ? '' : 'none';
    });
  });

  selectAll.addEventListener('click', () => {
    list.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        if (cb.closest('.character-item-container').style.display !== 'none') {
            cb.checked = true;
        }
    });
  });

  unselectAll.addEventListener('click', () => {
    list.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  });
}

export function getSelectedLocations() {
    const checked = document.querySelectorAll('input[name="location"]:checked');
    return Array.from(checked).map(cb => {
        const loc = locations.find(l => l.name === cb.value);
        return { name: loc.name, description: loc.description };
    });
}