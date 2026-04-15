async function buscarPokemon(){
  const nome = document.getElementById("pokemonInput").value.toLowerCase();
  const resultado = document.getElementById("resultado");
  const erro = document.getElementById("erro");

  resultado.innerHTML = "";
  erro.textContent = "";

  if (!nome){
    erro.textContent = "Digite o nome de um Pokémon!";
    return;
  }

  try{
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
    
    if (!response.ok){
      throw new Error("Pokémon não encontrado");
    }

    const data = await response.json();

    resultado.innerHTML = `
      <h2>${data.name.toUpperCase()}</h2>
      <img src="${data.sprites.front_default}" alt="${data.name}">
      
      <div class="info">
        <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
        <p><strong>Altura:</strong> ${data.height}</p>
        <p><strong>Peso:</strong> ${data.weight}</p>
      </div>
    `;

  } catch (err){
    erro.textContent = err.message;
  }
}