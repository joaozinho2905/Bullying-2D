document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('toggleDicasBtn');
    const dicasLista = document.getElementById('dicasLista');
  
    btn.addEventListener('click', () => {
      if (dicasLista.style.display === 'none' || dicasLista.style.display === '') {
        dicasLista.style.display = 'block';
        btn.textContent = 'Ocultar Dicas';
      } else {
        dicasLista.style.display = 'none';
        btn.textContent = 'Mostrar Dicas';
      }
    });
  
    dicasLista.style.display = 'block';
    btn.textContent = 'Ocultar Dicas';
  });
  