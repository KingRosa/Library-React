import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Books from "./pages/Books.jsx";
import BookInfo from "./pages/BookInfo.jsx";
import { books } from "./data.js";
import Cart from "./pages/Cart.jsx"

// App.js

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
  setCart([...cart, { ...book, quantity: 1 }]);
}


function changeQuantity(book, quantity) {
  setCart(cart.map(item => 
    item.id === book.id 
      ? { ...item, quantity: +quantity } // +quantity converts string to number
      : item
  ));
}

function removeItem(item) {
    setCart(cart.filter(book => book.id !== item.id));
}


function numberOfItems() {
  return cart.reduce((acc, item) => acc + item.quantity, 0);
}

return (
    <Router>
      <div className="App">
        {/* Everything MUST be inside this Router */}
        <Nav numberOfItems={numberOfItems()}/> 
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/books" exact render={() => <Books books={books} />} />
<Route path="/books/:id" render={() => <BookInfo books={books} addToCart={addToCart} />} />        

</Switch>
        <Route path="/cart" render={() => <Cart books={books} cart={cart} changeQuantity={changeQuantity} removeItem={removeItem}/>}  />
        <Footer />
      </div>
    </Router>
  );
}


export default App;



