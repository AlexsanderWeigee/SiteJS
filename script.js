const questoes = [
    {
        pergunta: "1. Quem criou o JavaScript em 1995 e em quanto tempo desenvolveu sua primeira versão?",
        opcoes: [
            "Bill Gates, em 30 dias",
            "Brendan Eich, em apenas 10 dias",
            "James Gosling, em 1 ano",
            "Linus Torvalds, em 2 semanas"
        ],
        correta: 1
    },
    {
        pergunta: "2. Quais foram os dois nomes originais do JavaScript antes de receber o nome atual?",
        opcoes: [
            "Java Lite e WebScript",
            "JScript e ECMAScript",
            "Mocha e LiveScript",
            "NodeScript e Floodlight"
        ],
        correta: 2
    },
    {
        pergunta: "3. Por que a linguagem foi renomeada para JavaScript na época de seu lançamento?",
        opcoes: [
            "Porque era uma atualização oficial do Java",
            "Como uma jogada de marketing para aproveitar a popularidade do Java",
            "Porque foi comprada pela Oracle",
            "Porque só funcionava em servidores Java"
        ],
        correta: 1
    },
    {
        pergunta: "4. Qual organização padronizou o JavaScript em 1997 criando a especificação ECMAScript?",
        opcoes: [
            "Sun Microsystems",
            "Microsoft",
            "Ecma International",
            "W3C"
        ],
        correta: 2
    },
    {
        pergunta: "5. Na analogia da 'Trindade da Web' (construção de uma casa), o que o CSS representa?",
        opcoes: [
            "As paredes, o chão e o teto (Estrutura)",
            "A pintura, o acabamento e a decoração (Estilo)",
            "A automação da casa e o controle remoto (Comportamento)",
            "A planta baixa da construção"
        ],
        correta: 1
    },
    {
        pergunta: "6. O que é o DOM (Document Object Model) segundo o texto?",
        opcoes: [
            "Um banco de dados usado pelo JavaScript",
            "A representação em memória da página HTML organizada em uma árvore de nós",
            "Um programa para compilar código Java",
            "O servidor onde o site fica hospedado"
        ],
        correta: 1
    },
    {
        pergunta: "7. Qual é a função do recurso ASI (Inserção Automática de Ponto e Vírgula)?",
        opcoes: [
            "Traduzir o código para linguagem de máquina",
            "Atuar em quebras de linha para evitar erros de sintaxe quando falta ponto e vírgula",
            "Apagar comentários e espaços em branco",
            "Validar formulários HTML automaticamente"
        ],
        correta: 1
    },
    {
        pergunta: "8. Quais símbolos são usados para agrupar comandos em uma 'instrução de bloco' (como no comando if)?",
        opcoes: [
            "Parênteses ( )",
            "Colchetes [ ]",
            "Chaves { }",
            "Aspas duplas \" \""
        ],
        correta: 2
    },
    {
        pergunta: "9. Segundo o texto, quais tecnologias permitiram que o JavaScript se expandisse também para o back-end?",
        opcoes: [
            "HTML5 e CSS3",
            "Node.js e Express",
            "JScript e Floodlight",
            "Java e Oracle"
        ],
        correta: 1
    },
    {
        pergunta: "10. De acordo com a seção 'Java vs JavaScript', qual é a principal diferença de foco entre as duas linguagens?",
        opcoes: [
            "JavaScript foca em front-end e páginas web interativas; Java é direcionado para back-end e softwares autônomos",
            "Java é usado apenas para estilizar páginas e JavaScript para bancos de dados",
            "As duas são exatamente a mesma linguagem, mudando apenas o navegador",
            "JavaScript só roda em dispositivos limitados e Java apenas em navegadores"
        ],
        correta: 0
    }
];


const container = document.getElementById("perguntas-container");

if (container) {
    questoes.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("pergunta-card");
        card.id = `card-${index}`;

        let opcoesHTML = "";
        item.opcoes.forEach((opcao, i) => {
            opcoesHTML += `
                <label class="opcao-label">
                    <input type="radio" name="pergunta${index}" value="${i}">
                    ${opcao}
                </label>
            `;
        });

        card.innerHTML = `
            <h3>${item.pergunta}</h3>
            ${opcoesHTML}
        `;
        container.appendChild(card);
    });
}


function iniciarQuiz() {
    const btnIniciar = document.getElementById("btn-iniciar");
    const formQuiz = document.getElementById("quiz-form");

    if (btnIniciar) btnIniciar.style.display = "none";
    if (formQuiz) formQuiz.classList.remove("oculto");
}


function corrigirQuiz() {
    let acertos = 0;
    let respondidas = 0;

    questoes.forEach((_, index) => {
        const marcada = document.querySelector(`input[name="pergunta${index}"]:checked`);
        if (marcada) {
            respondidas++;
        }
    });

    const caixaResultado = document.getElementById("resultado-quiz");
    caixaResultado.style.display = "block";

    if (respondidas < questoes.length) {
        caixaResultado.style.backgroundColor = "#fff3cd";
        caixaResultado.style.color = "#856404";
        caixaResultado.innerHTML = `Atenção: Você respondeu ${respondidas} de ${questoes.length} perguntas. Responda todas para ver sua nota!`;
        return;
    }

    questoes.forEach((item, index) => {
        const marcada = document.querySelector(`input[name="pergunta${index}"]:checked`);
        const card = document.getElementById(`card-${index}`);

        if (Number(marcada.value) === item.correta) {
            acertos++;
            card.style.borderColor = "#28a745";
            card.style.backgroundColor = "#e8f8ed";
        } else {
            card.style.borderColor = "#dc3545";
            card.style.backgroundColor = "#fdecea";
        }
    });

    if (acertos >= 7) {
        caixaResultado.style.backgroundColor = "#d4edda";
        caixaResultado.style.color = "#155724";
        caixaResultado.innerHTML = `Parabéns! Sua nota foi <strong>${acertos}.0 / 10</strong> — Você PASSOU!`;
    } else {
        caixaResultado.style.backgroundColor = "#f8d7da";
        caixaResultado.style.color = "#721c24";
        caixaResultado.innerHTML = `Sua nota foi <strong>${acertos}.0 / 10</strong> — Não atingiu a média 7.0. Clique em "Resetar" e tente novamente!`;
    }
}


function resetarQuiz() {
    document.getElementById("quiz-form").reset();

    questoes.forEach((_, index) => {
        const card = document.getElementById(`card-${index}`);
        card.style.borderColor = "var(--cor-fonte)";
        card.style.backgroundColor = "#f9f9f9";
    });

    const caixaResultado = document.getElementById("resultado-quiz");
    caixaResultado.style.display = "none";
    caixaResultado.innerHTML = "";

    document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
}
