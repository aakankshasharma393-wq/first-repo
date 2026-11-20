const pokedexContainer = document.getElementById("pokedex");
const loader = document.getElementById("loader");
const searchInput = document.getElementById("Search");

let allPokemon = []; // Stores the 25 Pokémon for live search

async function fetchFirst25Pokemon() {
  try {
    // 1. Fetch the first 25 Pokémon URLs
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=25");
    const data = await response.json();

    // 2. Fetch full details for all 25 in parallel
    const promises = data.results.map((p) =>
      fetch(p.url).then((res) => res.json()),
    );
    allPokemon = await Promise.all(promises);

    // 3. Hide the loader GIF and "Fetching data..." text
    loader.style.display = "none";

    // 4. Render the cards
    displayPokemon(allPokemon);
  } catch (error) {
    console.error("Error fetching Pokémon:", error);
    document.querySelector(".loading-text").textContent =
      "Failed to fetch data.";
  }
}

function displayPokemon(pokemonList) {
  pokedexContainer.innerHTML = "";

  pokemonList.forEach((pokemon) => {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const name = pokemon.name;
    const imageUrl = pokemon.sprites.other["official-artwork"].front_default;

    const typesHtml = pokemon.types
      .map(
        (t) => `<span class="type-badge ${t.type.name}">${t.type.name}</span>`,
      )
      .join("");

    card.innerHTML = `
      <h2>${name}</h2>
      <img src="${imageUrl}" alt="Official artwork of ${name}" />
      <div class="types">${typesHtml}</div>
    `;

    pokedexContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = allPokemon.filter((p) =>
    p.name.toLowerCase().includes(searchTerm),
  );
  displayPokemon(filtered);
});

fetchFirst25Pokemon();
