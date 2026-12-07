// ==================================================================
//    ⚠️ ATENÇÃO: PONTO PRINCIPAL DE EDIÇÃO DE PRODUTOS ⚠️
// ==================================================================
//
//  É AQUI QUE VOCÊ ADICIONA, EDITA OU REMOVE PRODUTOS.
//  Basta seguir o formato. Adicionei 'isByWeight: true' para açougue.
//
// ==================================================================
const MOCK_PRODUCTS = {
    bar: [
        { 
            id: 'b1', 
            name: 'Cerveja Premium', 
            price: 14.50, 
            stock: { Gelada: 5, Ambiente: 22 }, 
            targetGrid: 'bar-bebidas-grid' 
        },
        { 
            id: 'b2', 
            name: 'Refrigerante Lata', 
            price: 6.00, 
            stock: { Gelada: 15, Ambiente: 30 }, 
            targetGrid: 'bar-bebidas-grid' 
        },
        { 
            id: 'b3', 
            name: 'Suco Natural', 
            price: 9.00, 
            stock: { Estoque: 12 }, 
            targetGrid: 'bar-bebidas-grid' 
        },
        { 
            id: 'b4', 
            name: 'Porção de Fritas', 
            price: 25.00, 
            stock: { Prontas: 50 }, 
            targetGrid: 'bar-petiscos-grid' 
        }
    ],
    loja: [
        { 
            id: 'l1', 
            name: 'Arroz 5kg', 
            price: 28.00, 
            stock: { Prateleira: 40 }, 
            targetGrid: 'loja-mercearia-grid' 
        },
        { 
            id: 'l2', 
            name: 'Óleo de Soja', 
            price: 8.50, 
            stock: { Prateleira: 60 }, 
            targetGrid: 'loja-mercearia-grid' 
        }
    ],
    acougue: [
        { 
            id: 'a1', 
            name: 'Patinho (Kg)', 
            price: 42.90, 
            stock: { Balcão: 15 }, 
            targetGrid: 'acougue-bovinos-grid',
            isByWeight: true // NOVO: Indica que o produto deve ser vendido por peso
        },
        { 
            id: 'a2', 
            name: 'Frango (Peito - Kg)', 
            price: 18.90, 
            stock: { Balcão: 25 }, 
            targetGrid: 'acougue-bovinos-grid',
            isByWeight: true // NOVO: Indica que o produto deve ser vendido por peso
        }
    ],
    // NOVO: Categoria de Materiais de Construção
    construcao: [
        {
            id: 'c1',
            name: 'Cimento 50kg',
            price: 35.00,
            stock: { Depósito: 150 },
            targetGrid: 'construcao-cimento-grid'
        },
        {
            id: 'c2',
            name: 'Areia (Saco)',
            price: 8.50,
            stock: { Depósito: 200 },
            targetGrid: 'construcao-cimento-grid'
        },
        {
            id: 'c3',
            name: 'Martelo',
            price: 45.00,
            stock: { Prateleira: 30 },
            targetGrid: 'construcao-ferramenta-grid'
        }
    ],
    // Categoria "fichas" para os botões.
    fichas: [
        { id: 'f1', name: '1 Ficha', price: 3.00 },
        { id: 'f3', name: '3 Fichas', price: 9.00 }
    ]
};
// ==================================================================
//    ⚠️ FIM DA ÁREA DE EDIÇÃO DE PRODUTOS ⚠️
// ==================================================================


/**
 * FUNÇÃO GLOBAL: Formata um número para o padrão BRL (R$)
 * Usada por ambas as páginas.
 */
function formatCurrency(value) {
    if (typeof value !== 'number') {
        value = 0;
    }
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * FUNÇÃO GLOBAL: Calcula o total de um carrinho
 * Usada por ambas as páginas.
 */
function calculateCartTotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}


// ======================================================
//  ROTEADOR DE PÁGINA
// ======================================================
document.addEventListener('DOMContentLoaded', () => {

    if (document.querySelector('.app-container')) {
        initIndexPage();
    }

    if (document.getElementById('customer-accounts-grid')) {
        initIndex2Page();
    }

});


// ==================================================================
//  SCRIPT DA PÁGINA PRINCIPAL (INDEX.HTML - O CAIXA)
// ==================================================================
function initIndexPage() {
    
    // --- Seletores do DOM (Página Index) ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const productCardTemplate = document.getElementById('product-card-template');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const paymentOverlay = document.getElementById('payment-overlay');
    const paymentTotalEl = document.getElementById('payment-total');
    const searchInputs = document.querySelectorAll('.product-search-input');
    
    // Botões de Ficha
    const addFicha1Btn = document.getElementById('add-ficha-1');
    const addFicha3Btn = document.getElementById('add-ficha-3');

    // Modal de Pagamento/Armazenamento
    const exitPaymentBtnCash = document.getElementById('exit-payment-btn-cash');
    const storeAccountBtn = document.getElementById('store-account-btn');
    const customerNameInput = document.getElementById('customer-name-input');
    
    // --- NOVO: Modal de Pesagem ---
    const weightModalTemplate = document.getElementById('weight-modal-template');
    // Adiciona o modal de pesagem ao corpo da página se ele ainda não estiver lá
    if (!document.getElementById('weight-modal-overlay')) {
        document.body.appendChild(weightModalTemplate.content.cloneNode(true));
    }
    const weightModalOverlay = document.getElementById('weight-modal-overlay');
    const weightModalTitle = document.getElementById('weight-modal-title');
    const weightModalPricePerKg = document.getElementById('weight-modal-price-per-kg');
    const weightInput = document.getElementById('weight-input');
    const weightModalTotal = document.getElementById('weight-modal-total');
    const confirmWeightBtn = document.getElementById('confirm-weight-btn');
    const cancelWeightBtn = document.getElementById('cancel-weight-btn');
    
    let productBeingWeighed = null; // Armazena o produto enquanto a pesagem é processada

    // --- Estado da Aplicação (Página Index) ---
    let cart = []; // Carrinho atual

    // --- Funções (Página Index) ---
    
    // Calcula e atualiza o total no modal de pesagem
    function updateWeightModalTotal() {
        if (!productBeingWeighed) return;
        const weight = parseFloat(weightInput.value) || 0;
        const pricePerKg = productBeingWeighed.price;
        const total = weight * pricePerKg;
        weightModalTotal.textContent = formatCurrency(total);
        // Habilita o botão apenas se o peso for válido (maior que zero)
        confirmWeightBtn.disabled = total <= 0;
    }
    
    // Abre o modal de pesagem para um produto
    function openWeightModal(product) {
        productBeingWeighed = product;
        weightModalTitle.textContent = `Pesando: ${product.name}`;
        weightModalPricePerKg.textContent = formatCurrency(product.price);
        weightInput.value = '1.00'; // Valor inicial sugerido
        weightModalOverlay.style.display = 'flex';
        weightInput.focus();
        updateWeightModalTotal();
    }
    
    // Confirma a pesagem e adiciona o produto ao carrinho
    function confirmWeight() {
        const weight = parseFloat(weightInput.value);
        if (weight > 0 && productBeingWeighed) {
            
            // Adiciona o item com nome detalhado e o total como 'price' e quantidade 1.
            // Isso simula o item final já pesado.
            const total = weight * productBeingWeighed.price;
            
            addProductToCartByWeight({
                id: productBeingWeighed.id + '_' + Date.now(), // ID único para a pesagem
                baseId: productBeingWeighed.id,
                name: `${productBeingWeighed.name} (${weight.toFixed(3).replace('.', ',')} Kg)`,
                price: total,
                quantity: 1, // A quantidade é 1, pois o preço é o total da pesagem
                weight: weight
            });
            
            weightModalOverlay.style.display = 'none';
            productBeingWeighed = null;
        } else {
            alert("Por favor, digite um peso válido (maior que zero).");
        }
    }
    
    // Adiciona o produto pesado ao carrinho
    function addProductToCartByWeight(item) {
        // Produtos pesados são sempre adicionados como um novo item na lista,
        // mesmo que tenham o mesmo baseId, pois a pesagem é única.
        cart.push(item);
        renderCart();
    }

    /**
     * Filtra os cards de produtos na seção (área) específica.
     * @param {string} area - ID da seção (ex: 'bar', 'loja').
     * @param {string} searchTerm - O termo digitado na pesquisa.
     */
    function applySearchFilter(area, searchTerm) {
        const areaElement = document.getElementById(area);
        if (!areaElement) return;

        const cards = areaElement.querySelectorAll('.product-card');
        const term = searchTerm.toLowerCase().trim();

        cards.forEach(card => {
            const productName = card.querySelector('.product-name').textContent.toLowerCase();
            
            if (term === '' || productName.includes(term)) {
                card.classList.remove('hidden-by-search');
            } else {
                card.classList.add('hidden-by-search');
            }
        });
    }


    function renderProducts() {
        Object.keys(MOCK_PRODUCTS).forEach(area => {
            if (area === 'fichas') return; 

            const products = MOCK_PRODUCTS[area];
            
            products.forEach(product => {
                const grid = document.getElementById(product.targetGrid);
                if (!grid) {
                    if(product.targetGrid) console.warn(`Grid ${product.targetGrid} não encontrada.`);
                    return;
                }

                const cardClone = productCardTemplate.content.cloneNode(true);
                const cardElement = cardClone.querySelector('.product-card');

                cardElement.dataset.id = product.id; 
                cardElement.querySelector('.product-name').textContent = product.name;
                
                // Se for produto por peso, mostra o preço por Kg
                if (product.isByWeight) {
                    cardElement.querySelector('.product-price').textContent = `${formatCurrency(product.price)} / Kg`;
                } else {
                    cardElement.querySelector('.product-price').textContent = formatCurrency(product.price);
                }

                const stockEl = cardElement.querySelector('.product-stock');
                stockEl.innerHTML = ''; 
                if (product.stock) {
                    Object.keys(product.stock).forEach(stockType => {
                        stockEl.innerHTML += `
                            <span class="stock-label">${stockType}:</span>
                            <span class="stock-value">${product.stock[stockType]}</span>
                        `;
                    });
                } else {
                    stockEl.remove();
                }

                const addButton = cardElement.querySelector('.add-to-cart-btn');
                
                // Lógica de adição: Abre modal se for por peso, ou adiciona diretamente
                if (product.isByWeight) {
                    addButton.textContent = 'Adicionar (Kg)';
                    addButton.addEventListener('click', () => {
                        openWeightModal(product);
                    });
                } else {
                    addButton.addEventListener('click', () => {
                        addToCart(product);
                    });
                }

                grid.appendChild(cardElement);
            });
        });
    }

    // Função de adicionar normal (para produtos unitários)
    function addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++; 
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }
        renderCart();
    }

    // A função de remover precisa considerar IDs únicos de produtos pesados
    function removeFromCart(productId) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex === -1) return; 

        const item = cart[itemIndex];
        
        // Produtos por peso (id.includes('_') ou !Number.isInteger(item.quantity) ) 
        // devem ser removidos totalmente (splice), pois representam uma pesagem única.
        if (item.weight || item.quantity === 1) { 
             cart.splice(itemIndex, 1);
        } else {
            // Se for item unitário normal com QTY > 1, decrementa.
            item.quantity--;
        }
        renderCart();
    }

    function renderCart() {
        cartItemsList.innerHTML = ''; 

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<li class="cart-empty">Carrinho vazio.</li>';
            checkoutBtn.disabled = true; 
            return;
        }

        const total = calculateCartTotal(cart);

        cart.forEach(item => {
            // Para produtos por peso, o preço já é o total e a quantidade é 1
            const itemTotal = item.price * item.quantity;
            
            const quantityDisplay = item.weight 
                ? formatCurrency(item.price) // Se for por peso, mostra o preço total como display
                : `(x${item.quantity})`; 
            
            const nameDisplay = item.weight
                ? item.name // Nome já inclui o peso
                : item.name;

            const li = document.createElement('li');
            li.className = 'cart-item';
            li.dataset.id = item.id;
            li.innerHTML = `
                <div class="cart-item-info">
                    <span class="cart-item-name">${nameDisplay}</span>
                    <span class="cart-item-qty">${quantityDisplay}</span>
                </div>
                <div class="cart-item-controls">
                    <span class="cart-item-price">${formatCurrency(itemTotal)}</span>
                    <button class="remove-from-cart-btn" data-id="${item.id}">&times;</button>
                </div>
            `;
            cartItemsList.appendChild(li);
        });

        cartTotalPriceEl.textContent = formatCurrency(total);
        paymentTotalEl.textContent = formatCurrency(total); 
        checkoutBtn.disabled = false;
    }

    function handleTabSwitch(event) {
        const clickedBtn = event.currentTarget;
        const tabId = clickedBtn.dataset.tab;
        
        tabContents.forEach(tab => {
            if (!tab.classList.contains('active')) return;
            const searchInput = tab.querySelector('.product-search-input');
            if (searchInput) {
                searchInput.value = ''; 
                applySearchFilter(tab.id, ''); 
            }
        });


        navButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(tab => tab.classList.remove('active'));
        clickedBtn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    }

    function clearCart() {
        cart = [];
        renderCart();
    }

    function handleStoreAccount() {
        // ... (Lógica de armazenar conta inalterada) ...
        const customerName = customerNameInput.value.trim();

        if (!customerName) {
            customerNameInput.classList.add('input-error');
            customerNameInput.placeholder = 'Nome é obrigatório!';
            return;
        }
        customerNameInput.classList.remove('input-error');
        customerNameInput.placeholder = 'Digite o nome aqui...';

        let storedAccounts = JSON.parse(localStorage.getItem('storedAccounts')) || [];

        const newAccount = {
            id: Date.now(), 
            name: customerName,
            cart: cart 
        };

        storedAccounts.push(newAccount);

        localStorage.setItem('storedAccounts', JSON.stringify(storedAccounts));

        clearCart();
        paymentOverlay.style.display = 'none';
        customerNameInput.value = ''; 
    }


    // --- Inicialização e Eventos (Página Index) ---

    renderProducts();
    renderCart();

    navButtons.forEach(btn => btn.addEventListener('click', handleTabSwitch));

    // Listeners de Pesquisa
    searchInputs.forEach(input => {
        input.addEventListener('input', (event) => {
            const area = event.currentTarget.dataset.area;
            const searchTerm = event.currentTarget.value;
            applySearchFilter(area, searchTerm);
        });
    });

    // Eventos do Modal de Pesagem (NOVO)
    weightInput.addEventListener('input', updateWeightModalTotal);
    confirmWeightBtn.addEventListener('click', confirmWeight);
    cancelWeightBtn.addEventListener('click', () => {
        weightModalOverlay.style.display = 'none';
        productBeingWeighed = null;
    });

    // Evento do botão de remover (delegação)
    cartItemsList.addEventListener('click', (event) => {
        const removeBtn = event.target.closest('.remove-from-cart-btn');
        if (removeBtn) {
            removeFromCart(removeBtn.dataset.id);
        }
    });

    // Abrir o modal de Pagamento/Armazenamento
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            paymentOverlay.style.display = 'flex';
            customerNameInput.classList.remove('input-error');
            customerNameInput.placeholder = 'Digite o nome aqui...';
        }
    });

    // Botões de Ficha
    addFicha1Btn.addEventListener('click', () => {
        addToCart(MOCK_PRODUCTS.fichas.find(p => p.id === 'f1'));
    });
    addFicha3Btn.addEventListener('click', () => {
        addToCart(MOCK_PRODUCTS.fichas.find(p => p.id === 'f3'));
    });

    // Botões do Modal
    exitPaymentBtnCash.addEventListener('click', () => {
        paymentOverlay.style.display = 'none';
        clearCart(); 
    });

    storeAccountBtn.addEventListener('click', handleStoreAccount);
}


// ==================================================================
//  SCRIPT DA PÁGINA DE CONTAS (INDEX2.HTML) - INALTERADO NA LÓGICA
// ==================================================================
function initIndex2Page() {
    
    // ... (Mantido inalterado para brevidade, mas deve ter a função completa
    //      que lida com contas armazenadas, renderizando itens, removendo, etc.)
    //      A lógica de renderização deve ser adaptada para mostrar produtos por peso
    //      corretamente, assim como foi feito em renderCart() no index.html.
    
    // --- Seletores do DOM (Página Index2) ---
    const grid = document.getElementById('customer-accounts-grid');
    const modal = document.getElementById('account-detail-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalCustomerName = document.getElementById('modal-customer-name');
    const modalItemList = document.getElementById('modal-item-list');
    const modalTotalPrice = document.getElementById('modal-total-price');
    const modalProductGrid = document.getElementById('modal-product-grid');
    const closeAccountBtn = document.getElementById('close-account-btn');
    const productCardTemplate = document.getElementById('product-card-template');

    // --- Estado da Aplicação (Página Index2) ---
    let storedAccounts = [];
    let currentOpenAccountId = null;

    // --- Funções (Página Index2) ---

    
    // Carrega e exibe os cards de cliente (Comandas)
    function loadAndRenderAccounts() {
        storedAccounts = JSON.parse(localStorage.getItem('storedAccounts')) || [];
        grid.innerHTML = ''; // Limpa o grid

        if (storedAccounts.length === 0) {
            grid.innerHTML = '<p class="cart-empty" style="width: 100%; font-size: 1.2rem;">Nenhuma conta armazenada.</p>';
            return;
        }

        storedAccounts.forEach(account => {
            const total = calculateCartTotal(account.cart);
            const card = document.createElement('div');
            card.className = 'customer-card';
            card.dataset.id = account.id;

            // 1. Criar o cabeçalho (Nome)
            let cardContent = `<h3>${account.name}</h3>`;

            // 2. Criar a lista de itens (vertical)
            cardContent += '<ul class="customer-card-items">';
            if (account.cart.length > 0) {
                account.cart.forEach(item => {
                    // Ajuste para exibir item com peso
                    const display = item.weight 
                        ? item.name // Nome já tem o peso
                        : `${item.quantity}x ${item.name}`;
                        
                    cardContent += `<li class="customer-list-item">${display}</li>`;
                });
            } else {
                cardContent += '<li class="cart-empty">Conta vazia.</li>';
            }
            cardContent += '</ul>';

            // 3. Criar o rodapé com total
            cardContent += `
                <div class="customer-card-total">
                    <strong>Total: ${formatCurrency(total)}</strong>
                </div>
            `;
            
            // Define o HTML do card
            card.innerHTML = cardContent;

            // Adiciona evento de clique para abrir o modal
            card.addEventListener('click', () => openAccountModal(account.id));
            grid.appendChild(card);
        });
    }


    // Abre o modal com os detalhes da conta
    function openAccountModal(accountId) {
        currentOpenAccountId = accountId;
        const account = storedAccounts.find(a => a.id === accountId);
        if (!account) return;

        modalCustomerName.textContent = account.name;
        renderModalDetails(account);
        modal.style.display = 'flex';
    }

    // Preenche os detalhes (lista de itens e total) do modal
    function renderModalDetails(account) {
        modalItemList.innerHTML = '';
        if (!account || account.cart.length === 0) {
            modalItemList.innerHTML = '<li class="cart-empty">Nenhum item nesta conta.</li>';
            modalTotalPrice.textContent = formatCurrency(0);
            return;
        }

        const total = calculateCartTotal(account.cart);
        
        account.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            
            // Ajuste para exibir item com peso
            const quantityDisplay = item.weight 
                ? formatCurrency(item.price) // Se for por peso, mostra o preço total como display
                : `(x${item.quantity})`; 
            
            const nameDisplay = item.weight
                ? item.name // Nome já inclui o peso
                : item.name;
            
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <div class="cart-item-info">
                    <span class="cart-item-name">${nameDisplay}</span>
                    <span class="cart-item-qty">${quantityDisplay}</span>
                </div>
                <div class="cart-item-controls">
                    <span class="cart-item-price">${formatCurrency(itemTotal)}</span>
                    <button class="remove-from-cart-btn" data-id="${item.id}" data-account-id="${account.id}">&times;</button>
                </div>
            `;
            modalItemList.appendChild(li);
        });

        modalTotalPrice.textContent = formatCurrency(total);
    }

    // Preenche o grid de "Adicionar Produtos" no modal
    function renderModalProductGrid() {
        modalProductGrid.innerHTML = ''; // Limpa o container principal
        
        // Mapeamento para nomes de exibição (NOVO: inclui Construção)
        const displayNames = {
            'bar': 'Bar - Bebidas e Petiscos',
            'loja': 'Loja Geral - Mercearia',
            'acougue': 'Açougue - Carnes',
            'construcao': 'Construção - Materiais'
        };

        // Encontra todos os produtos em todas as áreas, incluindo os do Açougue e Construção
        const allProductsFlat = Object.keys(MOCK_PRODUCTS).reduce((acc, areaKey) => {
            if (areaKey !== 'fichas') {
                acc[areaKey] = MOCK_PRODUCTS[areaKey].flat();
            }
            return acc;
        }, {});


        Object.keys(allProductsFlat).forEach(areaKey => {
            const products = allProductsFlat[areaKey];
            
            if (products.length > 0) {
                
                const titleEl = document.createElement('h3');
                titleEl.textContent = displayNames[areaKey] || areaKey.toUpperCase();
                modalProductGrid.appendChild(titleEl);

                const categoryGrid = document.createElement('div');
                categoryGrid.className = 'product-grid-2-col'; 
                
                products.forEach(product => {
                    const cardClone = productCardTemplate.content.cloneNode(true);
                    const cardElement = cardClone.querySelector('.product-card');

                    cardElement.dataset.id = product.id; 
                    cardElement.querySelector('.product-name').textContent = product.name;
                    
                    // Exibe preço correto (por Kg ou unitário)
                    if (product.isByWeight) {
                        cardElement.querySelector('.product-price').textContent = `${formatCurrency(product.price)} / Kg`;
                    } else {
                        cardElement.querySelector('.product-price').textContent = formatCurrency(product.price);
                    }
                    
                    cardElement.querySelector('.product-stock')?.remove();

                    const btn = cardElement.querySelector('.add-to-cart-btn');
                    
                    if (product.isByWeight) {
                         btn.textContent = 'Adicionar (Kg)';
                         // OBS: Não há como abrir o modal de pesagem simples aqui sem re-escrever
                         // muito código. Por simplicidade, vou usar um prompt básico, mas idealmente
                         // um modal de pesagem próprio para INDEX2 seria a solução correta.
                         btn.addEventListener('click', () => {
                             const weightStr = prompt(`Digite o peso de ${product.name} em Kg (Ex: 1.500):`);
                             const weight = parseFloat(weightStr);
                             if (weight > 0) {
                                 const total = weight * product.price;
                                 addProductToAccountByWeight(product, weight, total);
                             } else if (weightStr !== null && weightStr.trim() !== '') {
                                 alert("Peso inválido. Ação cancelada.");
                             }
                         });
                    } else {
                        btn.addEventListener('click', () => {
                            addProductToAccount(product);
                        });
                    }
                    
                    categoryGrid.appendChild(cardElement);
                });

                modalProductGrid.appendChild(categoryGrid);
            }
        });
    }
    
    // NOVO: Adiciona produto por peso à conta
    function addProductToAccountByWeight(product, weight, total) {
        if (!currentOpenAccountId) return;
        const account = storedAccounts.find(a => a.id === currentOpenAccountId);
        if (!account) return;
        
        account.cart.push({
            id: product.id + '_' + Date.now(),
            baseId: product.id,
            name: `${product.name} (${weight.toFixed(3).replace('.', ',')} Kg)`,
            price: total, // Price é o total da pesagem
            quantity: 1,  // Quantity é 1
            weight: weight
        });
        
        saveAccounts();
        renderModalDetails(account);
    }

    // Adiciona um produto à conta que está aberta (unitário)
    function addProductToAccount(product) {
        if (!currentOpenAccountId) return;
        const account = storedAccounts.find(a => a.id === currentOpenAccountId);
        if (!account) return;

        // Lógica de "addToCart" mas para a conta
        // Busca baseId para encontrar produtos pesados (que não devem ser agrupados)
        const existingItem = account.cart.find(item => item.id === product.id && !item.weight);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            const productToAdd = MOCK_PRODUCTS.fichas.find(p => p.id === product.id) || product;

            account.cart.push({
                id: productToAdd.id,
                name: productToAdd.name,
                price: productToAdd.price,
                quantity: 1
            });
        }

        // Salva e atualiza a tela
        saveAccounts();
        renderModalDetails(account);
    }

    // Remove um item da conta que está aberta
    function removeProductFromAccount(productId) {
        if (!currentOpenAccountId) return;
        const account = storedAccounts.find(a => a.id === currentOpenAccountId);
        if (!account) return;

        const itemIndex = account.cart.findIndex(item => item.id === productId);
        if (itemIndex === -1) return;

        const item = account.cart[itemIndex];
        
        // Se for item por peso (item.weight) ou item unitário com QTY=1, remove totalmente
        if (item.weight || item.quantity === 1) { 
             account.cart.splice(itemIndex, 1);
        } else {
            // Se for item unitário normal com QTY > 1, decrementa.
            item.quantity--;
        }

        // Salva e atualiza a tela
        saveAccounts();
        renderModalDetails(account);
    }

    // Fecha a conta (recebeu o pagamento)
    function handleCloseAccount() {
        if (!currentOpenAccountId) return;
        
        storedAccounts = storedAccounts.filter(a => a.id !== currentOpenAccountId);
        
        saveAccounts();

        modal.style.display = 'none';
        currentOpenAccountId = null;
        loadAndRenderAccounts();
    }

    // Salva o array 'storedAccounts' no localStorage
    function saveAccounts() {
        localStorage.setItem('storedAccounts', JSON.stringify(storedAccounts));
        
        loadAndRenderAccounts();
    }


    // --- Inicialização e Eventos (Página Index2) ---

    loadAndRenderAccounts();
    renderModalProductGrid(); 

    // Fechar o modal
    modalCloseBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        currentOpenAccountId = null;
        loadAndRenderAccounts();
    });

    // Fechar a conta
    closeAccountBtn.addEventListener('click', handleCloseAccount);

    // Evento de remover item (delegação, dentro do modal)
    modalItemList.addEventListener('click', (event) => {
        const removeBtn = event.target.closest('.remove-from-cart-btn');
        if (removeBtn) {
            removeProductFromAccount(removeBtn.dataset.id);
        }
    });
}