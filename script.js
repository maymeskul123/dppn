document.addEventListener('DOMContentLoaded', function() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            
            // Обновляем активную кнопку
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Переключаем языки
            document.querySelectorAll('.lang-ru').forEach(el => {
                el.style.display = lang === 'ru' ? 'block' : 'none';
            });
            
            document.querySelectorAll('.lang-en').forEach(el => {
                el.style.display = lang === 'en' ? 'block' : 'none';
            });
        });
    });
});