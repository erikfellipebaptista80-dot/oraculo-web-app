const translations = {
    en: { app_title: "Oracle", welcome_msg: "The stars are aligning...", btn_action: "Reveal Fate" },
    pt: { app_title: "Oráculo", welcome_msg: "As estrelas se alinham...", btn_action: "Revelar Destino" }
};

let currentLang = 'pt';
let voiceType = 'male'; // Alternância

function setLang(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.innerText = translations[lang][key];
    });
}

function toggleVoice() {
    voiceType = (voiceType === 'male') ? 'female' : 'male';
    alert(`Voz alterada para: ${voiceType}`); // Simulação de feedback
}

function generateInsight() {
    // 1. Mudar cor do fundo gradualmente
    document.body.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
    
    // 2. Lógica de Áudio (Exemplo simplificado)
    const msg = new SpeechSynthesisUtterance("Seu destino está escrito na amplitude do universo.");
    msg.lang = currentLang === 'pt' ? 'pt-BR' : 'en-US';
    // Aqui você integraria vozes neurais de alta qualidade via API ou nativo
    window.speechSynthesis.speak(msg);
    
    // 3. Iniciar música se não estiver tocando
    const music = document.getElementById('bg-music');
    if(music.paused) music.play();
}