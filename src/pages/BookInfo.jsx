import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useParams } from 'react-router-dom'; // Added useParams
import Rating from "../components/UI/Rating.jsx";
import Price from "../components/UI/Price.jsx";
import Book from "../components/UI/Book.jsx"
import Cart from './Cart.jsx';



const BookInfo = ({ books, cart = [], addToCart }) => {  const { id } = useParams(); // Gets the 'id' from the URL
  const book = books.find((book) => +book.id === +id); // Find the matching book
 const [added, setAdded] = useState(false);

function addBookToCart(book) {
  addToCart(book);
  setAdded(true);
}


function bookExistsOnCart() {
        return cart.some(item => +item.id === +id);
    }

  if (!book) {
    return <h2>Book not found!</h2>;
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link">
                <FontAwesomeIcon icon="arrow-left" />
              </Link>
              <Link to="/books" className="book__link">
                <h2 className="book__selected--title-top">Books</h2>
              </Link>
            </div>
            <div className="book__selected">
              <figure className="book__selected--figure">
                <img src={book.url} alt={book.title} className="book__selected-img" />
              </figure>
              <div className="book__selected--description">
                <h2 className="book__selected--title">{book.title}</h2>
                <Rating rating={book.rating} />
                <div className="book__selected--price">
                   <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
                </div>

                <div className="book__summary">
                    <h3 className="book__summary--title">
                        Summary 
                    </h3>

                    <p className="book__summary--para">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, autem nisi, voluptate sint sed necessitatibus laboriosam natus totam aut exercitationem eveniet esse dolorum dicta dolorem quis reprehenderit ea expedita quaerat.
                    </p>


                      <p className="book__summary--para">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, autem nisi, voluptate sint sed necessitatibus laboriosam natus totam aut exercitationem eveniet esse dolorum dicta dolorem quis reprehenderit ea expedita quaerat.
                    </p>
                </div>
           {bookExistsOnCart() ? (
  <Link to="/cart" className="book__link">
                    <button className="btn">Checkout</button>
                </Link>
            ) : (
                <button className="btn" onClick={() => addBookToCart(book)}>
                    Add to Cart
                </button>
            )}
        </div>
            </div>
          </div>
        </div>

        <div className="books__container">
            <div className="row">
                <div className="book__selected--top">
                    <h2 className="book__selected--title--top">
                        Recommended Books 
                    </h2>
                </div>

             <div 
  className="Books" 
  style={{ 
    display: "flex", 
    flexWrap: "wrap", 
     
  }}
>
  {books
    .filter((book) => book.rating === 5 && +book.id !== +id)
    .slice(0, 4)
    .map((book) => <Book book={book} key={book.id} />)}
</div>
                
            </div>
        </div>
      </main>
    </div>
  );
};

export default BookInfo;
