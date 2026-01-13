document.getElementById("formulario").addEventListener("submit", function(event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let whatsapp = document.getElementById("whatsapp").value;
  let tipo = document.getElementById("tipo").value;
  let urgencia = document.getElementById("urgencia").value;

  if (!nome || !whatsapp || !tipo || !urgencia) {
    alert("Preencha todos os campos.");
    return;
  }

  let mensagem = `Olá, me chamo ${nome}. Tenho interesse em atendimento previdenciário (${tipo}). Minha situação é: ${urgencia}.`;

  let telefoneAdvogado = "5545999354630"; // trocar depois
  let link = `https://wa.me/${telefoneAdvogado}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
});
