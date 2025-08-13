import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "bootstrap-icons/font/bootstrap-icons.css";

import React from 'react'
import Conexao from "./components/Conexao";
import './App.css';
import Garagem from "./components/Garagem";
import SalaDeEstar from "./components/SalaDeEstar";

const App = () => {
  return (
    <div>
      <div className="row">
        <div className=" col-md-5">
         <Conexao />
        </div >
        <div className="col-md-7">
        <Garagem 
        topicSocial = "casa/garagem/socialLO"
        message = "abrir"
        topicBasculante = "casa/garagem/basculanteLO"
        messageBasculante = "abrir"
        topicLuz = "casa/garagem/luzLO"
        messageLuz = "ligar"
        />
        </div>
      </div>

      <div className="row">
        <div className="col-md-7">
        <SalaDeEstar />
        </div>
      </div>
    </div>
  )
}

export default App
