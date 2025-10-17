import { useState } from "react";
import styles from "./PokemonForm.module.css"; 

const PokemonForm = ({ onAddPokemon }) => {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [power, setPower] = useState(50);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !type) {
      setError("Os campos Nome e Tipo são obrigatórios!");
      setSuccessMessage("");
      setTimeout(() => setError(""), 3000);
      return;
    }

    const newPokemon = { id: Date.now(), name, type, description, power };
    onAddPokemon(newPokemon);

    setName("");
    setType("");
    setDescription("");
    setPower(50);
    setError("");
    setSuccessMessage(`Pokémon "${name}" cadastrado com sucesso! 🙌`);

    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <>
      <div className={styles.toastContainer}>
        {error && <div className={`${styles.toast} ${styles.toastError}`}>{error}</div>}
        {successMessage && (
          <div className={`${styles.toast} ${styles.toastSuccess}`}>{successMessage}</div>
        )}
      </div>

      <div className={styles.formContainer}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Nome do Pokémon</label>
            <input
              id="name"
              type="text"
              className={styles.textInput}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="type">Tipo</label>
            <select
              id="type"
              className={styles.selectInput}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="" disabled>
                Selecione um tipo
              </option>
              <option value="Fogo 🔥">Fogo 🔥</option>
              <option value="Água 🫧">Água 🫧</option>
              <option value="Grama 🌱">Grama 🌱</option>
              <option value="Elétrico ⚡">Elétrico ⚡</option>
              <option value="Psíquico 🧠">Psíquico 🧠</option>
              <option value="Pedra 🪨">Pedra 🪨</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description">Descrição</label>
            <textarea
              id="description"
              className={styles.textareaInput}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="power">Poder: {power}</label>
            <input
              id="power"
              type="range"
              className={styles.rangeInput}
              min="0"
              max="100"
              value={power}
              onChange={(e) => setPower(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Cadastrar Pokémon
          </button>
        </form>
      </div>
    </>
  );
};

export default PokemonForm;
