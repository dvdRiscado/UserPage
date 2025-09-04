import React, { useState } from "react";
import "./App.css";

function App() {
  return (
    <>
      <section className="banner">
        <div className="bannerImage">
          <img src="" alt="banner image" />
        </div>
        <div className="bannerLower">
          <div className="bannerIcon">
            <img src="" alt="icon image" />
          </div>
          <div className="bannerButton">
            <button type="button"> Seja Leitor </button>
            <button type="button"> Seja Aluno </button>
          </div>
        </div>
        <section className="user">
          <h1> Yuri Marti </h1>
          <h2> @njrmksgirl </h2>
          <p>
            {" "}
            20, ile/ela/ele, trans enby agênero, pan, .escritor, professor de
            inglês.{" "}
          </p>
          <p>
            {" "}
            fan account ; raramente sdv ; interajo/posto sobre conteúdo violento
            de ❀ forma gráfica (leituras e streaming) sem tw ; posto reações
            super fora ❀ de contexto... é raro ser indireta ou algo sério.{" "}
          </p>
          <div className="userNumber">
            <div className="readers">
              <p>191</p>
              <p>Leitores</p>
            </div>
            <div className="students">
              <p>200</p>
              <p>Estudantes</p>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}

export default App;
