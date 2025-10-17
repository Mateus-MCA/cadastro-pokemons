import styles from './PokemonList.module.css';

const PokemonList = ({ pokemons }) => {
  if (pokemons.length === 0) {
    return null;
  }

  return (
    <div className={styles.pokemonListContainer}>
      <h2>Pokémons Cadastrados</h2>
      <div className={styles.pokemonGrid}>
        {pokemons.map((pokemon) => (
          <div key={pokemon.id} className={styles.pokemonCard}>
            <h3>{pokemon.name}</h3>
            <p>
              <strong>Tipo:</strong> {pokemon.type}
            </p>
            <p>
              <strong>Descrição:</strong> {pokemon.description || "N/A"}
            </p>
            <div>
              <strong>Poder:</strong>
              <div className={styles.powerBar}>
                <div
                  className={styles.powerBarFill}
                  style={{ width: `${pokemon.power}%` }}
                >
                  {pokemon.power}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PokemonList;
