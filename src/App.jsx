import { useRef, useState } from "react";
import ItemsList from "./itemsList";

function App() {
  // const marketList = ["Banana", "Maçã", "Carne"];  /não vai reenderizar os itens por não ser uma variavel de estado

  const [marketList, setmarketList] = useState([]);

  const inputAdd = useRef();
  const inputAmont = useRef();
  console.log(inputAdd.current);

  //Hook
  //useState - cria uam variável de estado
  //ele não retorna uma informação, e sim um array [a variavel que armazena a informação, uma função para alterar essa variavel]

  // useRef

  const addElementsList = () => {
    const newList = [...marketList];
    const valueInputText = inputAdd.current.value;
    const ValueInputAmont = inputAmont.current.value;

    const joinValues =
      ValueInputAmont.toString() + " - " + valueInputText.toString();

    console.log(inputAmont.current.value);

    if (joinValues) {
      newList.push(joinValues);
      setmarketList(newList);

      inputAdd.current.value = "";
      ValueInputAmont.current.value = "";

      console.log(newList);
    }
  };

  return (
    <div className="flex w-full max-w-96 flex-col items-center gap-4">
      <h1 className="text-3xl font-bold">Lista de Mercado</h1>

      <div className="flex w-full gap-2">
        <input
          className="w-full rounded-md border border-gray-600 px-2"
          ref={inputAdd}
          type="text"
          placeholder="Digite um item"
        />
        <input
          className="w- max-w-15 rounded-md border border-gray-600 px-2"
          type="number"
          ref={inputAmont}
          min="1"
          step="1"
          placeholder="Qtd"
        />

        <button
          className="cursor-pointer rounded-md bg-gray-800 px-2 text-white transition hover:bg-gray-400"
          onClick={() => addElementsList()}
        >
          Adicionar
        </button>
      </div>

      {/* Unordered list */}
      {marketList.length > 0 ? (
        <ul className="flex w-full flex-col gap-2">
          {marketList.map((itemsList, index) => (
            <ItemsList
              key={index}
              itemsList={itemsList}
              marketList={marketList}
              setmarketList={setmarketList}
            />
          ))}
        </ul>
      ) : (
        <p>Você não tem itens na sua lista</p>
      )}
    </div>
  );
  //tag vazia em React se chama "Fragment"
}

export default App;
