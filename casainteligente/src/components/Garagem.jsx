import React, { useState, useEffect } from "react";
import mqtt from "mqtt";

const Garagem = () => {
  const [client, setClient] = useState(null);
  const [luzGaragem, setLuzGaragem] = useState("Desligada");
  const [portaoSocial, setPortaoSocial] = useState("Fechado");
  const [portaoBasculante, setPortaoBasculante] = useState("Fechado");

  useEffect(() => {
    const mqttServer = "broker.hivemq.com";
    const mqttPort = 8884;
    const c = mqtt.connect(`wss://${mqttServer}:${mqttPort}/mqtt`); //Conectar no broker MQTT

    c.on("connect", () => {
      console.log("🔌 Conectado ao MQTT - Garagem");
      c.subscribe("casa/garagem/luzLO");
      c.subscribe("casa/garagem/socialLO");
      c.subscribe("casa/garagem/basculanteLO");
    });

    c.on("message", (props) => {
      if (props.topicSocial === "casa/garagem/luzLO") {
        setLuzGaragem(
          props.message.toString() === "ligar" ? "Ligada" : "Desligada"
        );
      }

      if (props.topicSocial === "casa/garagem/socialLO") {
        setPortaoSocial(
          props.message.toString() === "abrir" ? "Aberto" : "Fechado"
        );
      }

      if (props.topicBasculante === "casa/garagem/basculanteLO") {
        setPortaoBasculante(
          props.message.toString() === "abrir" ? "Aberto" : "Fechado"
        );
      }
    });

    setClient(c);

    return () => {
      c.end();
    };
  }, []);

  const ligarLuz = () => {
    client.publish("casa/garagem/luzLO", "ligar");
  };

  const desligarLuz = () => {
    client.publish("casa/garagem/luzLO", "desligar");
  };

  const abrirPortaoSocial = () => {
    client.publish("casa/garagem/socialLO", "abrir");
  };

  const fecharPortaoSocial = () => {
    client.publish("casa/garagem/socialLO", "fechar");
  };

  const abrirPortaoBasculante = () => {
    client.publish("casa/garagem/basculanteLO", "abrir");
  };

  const fecharPortaoBasculante = () => {
    client.publish("casa/garagem/basculanteLO", "fechar");
  };

  return (
    <div className="border border-dark rounded-5 p-3 m-2 mt-5">
      <h4>
        <i className="bi bi-car-front-fill"></i> Garagem
      </h4>
      <div className="d-flex gap-2">
        <div className=" mt-4 border border-dark rounded-5 p-3">
          <p>
            Luz: <strong>{luzGaragem}</strong>
          </p>
          <button className="btn btnS m-1" onClick={ligarLuz}>
            Ligar
          </button>
          <button className="btn btnS m-1" onClick={desligarLuz}>
            Desligar
          </button>
        </div>
        <div className="mt-4 border border-dark rounded-5 p-3">
          <p>
            Portão Social: <strong>{portaoSocial}</strong>
          </p>
          <button className="btn btnS m-1" onClick={abrirPortaoSocial}>
            Abrir
          </button>
          <button className="btn btnS m-1" onClick={fecharPortaoSocial}>
            Fechar
          </button>
        </div>
        <div className="mt-4 border border-dark rounded-5 p-3">
          <p>
            Portão Basculante: <strong>{portaoBasculante}</strong>
          </p>
          <button className="btn btnS m-1" onClick={abrirPortaoBasculante}>
            Abrir
          </button>
          <button className="btn btnS m-1" onClick={fecharPortaoBasculante}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Garagem;
