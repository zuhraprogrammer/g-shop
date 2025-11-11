import React from "react";
import "./App.css";
 
import rasm2 from "./assets/rasm2.jpg"

export default function App() {
  return (
    <div className="app">
      {/* Yuqori panel */}
      <div className="top-bar">
        <span className="address">Адрес не выбран</span>
        <div className="auth">
          <span>Регистрация / Авторизация</span>
          <img
            src="https://flagcdn.com/w20/ru.png"
            alt="ru"
            className="flag"
          />
        </div>
      </div>

      {/* Logo va qidiruv */}
      <header className="header">
        <div className="logo">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
            alt="logo"
          />
          <h1>G-SHOP</h1>
        </div>

        <div className="search">
          <input type="text" placeholder="Поиск товаров..." />
          <button>Найти</button>
        </div>

        <div className="icons">
          <a href="#">💬</a>
          <a href="#">👤</a>
          <a href="#">🛒</a>
        </div>
      </header>

      {/* Menyu */}
      <nav className="menu">
        <ul>
          <li>Комплектующие</li>
          <li>Консоли, VR и смарт станции</li>
          <li>Сетевое оборудование</li>
          <li>Геймерская мебель</li>
          <li>Промо, Акции и Скидки</li>
          <li>Новинки</li>
        </ul>
      </nav>

      {/* Banner */}
      <section className="banner">
        <div className="banner-content">
          <div>
            <h2>СЕРИЯ LP</h2>
            <p>ДОБРО ПОЖАЛОВАТЬ В МАТРИЦУ</p>
            <button>НОВИНКА</button>
          </div>
          <img
            src={rasm2}
            alt="banner"
          />
        </div>
      </section>
    </div>
  );
}
