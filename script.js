document.addEventListener('DOMContentLoaded', () => {
    // Define a data de referência como hoje automaticamente
    const hoje = new Date();
    const diaStr = String(hoje.getDate()).padStart(2, '0');
    const mesStr = String(hoje.getMonth() + 1).padStart(2, '0');
    const anoStr = hoje.getFullYear();
    document.getElementById('data_ref').value = `${diaStr}/${mesStr}/${anoStr}`;

    // Máscara de input para DD/MM/AAAA
    const inputsData = document.querySelectorAll('input[type="text"]');
    inputsData.forEach(input => {
        input.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 2) value = value.slice(0, 2) + '/' + value.slice(2);
            if (value.length > 5) value = value.slice(0, 5) + '/' + value.slice(5, 9);
            e.target.value = value;
        });
    });

    // Função de redução (idêntica à lógica PHP)
    function reduzirNumeroCiclo(num) {
        while (num > 9 && num !== 11 && num !== 22) {
            let soma = 0;
            let temp = num;
            while (temp > 0) {
                soma += temp % 10;
                temp = Math.floor(temp / 10);
            }
            num = soma;
        }
        return num;
    }

    // 1. Função para o ANO PESSOAL: Reduz ESTRITAMENTE a 1-9 (ignora mestres 11 e 22)
    function reduzirParaDigitoUnico(num) {
        while (num > 9) {
            let soma = 0;
            let temp = num;
            while (temp > 0) {
                soma += temp % 10;
                temp = Math.floor(temp / 10);
            }
            num = soma;
        }
        return num; // Sempre retornará entre 1 e 9
    }

    // Função para parsear data DD/MM/AAAA
    function parseData(dataStr) {
        const partes = dataStr.split('/');
        if (partes.length !== 3) return null;
        const dia = parseInt(partes[0], 10);
        const mes = parseInt(partes[1], 10);
        const ano = parseInt(partes[2], 10);
        
        // Validação básica
        if (isNaN(dia) || isNaN(mes) || isNaN(ano) || dia < 1 || dia > 31 || mes < 1 || mes > 12 || ano < 1900) {
            return null;
        }
        return { dia, mes, ano };
    }

    // Manipulação do Formulário
    document.getElementById('calcForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const dataNascStr = document.getElementById('data_nasc').value;
        const dataRefStr = document.getElementById('data_ref').value;
        const loadingEl = document.getElementById('loading');
        const errorEl = document.getElementById('error');
        const resultadosEl = document.getElementById('resultados');

        // Reset UI
        errorEl.classList.add('hidden');
        resultadosEl.classList.add('hidden');
        loadingEl.classList.remove('hidden');

        const nasc = parseData(dataNascStr);
        const ref = parseData(dataRefStr);

        if (!nasc || !ref) {
            loadingEl.classList.add('hidden');
            errorEl.textContent = "Por favor, informe datas válidas no formato DD/MM/AAAA.";
            errorEl.classList.remove('hidden');
            return;
        }

        try {
            // Busca o JSON (funciona perfeitamente no GitHub Pages)
            const response = await fetch('dados.json');
            if (!response.ok) throw new Error("Falha ao carregar o banco de dados.");
            const descricoes = await response.json();

            // Lógica do Aniversário
            const jaFezAniversario = (ref.mes > nasc.mes) || (ref.mes === nasc.mes && ref.dia >= nasc.dia);
            const anoReferencia = jaFezAniversario ? ref.ano : (ref.ano - 1);

            // Cálculos
            // Ano Pessoal: Soma dia + mês + ano de referência, e reduz SEMPRE a 1-9
            const anoPessoal = reduzirParaDigitoUnico(nasc.dia + nasc.mes + anoReferencia);           
            const mesPessoal = reduzirNumeroCiclo(anoPessoal + ref.mes);
            const diaPessoal = reduzirNumeroCiclo(mesPessoal + ref.dia);

            // Preenchimento da UI
            document.getElementById('res-ano').textContent = anoPessoal;
            document.getElementById('desc-ano').textContent = descricoes.ano_pessoal[anoPessoal] || "Descrição não encontrada.";

            document.getElementById('res-mes').textContent = mesPessoal;
            document.getElementById('desc-mes').textContent = descricoes.mes_pessoal[mesPessoal] || "Descrição não encontrada.";

            document.getElementById('res-dia').textContent = diaPessoal;
            document.getElementById('desc-dia').textContent = descricoes.dia_pessoal[diaPessoal] || "Descrição não encontrada.";

            const msgAniversario = jaFezAniversario 
                ? `Como você já fez aniversário em ${ref.ano}, usamos ${anoReferencia} como ano de referência.` 
                : `Como você ainda não fez aniversário em ${ref.ano}, usamos ${anoReferencia} como ano de referência.`;
            
            document.getElementById('obs-aniversario').textContent = `Observação: ${msgAniversario}`;

            loadingEl.classList.add('hidden');
            resultadosEl.classList.remove('hidden');

        } catch (err) {
            loadingEl.classList.add('hidden');
            errorEl.textContent = "Erro ao carregar os dados. Verifique se o arquivo dados.json está na mesma pasta.";
            errorEl.classList.remove('hidden');
            console.error(err);
        }
    });
});
