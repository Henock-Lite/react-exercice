import React, { useState } from "react";

const App = () => {
  const [fruits, setFruits] = useState([
    { id: 1, nom: "Abricot" },
    { id: 2, nom: "Banane" },
    { id: 3, nom: "cerise" },
  ]);

  const [newfrut, setnewFrut] = useState("");

  const handledelete = (id) => {
    setFruits(fruits.filter((fruit) => fruit.id !== id));
  };

  const Handlesubmit = (e) => {
    e.preventDefault();

    //1. copie du state
    //2. manipulation sur la copie du state
    //3. modiffier le state avec setter
    
    const fruitscopy = [...fruits];
    const id = new Date().getTime;
    const nom = newfrut;
    fruitscopy.push({ id: id, nom: nom });
    setFruits(fruitscopy);
    setnewFrut("");
    
  };
  const handlechange = (e) => {
    setnewFrut(e.target.value);
  };
  return (
    <div>
      <h1>Listes de fruits </h1>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>
            {fruit.nom}
            <button onClick={() => handledelete(fruit.id)}>x</button>
          </li>
        ))}
      </ul>

      <form action="submit" onSubmit={Handlesubmit}>
        <input
          type="text"
          placeholder="ajouter un fruit"
          onChange={handlechange}
        />
        <button>ajouter +</button>
        <br />
      </form>
    </div>
  );
};

export default App;
