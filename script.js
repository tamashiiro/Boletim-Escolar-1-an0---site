function abrirTelaCheia() {
  const imagem = document.getElementById("boletimImg");

  if (imagem.requestFullscreen) {
    imagem.requestFullscreen().catch(() => fallback());
  } else if (imagem.webkitRequestFullscreen) { // Safari e iOS
    imagem.webkitRequestFullscreen().catch(() => fallback());
  } else if (imagem.msRequestFullscreen) { // IE/Edge
    imagem.msRequestFullscreen().catch(() => fallback());
  } else {
    fallback();
  }

  function fallback() {
    // Para iOS e navegadores que não suportam fullscreen na imagem
    window.open(imagem.src, "_blank");
  }
}