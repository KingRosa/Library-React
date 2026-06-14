import React, { useState } from 'react';
import Book from "../components/UI/Book.jsx";
import { Link } from "react-router-dom"

// We receive 'books' as a prop from App.js
const Books = ({ books }) => {
  // Initialize state with the books prop
  const [booksList, setBooksList] = useState(books);

  function filterBooks(filter) {
    if (filter === "LOW_TO_HIGH") {
      setBooksList(books.slice().sort((a, b) => a.salePrice - b.salePrice));
    } else if (filter === "HIGH_TO_LOW") {
      setBooksList(books.slice().sort((a, b) => b.salePrice - a.salePrice));
    } else if (filter === "RATING") {
      setBooksList(books.slice().sort((a, b) => b.rating - a.rating));
    }
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__container">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__header--title">
                  
                  All Books</h2>
                
                <select 
                  id="filter" 
                  defaultValue="DEFAULT" 
                  onChange={(event) => filterBooks(event.target.value)}
                >
                  <option value="DEFAULT" disabled>Sort</option>
                  <option value="LOW_TO_HIGH">Price, Low to High</option>
                  <option value="HIGH_TO_LOW">Price, High to Low</option>
                  <option value="RATING">Rating</option>
                </select>
              </div>
              
              <div className="books">
                {/* Use the optional chaining (?.) operator for safety */}
                {booksList?.map((book) => (
                  <Book book={book} key={book.id} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Books;