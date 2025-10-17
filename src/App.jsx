import { useState, useEffect } from 'react';
import PokemonForm from './components/PokemonForm/PokemonForm';
import PokemonList from './components/PokemonList/PokemonList';

import './App.css';

function App() {
  const [pokemons, setPokemons] = useState(() => {
    const storedPokemons = sessionStorage.getItem('pokemons');
    return storedPokemons ? JSON.parse(storedPokemons) : [];
  });

  useEffect(() => {
    sessionStorage.setItem('pokemons', JSON.stringify(pokemons));
  }, [pokemons]);

  const addPokemon = (pokemon) => {
    setPokemons([...pokemons, pokemon]);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Cadastro de Pokémons</h1>
      </header>
      <main>
        <PokemonForm onAddPokemon={addPokemon} />
        <PokemonList pokemons={pokemons} />
      </main>
    </div>
  );
}

export default App;
