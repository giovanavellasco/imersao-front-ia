import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';
import { initTheme, toggleTheme } from './theme.js';

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar tema
    initTheme();
    
    // Adicionar evento ao botão de toggle
    const toggleButton = document.getElementById('theme-toggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', toggleTheme);
    }

    // ===== ATUALIZAR PERFIL DO USUÁRIO =====
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');
        
        if (kidsLink) {
            kidsLink.textContent = nomePerfil;
        }
        
        if (profileIcon) {
            // Ajustar caminho da imagem para funcionar no catálogo
            // Se começar com './', remover e adicionar '../'
            let caminhoImagem = imagemPerfil;
            
            if (caminhoImagem.startsWith('./')) {
                caminhoImagem = '../' + caminhoImagem.substring(2);
            } else if (!caminhoImagem.startsWith('../')) {
                caminhoImagem = '../' + caminhoImagem;
            }
            
            profileIcon.src = caminhoImagem;
            console.log('Imagem do perfil atualizada:', caminhoImagem);
        }
    }

    // ===== RENDERIZAR CATÁLOGO =====
    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});