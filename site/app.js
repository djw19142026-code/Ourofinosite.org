

// --- 6. FORMULÁRIO DE PEDIDOS ---


// O evento 'submit' acontece quando a pessoa clica no botão de enviar ou aperta Enter
document.getElementById('form-pedidos').addEventListener('submit', async function(e) {
    
    // e.preventDefault() evita que a página recarregue. 
    // Sem isso, o JS morre antes de conseguir enviar os dados.
    e.preventDefault();

    //  CAPTURA DOS DADOS 
    // Assim, o JS lê o que está escrito no exato momento do clique

    // Selecionamos o botão que foi clicado através do 'e.target' (o formulário)
   
    // Guardamos o texto "Enviar Pedido" para devolver ao botão no final
    const nome = document.getElementById('nome-solicitante').value;
    const lista = document.getElementById('lista-itens').value;
    const btn = e.target.querySelector('button');
    const textoOriginal = btn.innerText;


    
    
    // O link do Google Apps Script que criamos no item 2
    const scriptURL = 'https://script.google.com/macros/s/AKfycbxcGyNYNExyjvyRb1ZFUwnlbNtEGsJ5MkV26rKYfztI33bEUCL3qRqLxiG8l-N20il6jQ/exec'; 

    // BLOQUEIO DE SEGURANÇA: Muda o visual para o usuário não clicar duas vezes
    btn.disabled = true; 
    btn.innerText = "Enviando... aguarde";

    // O bloco 'try' tenta executar o código. Se algo falhar, ele pula para o 'catch'
    try {
        // FETCH: O "entregador". Ele leva os dados até o endereço (scriptURL)
        // await: Diz ao JS para esperar o entregador chegar lá antes de continuar
        const response = await fetch(scriptURL, {
            // POST: Método de envio (como colocar uma carta no correio)
            method: 'POST', 
            
            // mode 'no-cors': Um ajuste para o Google não bloquear a entrega por segurança
            mode: 'no-cors', 
            
            // BODY: É o conteúdo da caixa. 
            // JSON.stringify: Converte seu objeto {nome, lista} em TEXTO, pois a internet só transporta texto
            body: JSON.stringify({ 
                nome: document.getElementById('nome-solicitante').value, 
                lista: document.getElementById('lista-itens').value 
            }),
        });

        // Se o código chegou aqui, significa que a "viagem" do fetch deu certo
        alert("✅ Enviado! O pedido chegou na planilha da congregação.");
        
        // .reset() limpa todos os campos do formulário automaticamente
        document.getElementById('form-pedidos').reset();

    } catch (error) {
        // CATCH: O "escudo". Se a internet cair ou o link estiver quebrado, o erro cai aqui
        console.error('Detalhe do erro:', error);
        
        // Avisa ao usuário que houve um problema REAL de conexão
        alert("❌ Erro de conexão! Verifique seu Wi-Fi ou dados móveis.");
        
    } finally {
        // FINALLY: A "limpeza". Ele roda dando certo ou dando errado.
        // Aqui devolvemos o botão ao estado original para a pessoa tentar de novo
        btn.disabled = false;
        btn.innerText = textoOriginal;
    }

});

