"use client";

import { useState } from "react";

const DENY_PHRASES = [
  "🤔 Tem certeza, Carol?",
  "🥺 Olha nossa foto que linda!",
  "⏳ Foram 13 anos esperando!",
  "🍕 Prometo pedir sua comida favorita!",
  "👶 Antônio e Maria votaram SIM!",
  "😂 Esse botão está com defeito!",
  "❤️ Clica no botão verde, vai!",
];

const TERMS = [
  <>
    Pausar (ou largar o controle na hora!) sempre que o{" "}
    <strong>Antônio</strong> ou a <strong>Maria</strong> precisarem do papai.
  </>,
  <>
    Garantir noite de iFood / jantar especial + massagem nos pés da{" "}
    <strong>Carol</strong>.
  </>,
  <>
    Manter as tarefas da casa e das crianças 100% em dia antes de ligar o
    videogame.
  </>,
  <>
    Deixar a Carol dirigir os carros conversíveis na praia de Vice City sempre
    que quiser!
  </>,
];

const WHATSAPP_URL = `https://wa.me/?text=${encodeURIComponent(
  "🌴🎮 *ALVARÁ GTA VI APROVADO!* 🎮🌴\n\n" +
    "Eu, Carol, autorizo oficialmente o Tiago a jogar GTA VI pelas próximas semanas (cumprindo todos os termos com a nossa família, Antônio e Maria)! ❤️😂"
)}`;

function launchConfetti() {
  const colors = ["#ff2a85", "#00f0ff", "#ffd700", "#ff7b00", "#00e676"];
  for (let i = 0; i < 65; i++) {
    const conf = document.createElement("div");
    conf.style.position = "fixed";
    conf.style.zIndex = "3000";
    conf.style.width = Math.random() * 8 + 6 + "px";
    conf.style.height = Math.random() * 8 + 6 + "px";
    conf.style.background = colors[Math.floor(Math.random() * colors.length)];
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.top = "-15px";
    conf.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    conf.style.pointerEvents = "none";
    conf.style.transition = `transform ${Math.random() * 2 + 1.8}s linear, opacity 2.5s ease-in`;
    document.body.appendChild(conf);

    requestAnimationFrame(() => {
      conf.style.transform = `translateY(105vh) translateX(${(Math.random() - 0.5) * 140}px) rotate(${Math.random() * 720}deg)`;
      conf.style.opacity = "0";
    });

    setTimeout(() => conf.remove(), 3500);
  }
}

export function MissionBox() {
  const [checkedTerms, setCheckedTerms] = useState<boolean[]>([
    true,
    true,
    true,
    true,
  ]);
  const [denyCount, setDenyCount] = useState(0);
  const [denyOffset, setDenyOffset] = useState({ x: 0, y: 0 });
  const [modalOpen, setModalOpen] = useState(false);

  function toggleTerm(index: number) {
    setCheckedTerms((prev) => prev.map((v, i) => (i === index ? !v : v)));
  }

  function dodgeButton() {
    setDenyCount((c) => c + 1);
    setDenyOffset({
      x: (Math.random() - 0.5) * 80,
      y: (Math.random() - 0.5) * 30,
    });
  }

  function approveMission() {
    setModalOpen(true);
    launchConfetti();
  }

  const approveScale = Math.min(1 + denyCount * 0.03, 1.12);
  const denyText =
    denyCount === 0
      ? "❌ Negar Pedido"
      : DENY_PHRASES[(denyCount - 1) % DENY_PHRASES.length];

  return (
    <>
      <section className="mission-box">
        <div className="mission-tag">📜 MISSÃO PRINCIPAL: ALVARÁ DA ESPOSA</div>
        <h2 className="mission-title">CAROL, VOCÊ AUTORIZA? 🥺</h2>
        <p className="mission-text">
          Eu, <strong>Tiago</strong>, venho humildemente pedir a sua permissão
          oficial para passar as <strong>próximas semanas</strong> explorando
          Vice City no GTA VI, mediante o cumprimento rigoroso das
          contrapartidas abaixo:
        </p>

        <div className="terms-title">✅ Termos de Compromisso do Tiago:</div>
        <ul className="terms-list">
          {TERMS.map((term, i) => (
            <li
              key={i}
              className={checkedTerms[i] ? "checked" : ""}
              onClick={() => toggleTerm(i)}
            >
              <div className="check-circle">✓</div>
              <span>{term}</span>
            </li>
          ))}
        </ul>

        <div className="btn-group">
          <button
            className="btn-approve"
            style={{ transform: `scale(${approveScale})` }}
            onClick={approveMission}
          >
            ✅ LIBERADO! PODE JOGAR, AMOR ❤️
          </button>
          <button
            className="btn-deny"
            style={
              denyCount > 0
                ? {
                    transform: `translate(${denyOffset.x}px, ${denyOffset.y}px) scale(0.92)`,
                  }
                : undefined
            }
            onMouseOver={dodgeButton}
            onClick={dodgeButton}
          >
            {denyText}
          </button>
        </div>
      </section>

      <div className={`modal-overlay${modalOpen ? " active" : ""}`}>
        <div className="modal-card">
          <div className="mission-passed-title">MISSION PASSED!</div>
          <div className="respect-plus">RESPEITO &amp; AMOR +9999</div>

          <div className="pass-certificate">
            <div>
              <strong>ALVARÁ Nº:</strong> GTA6-FAMILIA-VIP
            </div>
            <div>
              <strong>AUTORIZADO POR:</strong> Carol (A Melhor Esposa do Mundo)
            </div>
            <div>
              <strong>BENEFICIÁRIO:</strong> Tiago
            </div>
            <div>
              <strong>TESTEMUNHAS:</strong> Antônio &amp; Maria
            </div>
            <div>
              <strong>STATUS:</strong> ✅ Liberado pelas próximas semanas com
              direito a muitos beijos!
            </div>
          </div>

          <a
            className="btn-whatsapp"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            📲 Enviar Alvará Oficial pro Tiago
          </a>
          <br />
          <button
            className="btn-close-modal"
            onClick={() => setModalOpen(false)}
          >
            Voltar para a página
          </button>
        </div>
      </div>
    </>
  );
}
