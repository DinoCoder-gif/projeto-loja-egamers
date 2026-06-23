document.addEventListener("DOMContentLoaded", function () {
    
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            menuToggle.innerHTML = navMenu.classList.contains("active") ? "✕" : "☰";
        });
    }

   
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    function atualizarContadorMenu() {
        const cartCountEl = document.getElementById("cartCount");
        if (cartCountEl) {
            cartCountEl.textContent = carrinho.length;
        }
    }
    atualizarContadorMenu();

    
    const botoesAdicionar = document.querySelectorAll(".btn-add");
    botoesAdicionar.forEach(botao => {
        botao.addEventListener("click", function () {
            const juego = {
                id: this.getAttribute("data-id"),
                nome: this.getAttribute("data-name"),
                preco: parseFloat(this.getAttribute("data-price"))
            };
            
            carrinho.push(juego);
            localStorage.setItem("carrinho", JSON.stringify(carrinho));
            atualizarContadorMenu();
            
            
            this.textContent = "Adicionado! ✓";
            this.style.backgroundColor = "#2ecc71";
            setTimeout(() => {
                this.textContent = "Adicionar ao Carrinho";
                this.style.backgroundColor = "#00adb5"; 
            }, 1000);
        });
    });

    
    const listaCarrinho = document.getElementById("cartItemsList");
    const totalCarrinho = document.getElementById("cartTotal");

    function renderizarCarrinho() {
        if (!listaCarrinho) return;

        listaCarrinho.innerHTML = "";
        let total = 0;

        if (carrinho.length === 0) {
            listaCarrinho.innerHTML = "<li>Seu carrinho está vazio.</li>";
            if (totalCarrinho) totalCarrinho.textContent = "R$ 0,00";
            return;
        }

        carrinho.forEach((item) => {
            total += item.preco;
            const li = document.createElement("li");
            li.innerHTML = `
                <span>${item.nome}</span>
                <span>R$ ${item.preco.toFixed(2).replace(".", ",")}</span>
            `;
            listaCarrinho.appendChild(li);
        });

        if (totalCarrinho) {
            totalCarrinho.textContent = `R$ ${total.toFixed(2).replace(".", ",")}`;
        }
    }
    renderizarCarrinho();

    
    const btnLimpar = document.getElementById("btnLimpar");
    if (btnLimpar) {
        btnLimpar.addEventListener("click", function () {
            carrinho = [];
            localStorage.removeItem("carrinho");
            atualizarContadorMenu();
            renderizarCarrinho();
        });
    }

   
    const btnFinalizar = document.getElementById("btnFinalizar");
    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", function () {
            if (carrinho.length > 0) {
                
                window.location.href = "contato.html";
            } else {
                alert("Seu carrinho está vazio!");
            }
        });
    }

   
    const botoesFiltro = document.querySelectorAll(".btn-filter");
    const cardsProdutos = document.querySelectorAll(".product-card");

    if (botoesFiltro.length > 0 && cardsProdutos.length > 0) {
        botoesFiltro.forEach(botao => {
            botao.addEventListener("click", function() {
                const categoriaEscolhida = this.getAttribute("data-category");

                cardsProdutos.forEach(card => {
                    const categoriaCard = card.getAttribute("data-cat");
                    
                    if (categoriaEscolhida === "todos" || categoriaCard === categoriaEscolhida) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }


    const form = document.getElementById("formContato");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); 
            
            let inputNome = document.getElementById("nome");
            let inputEmail = document.getElementById("email");
            
            let erroNome = document.getElementById("erroNome");
            let erroEmail = document.getElementById("erroEmail");
            let sucessoMsg = document.getElementById("sucessoMsg");
            
            let formValido = true;

            
            if (inputNome.value.trim().length < 3) {
                erroNome.style.display = "block";
                inputNome.style.borderColor = "#e74c3c";
                formValido = false;
            } else {
                erroNome.style.display = "none";
                inputNome.style.borderColor = "#29292e";
            }

            
            if (!inputEmail.value.includes("@") || inputEmail.value.trim().length < 5) {
                erroEmail.style.display = "block";
                inputEmail.style.borderColor = "#e74c3c";
                formValido = false;
            } else {
                erroEmail.style.display = "none";
                inputEmail.style.borderColor = "#29292e";
            }

            
            if (formValido) {
                
                sucessoMsg.style.display = "block";
                
                
                carrinho = [];
                localStorage.removeItem("carrinho");
                atualizarContadorMenu();
                form.reset();
                
                
                setTimeout(() => {
                    sucessoMsg.style.display = "none";
                }, 5000);
            }
        });
    }
});