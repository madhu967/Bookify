import React, { useEffect, useState } from 'react';
import { useFirebase } from '../context/Firebase';
import Card from '../components/Card';

const Home = () => {
  const firebase = useFirebase();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const allBooks = await firebase.listAllBooks();
        setBooks(allBooks);
      } catch (err) {
        console.error('Failed to fetch books:', err);
        setBooks([]);
      }
    };

    fetchBooks();
  }, [firebase]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-white via-gray-100 to-gray-200 py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to BookStore
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
          Discover amazing books, add listings, and manage your orders easily.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })}
          className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-md shadow-md hover:bg-indigo-700 transition-colors"
        >
          Browse Books
        </button>
      </section>

      {/* Books Section */}
      <section className="container mt-10 px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-6 text-center">
          All Books
        </h2>

        <div className="d-flex flex-wrap gap-3 justify-center">
          {books.map((book) => (
            <Card key={book.id} id={book.id} {...book} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-10 py-6 text-center">
        <p>@ {new Date().getFullYear()} BookStore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
