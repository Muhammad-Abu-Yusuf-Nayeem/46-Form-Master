import Dad from "./Dad";
import Uncle from "./Uncle";
import Aunty from "./Aunty";
import { createContext } from 'react'
import { useState } from 'react';

export const AssetContext = createContext('gold');
export const MoneyContext = createContext(1000);

const Grandpa = () => {
  const [money, setMoney] = useState(1000);
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "15px",
        padding: "10px",
      }}
    >
      <h2>Grandpa</h2>
      <p>Money: {money}tk</p>
      <div
        style={{
          display: "flex",
          gap: "15px",
          borderRadius: "15px",
          padding: "10px",
        }}
      >
        <MoneyContext.Provider value={[money, setMoney]}>
          <AssetContext.Provider value="gold">
            <Dad></Dad>
            <Uncle></Uncle>
            <Aunty />
          </AssetContext.Provider>
        </MoneyContext.Provider>
      </div>
    </div>
  );
};

export default Grandpa;

{/* 
* 1. Create a context and export
2. Add provider for the context with a value
3. useContext to access value in the context API

*/}
