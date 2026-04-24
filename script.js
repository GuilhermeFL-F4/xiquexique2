// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade do botão principal
    const btnOfertas = document.getElementById('btn-ofertas');
    
    if(btnOfertas) {
        btnOfertas.addEventListener('click', () => {
            // Rola suavemente até a seção de destinos
            const destinosSection = document.getElementById('destinos');
            destinosSection.scrollIntoView({ behavior: 'smooth' });
            
            // Aqui você poderia integrar no futuro a abertura de um modal 
            // ou redirecionamento para o fluxo do bot/WhatsApp
            console.log("Navegando para a seção de passagens.");
        });
    }

    // Efeito sutil no cabeçalho ao rolar a página
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
});