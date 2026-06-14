import React from "react";

const Price = ({ originalPrice, salePrice }) => {
  return (
    <div className="book__price">
      {/* If there is a salePrice, show the original crossed out */}
      {salePrice ? (
        <>
          <span className="book__price--normal">
            ${originalPrice ? originalPrice.toFixed(2) : "0.00"}
          </span>
          ${salePrice.toFixed(2)}
        </>
      ) : (
        // Otherwise just show the original price
        <>${originalPrice ? originalPrice.toFixed(2) : "0.00"}</>
      )}
    </div>
  );
};

export default Price;
