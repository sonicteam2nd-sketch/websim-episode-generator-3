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
  { id: "loc11", name: "Trash Town", description: "The 'deep end' of the city, resembling an extremely poor neighborhood that has seen much better days." },
  { id: "loc12", name: "Sprunkville Inn", description: "A local lodging place for visitors. It features a moderately sized swimming pool." },
  { id: "loc13", name: "Corn Maze", description: "A complex network of paths cut into a tall cornfield, designed for navigation and puzzles." },
  { id: "loc14", name: "The Airport", description: "A massive transportation facility with terminals, runways, and constant air traffic." },
  { id: "loc15", name: "Sprunkville Slots", description: "A noisy and bright casino filled with various slot machines and games of chance." },
  { id: "loc16", name: "Community Building", description: "A public space used for local town meetings, indoor events, and community gatherings." },
  { id: "loc17", name: "The Garden", description: "A beautiful, well-maintained area featuring diverse flora, stone paths, and peaceful seating." },
  { id: "loc18", name: "The Mall", description: "A large multi-story shopping center housing various retail stores, kiosks, and food courts." },
  { id: "loc19", name: "Get & Go", description: "A typical roadside gas station and convenience store, often smelling of gasoline and cheap coffee." },
  { id: "loc20", name: "Abgerny Arcade", description: "A vibrant, two-story entertainment center packed with neon lights and rows of classic and modern arcade cabinets." },
  { id: "loc21", name: "Butchers Store", description: "A cold, sterile shop specializing in various cuts of meat, featuring heavy cleavers and large walk-in freezers." },
  { id: "loc22", name: "Jacks Blaster Bargain", description: "A local firearm store offering a wide variety of blasters and tactical gear for the discerning customer." },
  { id: "loc23", name: "Hartys Luxury", description: "A high-end, fancy restaurant with white tablecloths, crystal chandeliers, and an air of extreme exclusivity." },
  { id: "loc24", name: "The Smash-Yard", description: "A chaotic junkyard functioning as a maze of crushed cars and literal tons of trash; it smells strongly of garbage." },
  { id: "loc25", name: "Dannys Discounts", description: "A generic, average retail store that sells a bit of everything at mediocre prices." },
  { id: "loc26", name: "The Merchantsplace", description: "A bustling outside area densely packed with colorful market stands, vendors, and eager shoppers." },
  { id: "loc27", name: "The Treehouse", description: "A sturdy, elevated wooden structure nestled high in the branches of a large tree, serving as a private hangout." },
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
  selectAll.className = 'select-all-section-loc select-all-section'; // Inherit styling
  selectAll.textContent = 'Select All';
  selectAll.style.flex = '1';

  const unselectAll = document.createElement('button');
  unselectAll.className = 'unselect-all-section-loc unselect-all-section'; // Inherit styling
  unselectAll.textContent = 'Unselect All';
  unselectAll.style.flex = '1';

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