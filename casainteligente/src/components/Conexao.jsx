import React, { useState, useEffect } from "react";
import mqtt from "mqtt";

const Conexao = () => {
  const [status, setStatus] = useState("Desconectado");

  useEffect(() => {
    const mqttServer = "broker.hivemq.com";
    const mqttPort = 8000; // Porta para WebSocket
    const client = mqtt.connect(`wss://${mqttServer}:${mqttPort}/mqtt`);

    client.on("connect", () => {
      setStatus("Conectado");
      console.log("Conectado ao broker MQTT");
    });

    client.on("error", () => {
      setStatus("Erro na conexão");
      console.error("Erro ao conectar ao broker MQTT");
    });

    client.on("close", () => {
      setStatus("Desconectado");
      console.log("Conexão encerrada");
    });

    return () => {
      client.end();
    };
  }, []);

  return (
    <div className="border border-dark rounded-5 p-3 m-2 mt-5">
      <h4><i className="bi bi-house-heart-fill"></i> Casa Inteligente</h4>
      <p className="mt-3">Status: 
        <span 
          className={`badge ${status === "Conectado" ? "bg-success" : "bg-danger"}`}
        >
          {status}
        </span>
      </p>
      <h5> Cômodos da casa:</h5>
      <p className="mt-2"><i className="bi bi-car-front-fill"></i> Garagem</p>
      <p><i className="bi bi-tv"></i> Sala de estar</p>
      <p><i className="bi bi-lamp-fill"></i> Quarto</p>
    </div>
  );
};

export default Conexao;
