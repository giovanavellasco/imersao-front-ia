// Função para inicializar o tema ao carregar a página
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateToggleButton(savedTheme);
}

// Função para atualizar o estado visual do botão
function updateToggleButton(theme) {
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
        toggle.setAttribute('data-theme', theme);
    }
}

// Função para alternar tema
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleButton(newTheme);
}

// Evento ao clicar no botão de toggle
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    const toggleButton = document.getElementById('theme-toggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', toggleTheme);
    }
});

function selectProfile(name, img) {
    localStorage.setItem('perfilAtivoNome', name);
    localStorage.setItem('perfilAtivoImagem', img);
}
