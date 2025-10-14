import React, { useContext } from "react";
import Cousin from "./Cousin";
import { MoneyContext } from "./Grandpa";

const Aunty = () => {
  const [money, setMoney] = useContext(MoneyContext);
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "15px",
        padding: "10px",
      }}
    >
      <h2>Aunty</h2>
      <div
        style={{
          display: "flex",
          gap: "15px",
          borderRadius: "15px",
          padding: "10px",
        }}
      >
        <Cousin name="Rafsan"></Cousin>
        <Cousin name="Sohana"></Cousin>
      </div>
      <p>Money: {money}</p>
      <button onClick={() => setMoney(money+1000)}>Add 1000 tk</button>
    </div>
  );
};

export default Aunty;
