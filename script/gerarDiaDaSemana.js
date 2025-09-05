export function gerarDiaDaSemana() {
  const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const agora = new Date();
  const diaSemana = dias[agora.getDay()];

  let horas = agora.getHours().toString().padStart(2, "0");
  let minutos = agora.getMinutes().toString().padStart(2, "0");

  return `${diaSemana}, ${horas}:${minutos}`;
}
