document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. LÓGICA DO BLOG (COMENTÁRIOS EXPANSIF)
    // ==========================================
    const comentarios = document.querySelectorAll(".comentario-card");
    const btnExpandir = document.getElementById("btn-expandir");
    const limite = 10;

    // Só executa a lógica de esconder se houver mais comentários que o limite
    if (comentarios.length > limite) {
        // Esconde os comentários que passam do limite de 10
        for (let i = limite; i < comentarios.length; i++) {
            comentarios[i].style.display = "none";
        }

        // Cria o evento de clique no botão de "+"
        btnExpandir.addEventListener("click", function () {
            // Verifica se os comentários já estão abertos ou escondidos
            if (btnExpandir.textContent === "+") {
                // Mostra TODOS os comentários escondidos
                comentarios.forEach(comentario => comentario.style.display = "block");
                // Muda o botão para um sinal de "-" para permitir recolher se o usuário quiser
                btnExpandir.textContent = "-";
                btnExpandir.style.backgroundColor = "#e74c3c"; // Muda para vermelho
            } else {
                // Recolhe novamente, escondendo a partir do décimo
                for (let i = limite; i < comentarios.length; i++) {
                    comentarios[i].style.display = "none";
                }
                btnExpandir.textContent = "+";
                btnExpandir.style.backgroundColor = "#3498db"; // Volta para o azul original
                
                // Rola a página de volta para o topo da seção de comentários
                document.querySelector(".blog-section").scrollIntoView({ behavior: 'smooth' });
            }
        });
    } else {
        // Se tivermos 10 ou menos comentários, esconde o botão de "+" da tela
        if (btnExpandir) btnExpandir.parentElement.style.display = "none";
    }


    // ==========================================
    // 2. LÓGICA DO CARROSSEL (HEADER)
    // ==========================================
    const slides = document.querySelectorAll(".carousel-item");
    const btnPrev = document.getElementById("carousel-prev");
    const btnNext = document.getElementById("carousel-next");
    let currentSlide = 0;

    if (slides.length > 0) {
        function showSlide(index) {
            // Remove a classe ativa do slide atual
            slides[currentSlide].classList.remove("active");
            
            // Calcula o próximo índice de forma infinita (vai do último pro primeiro e vice-versa)
            currentSlide = (index + slides.length) % slides.length;
            
            // Adiciona a classe ativa no novo slide
            slides[currentSlide].classList.add("active");
        }

        // Eventos dos botões de setas
        if (btnNext) btnNext.addEventListener("click", () => showSlide(currentSlide + 1));
        if (btnPrev) btnPrev.addEventListener("click", () => showSlide(currentSlide - 1));

        // Passa os slides automaticamente a cada 5 segundos
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

});