//rafce
// import React from 'react'
// const ItemsList = () => {
//   return (
//     <div>ItemsList</div>
//   )
// }
// export default ItemLista

import React from "react";

const ItemsList = ({ itemsList, marketList, setmarketList }) => {
  // console.log(itemsList);

  const removeItems = () => {
    const newFilteredList = marketList.filter(
      (itemAtual) => itemAtual !== itemsList,
    );
    setmarketList(newFilteredList);
  };

  return (
    <li className="flex justify-between gap-2">
      <p>{itemsList}</p>
      <button
        className="cursor-pointer rounded-md border-2 bg-red-900 px-2 text-white transition hover:bg-red-700"
        onClick={() => removeItems()}
      >
        Remover
      </button>
    </li>
  );
};

export default ItemsList;
