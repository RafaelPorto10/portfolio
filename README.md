# 💼 Portfólio — Rafael Porto

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

Site pessoal de portfólio, desenvolvido em HTML, CSS e JavaScript puro (sem frameworks), reunindo meus principais projetos, trajetória profissional e certificados.

🔗 **[Ver site publicado](#)** _(adicione aqui o link após o deploy)_

## 🔗 Acesso rápido

- [Visão geral](#-visão-geral)
- [Seções do site](#-seções-do-site)
- [Tecnologias](#-tecnologias)
- [Como rodar localmente](#-como-rodar-localmente)
- [Como atualizar o conteúdo](#-como-atualizar-o-conteúdo)
- [Projetos em destaque](#-projetos-em-destaque)

---

## 🎯 Visão geral

De Analista de TI (Infraestrutura & Redes) migrando para desenvolvimento, com meta de curto prazo em uma vaga como desenvolvedor e meta de longo prazo em DevOps. Este portfólio documenta essa transição: trajetória, projetos práticos desenvolvidos no processo e certificações concluídas.

---

## 📑 Seções do site

- **Hero** — apresentação com terminal animado mostrando a trajetória (suporte técnico → infraestrutura → programação → DevOps)
- **Sobre** — resumo profissional
- **Trajetória** — linha do tempo da carreira
- **Projetos** — cards com descrição, tecnologias, imagens e links para cada repositório
- **Certificados** — cursos e certificações concluídos
- **Experiência** — histórico profissional
- **Contato** — LinkedIn, GitHub e download de currículo em PDF

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Estrutura | HTML5 semântico |
| Estilo | CSS3 puro (sem framework) |
| Interatividade | JavaScript vanilla (sem dependências) |
| Dados dos projetos | `data.json` (carregado dinamicamente) |

---

## ✅ Como rodar localmente

Como é um site 100% estático, não precisa de servidor nem instalação de dependências:

1. Abra a pasta no VS Code
2. Clique com o botão direito em `index.html` → **Open with Live Server** (ou apenas abra o arquivo direto no navegador)

> ⚠️ Se abrir o `index.html` direto pelo navegador (`file://`), alguns navegadores bloqueiam o `fetch` do `data.json` por segurança. Nesse caso, o site usa automaticamente um conjunto de dados de backup embutido no `script.js`, então nada fica quebrado — mas para editar o conteúdo de verdade, o ideal é sempre rodar com Live Server.

---

## ✏️ Como atualizar o conteúdo

Os projetos e certificados exibidos vêm do arquivo **`data.json`**. Para adicionar, remover ou editar um projeto, basta editar esse arquivo — não é necessário mexer no HTML ou JS.

> 💡 O site também tem um modo de edição visual (clique correspondente no rodapé + senha), que salva um rascunho local no navegador via `localStorage`. É uma conveniência para pré-visualizar mudanças antes de editar o `data.json` manualmente — **não é um sistema de autenticação real** (a senha fica visível no código-fonte público), então nenhuma informação sensível deve depender dela.

---

## 🌟 Projetos em destaque

| Projeto | Stack | Repositório |
|---|---|---|
| **Casa Falcone** — Cardápio Digital | Python, Flask, SQLite | [GitHub](https://github.com/RafaelPorto10/casa-falcone) |
| **BI Vendas** — Painel Comercial | Python, Flask, Pandas, Chart.js | [GitHub](https://github.com/RafaelPorto10/bi-vendas) |
| **CreHub** — Diagnóstico Inteligente | React, TypeScript, Vite | [GitHub](https://github.com/RafaelPorto10/crehub-challenge) |
| **HemoVida** — Doadores de Sangue | Python, Flask, JSON | [GitHub](https://github.com/RafaelPorto10/hemovida) |

---

## 🚀 Melhorias futuras

- Deploy com domínio próprio (GitHub Pages, Vercel ou Netlify)
- Adicionar links de demo ao vivo de cada projeto
- Versão em inglês para vagas internacionais/remotas

---

## 👤 Contato

**Rafael Porto**

[LinkedIn](https://www.linkedin.com/in/rafaelportodesenvolvedor) · [GitHub](https://github.com/RafaelPorto10)
