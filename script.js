// 1. FUNÇÃO DO CALENDÁRIO DE PLANTIO
function filtrarCalendario(estacao) {
    const resultado = document.getElementById("resultado-calendario");
    
    let conteudo = "";

    if (estacao === "primavera") {
        conteudo = `<h3>🌱 Recomendações de Primavera:</h3>
                    <ul>
                        <li><strong>O que plantar:</strong> Abóbora, Tomate, Milho, Alface e Cenoura.</li>
                        <li><strong>Dica sustentável:</strong> Ótima época para plantar flores companheiras (como o Cravo-de-defunto) junto às hortaliças para espantar pragas naturalmente.</li>
                    </ul>`;
    } else if (estacao === "verao") {
        conteudo = `<h3>☀️ Recomendações de Verão:</h3>
                    <ul>
                        <li><strong>O que plantar:</strong> Feijão, Melancia, Berinjela, Quiabo e Pimentão.</li>
                        <li><strong>Dica sustentável:</strong> O sol é forte! Use coberturas mortas (palhada ou folhas secas) sobre o solo para manter a umidade e economizar água de irrigação.</li>
                    </ul>`;
    } else if (estacao === "outono") {
        conteudo = `<h3>🍂 Recomendações de Outono:</h3>
                    <ul>
                        <li><strong>O que plantar:</strong> Brócolis, Couve, Repolho, Espinafre e Beterraba.</li>
                        <li><strong>Dica sustentável:</strong> Período ideal para preparar compostagem orgânica com as folhas secas que caem das árvores.</li>
                    </ul>`;
    } else if (estacao === "inverno") {
        conteudo = `<h3>❄️ Recomendações de Inverno:</h3>
                    <ul>
                        <li><strong>O que plantar:</strong> Alho, Cebola, Ervilha, Rabanete e Aveia (para adubação verde).</li>
                        <li><strong>Dica sustentável:</strong> O crescimento é mais lento. Proteja brotos jovens de geadas e evite regar em excesso para não apodrecer as raízes.</li>
                    </ul>`;
    }

    resultado.innerHTML = conteudo;
}

// 2. FUNÇÃO DAS RECEITAS DE DEFENSIVOS NATURAIS
function mostrarReceita() {
    const select = document.getElementById("select-defensivo");
    const resultado = document.getElementById("resultado-receita");
    const valor = select.value;

    if (valor === "") {
        resultado.innerHTML = '<p class="placeholder">Selecione um defensivo para exibir a receita.</p>';
        return;
    }

    let conteudo = "";

    if (valor === "bordalesa") {
        conteudo = `<h3>Calda Bordalesa (Combate Fungos)</h3>
                    <p><strong>Ingredientes:</strong> 100g de Sulfato de Cobre, 100g de Cal Virgem, 10 Litros de água.</p>
                    <p><strong>Modo de Preparo:</strong> Dissolva o sulfato de cobre em 5L de água (em um balde plástico). Em outro balde, dissolva a cal em mais 5L de água. Junte a solução de cobre em cima da água de cal (nunca o contrário!) mexendo bem.</p>
                    <p><em>*Atenção: Use no mesmo dia e faça o teste do prego para garantir que não está ácida demais antes de aplicar nas plantas.</em></p>`;
    } else if (valor === "fumo") {
        conteudo = `<h3>Extrato de Fumo (Combate Pulgões e Lagartas)</h3>
                    <p><strong>Ingredientes:</strong> 100g de fumo em corda, 1 Litro de água, 1 colher de sabão neutro picado.</p>
                    <p><strong>Modo de Preparo:</strong> Pique o fumo e coloque para ferver na água por 15 minutos. Coe a mistura, adicione o sabão neutro (ajuda a fixar o remédio nas folhas). Para aplicar, dilua cada copo desse extrato em 4 copos de água limpa.</p>`;
    } else if (valor === "alho") {
        conteudo = `<h3>Solução de Alho (Repelente Natural de Pragas e Insetos)</h3>
                    <p><strong>Ingredientes:</strong> 1 dente de alho grande, 1 Litro de água.</p>
                    <p><strong>Modo de Preparo:</strong> Bata o alho com um copo de água no liquidificador. Deixe descansar por 24 horas. Coe a mistura e complete com o restante do litro de água. Borrifar diretamente nas folhas afetadas.</p>`;
    }

    resultado.innerHTML = conteudo;
}

// 3. FUNÇÃO DO SIMULADOR DE ROTAÇÃO DE CULTURAS
function calcularRotacao() {
    const culturaAtual = document.getElementById("cultura-atual").value;
    const resultado = document.getElementById("resultado-rotacao");

    let proximaCultura = "";
    let explicacao = "";

    if (culturaAtual === "milho") {
        proximaCultura = "Feijão, Ervilha ou Crotalária (Leguminosas)";
        explicacao = "O milho gasta muito nitrogênio do solo. As leguminosas possuem bactérias em suas raízes que conseguem 'pegar' o nitrogênio do ar e devolvê-lo para a terra, recuperando a fertilidade do solo naturalmente!";
    } else if (culturaAtual === "tomate") {
        proximaCultura = "Alface, Rúcula ou Almeirão (Folhosas)";
        explicacao = "O tomate atrai muitas pragas específicas do solo e gasta nutrientes profundos. Plantar hortaliças de folhas logo em seguida ajuda a quebrar o ciclo de doenças, pois elas têm raízes curtas e exigem nutrientes diferentes.";
    } else if (culturaAtual === "feijao") {
        proximaCultura = "Milho, Mandioca ou Batata (Gramíneas/Tubérculos)";
        explicacao = "Como o feijão deixou o solo rico em Nitrogênio, a próxima cultura (como o milho ou tubérculos) vai aproveitar esse adubo natural gratuito para crescer forte e com alto rendimento.";
    }

    resultado.innerHTML = `<h3>🔄 Recomendação de Próximo Plantio:</h3>
                            <p><strong>Plante a seguir:</strong> <span style="color: #2e7d32; font-weight:bold;">${proximaCultura}</span></p>
                            <p><strong>Por que fazer isso?</strong> ${explicacao}</p>`;
}