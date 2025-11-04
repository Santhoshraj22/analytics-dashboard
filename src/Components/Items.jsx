import React from "react";
import item1 from "../assets/item-1.png";
import item2 from "../assets/item-2.png";
import item3 from "../assets/item-3.png";
import item4 from "../assets/item-4.png";
import item5 from "../assets/item-5.png";
import item6 from "../assets/item-6.png";

import "../styles/Items.scss"; 

const Items = () => {
  return (
    <div className="items-container">
      <img src={item1} alt="Item 1" className="item" />
      <img src={item2} alt="Item 2" className="item" />
      <img src={item3} alt="Item 3" className="item" />
      <img src={item4} alt="Item 4" className="item" />
      <img src={item5} alt="Item 5" className="item" />
      <img src={item6} alt="Item 6" className="item" />
    </div>
  );
};

export default Items;
