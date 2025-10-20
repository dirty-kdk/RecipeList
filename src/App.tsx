import React from 'react';
import { Routes, Route } from 'react-router-dom'
import './App.css';
import { HomePage } from './pages/HomePage/HomePage';
import { RecipePage } from './pages/RecipePage/RecipePage';
import { Header } from './components/Header/Header';
import { FavoritesPage } from './pages/FavoritesPage/FavoritesPage'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipe/:id" element={<RecipePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
