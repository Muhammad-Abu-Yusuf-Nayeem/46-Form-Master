import React, { useContext } from "react";
import { AssetContext } from "./Grandpa";

const MySelf = () => {
  const gift = useContext(AssetContext);
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "15px",
        padding: "10px",
      }}
    >
      <h2>MySelf</h2>
      <p>{ gift}</p>
    </div>
  );
};

export default MySelf;
