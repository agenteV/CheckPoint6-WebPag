document.addEventListener("DOMContentLoaded", function () {

    const Form = document.getElementById("form");

    const tabelaResultados = document.getElementById("tabela-resultados");
    
    Form.addEventListener("submit", function (event) {
        
        
        event.preventDefault();

        
        const nome = document.getElementById("nome-cliente").value.trim(); 

        const email = document.getElementById("email-cliente").value; 
        
        const tipoClienteSelect = document.getElementById("tipo-cliente");
        const tipoClienteValue = tipoClienteSelect.value; 
        const tipoClienteTexto = tipoClienteSelect.options[tipoClienteSelect.selectedIndex].text; 

        const produtoSelect = document.getElementById("produto-apple"); 

        const precoOriginal = parseFloat(produtoSelect.value); 
        
        const produtoNome = produtoSelect.options[produtoSelect.selectedIndex].text.split('-')[0].trim();

        const numParcelas = parseInt(document.getElementById("num-parcelas").value); 

        
        let descontoPercentual = 0;
        switch (tipoClienteValue) {
            case "A":
                descontoPercentual = 0.05; 
                break;
            case "B":
                descontoPercentual = 0.15; 
                break;
            case "C":
                descontoPercentual = 0.20; 
                break;
        }

        const valorDesconto = precoOriginal * descontoPercentual; 

        const valorFinal = precoOriginal - valorDesconto; 

        const valorParcela = valorFinal / numParcelas; 

      
        function formatarMoeda(valor) {
            return "R$ " + valor.toFixed(2);
        }

        const precoOriginalFormatado = formatarMoeda(precoOriginal); 
        const valorDescontoFormatado = formatarMoeda(valorDesconto); 
        const valorFinalFormatado = formatarMoeda(valorFinal); 
        
        const parceladoString = `${numParcelas}x ${formatarMoeda(valorParcela)}`;

        const novaLinha = tabelaResultados.insertRow(); 

        novaLinha.insertCell(0).textContent = nome; 
        novaLinha.insertCell(1).textContent = email; 
        novaLinha.insertCell(2).textContent = produtoNome;
        novaLinha.insertCell(3).textContent = tipoClienteTexto; 
        novaLinha.insertCell(4).textContent = numParcelas; 
        novaLinha.insertCell(5).textContent = precoOriginalFormatado; 
        novaLinha.insertCell(6).textContent = valorDescontoFormatado; 
        novaLinha.insertCell(7).textContent = valorFinalFormatado; 
        novaLinha.insertCell(8).textContent = parceladoString; 
       
        Form.reset();

       Form.nome-cliente.focus();
    });

});