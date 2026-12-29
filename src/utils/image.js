export const comprimirImagemParaBase64 = (arquivo) => {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onerror = () => reject(new Error('Falha ao ler o arquivo de imagem.'));
    leitor.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Arquivo selecionado não é uma imagem válida.'));
      img.onload = () => {
        const maxLargura = 600;
        let largura = img.width;
        let altura = img.height;
        if (largura > maxLargura) {
          altura = Math.round((altura * maxLargura) / largura);
          largura = maxLargura;
        }
        const canvas = document.createElement('canvas');
        canvas.width = largura;
        canvas.height = altura;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, largura, altura);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        resolve(dataUrl);
      };
      img.src = ev.target.result;
    };
    leitor.readAsDataURL(arquivo);
  });
};
