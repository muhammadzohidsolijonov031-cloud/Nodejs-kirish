import React from "react";
import Myteam from "./assets/myteam.svg";
import "./App.css";

// Rasmlarni ham obyektga qo'shib qo'ydik (ixtiyoriy rasm yo'llarini yozasiz)
const directors = [
  {
    name: "Nikita Marks",
    role: "Founder & CEO",
    image: "https://randomuser.me/api/portraits/women/12.jpg", // Ishlaydigan rasm havolasi
  },
  {
    name: "Cristian Duncan",
    role: "Co-founder & COO",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Cruz Hamer",
    role: "Co-founder & CTO",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
];

function App() {
  return (
    <div>
      <header>
        <nav className="Nav-wrapper container">
          <img src={Myteam} alt="" />
          <div className="nav-links">
            <a href="#">home</a>
            <a href="#">about</a>
            <button className="button">contact us</button>
          </div>
        </nav>
        <div>
          <div className="info-wrapper container">
            <div className="h1">
              <h1>About</h1>
              <div className="pas"></div>
            </div>
            <div className="p">
              <div className="tepa"></div>
              <p>
                We help companies build dynamic teams made up of top global
                talent. Using our <br /> network of passionate professionals we
                drive innovation and deliver incredible outcomes. Talented,
                diverse teams shape the best products and experiences. We’ll
                bring those teams to you.
              </p>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="sectoin-1 container">
          <div className="main-wrapper container">
            <div className="title-text">Meet the directors</div>

            {/* 1. Direktorlar kartasi uchun umumiy o'rovchi (container) */}
            <div className="d-cards-container container">
              {/* 2. .map() yordamida massivni aylanib chiqamiz */}
              {directors.map((director, index) => (
                <div className="d-cards" key={index}>
                  <img
                    src={director.image}
                    alt={director.name}
                    className="card-img"
                  />
                  <h4 className="d-name">{director.name}</h4>
                  <h5 className="d-job">{director.role}</h5>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section></section>
        <section></section>
      </main>
      <footer>
        <div></div>
      </footer>
    </div>
  );
}

export default App;
