# 🎬 Projeto Espaço Institucional & Comunidade (Django + Front-end Dinâmico)

Este projeto consiste em uma aplicação web desenvolvida em **Django** que integra uma página institucional com recursos dinâmicos e interativos de front-end. O objetivo principal foi criar uma interface limpa, segura e com persistência de dados em banco de dados.

## 🚀 Tecnologias Utilizadas

* **Back-end:** Python 3 + Django Framework
* **Front-end:** HTML5, CSS3 (Flexbox/Layout Absoluto) e JavaScript Puro (Vanilla JS)
* **Banco de Dados:** Integração nativa do Django (PostgreSQL / SQLite)
* **Mídias:** Incorporação de API de Vídeos do YouTube

---

## 📚 Arquitetura e Pilares de Estudo do Projeto

Para revisar e aprofundar os conceitos aplicados neste sistema, foque nos seguintes tópicos:

### 1. Sistema de Arquivos Estáticos no Django (`{% static %}`)
* **O que foi visto:** Uso da tag `{% load static %}` para mapear e carregar folhas de estilo (`style.css`), scripts (`script.js`) e imagens locais de forma otimizada pelo servidor de desenvolvimento do Django.
* **Dica de Estudo:** Entender a diferença entre arquivos `STATIC` (arquivos de desenvolvimento do sistema) e arquivos `MEDIA` (arquivos enviados pelos usuários no banco de dados).

### 2. Segurança e Requisições Cross-Origin (Erro 153 do YouTube)
* **O que foi visto:** Resolução de bloqueios de segurança de navegadores modernos ao incorporar IFrames de plataformas externas.
* **Conceito-chave:** Uso do atributo `referrerpolicy="strict-origin-when-cross-origin"` e o parâmetro `?origin=http://127.0.0.1:8000` para validar a origem da requisição perante a API do Google.

### 3. Engenharia de Layout: O Carrossel Interativo
* **O que foi visto:** Construção de um banner rotativo do zero sem o uso de bibliotecas externas (como Bootstrap).
* **Conceito-chave:** * **CSS:** Uso de `position: relative` no container e `position: absolute` com `opacity: 0` para empilhar as imagens e controlar a visibilidade através da classe `.active`. Uso de `object-fit: cover` para impedir a distorção visual de fotos gigantes.
    * **JavaScript:** Lógica de loop infinito utilizando o operador de resto da divisão (`%`) para alternar os slides de forma automatizada via `setInterval` ou manualmente através dos botões direcionais.

### 4. Manipulação Dinâmica do DOM (Sistema de Comentários)
* **O que foi visto:** Criação de um botão inteligente de expansão (`+` / `-`).
* **Conceito-chave:** Captura de elementos com `querySelectorAll`, ocultação seletiva baseada em um limite fixo de corte (ex: 10 comentários) e o uso do método `.scrollIntoView({ behavior: 'smooth' })` para melhorar a experiência de navegação do usuário ao recolher a lista.

### 5. Integração com Banco de Dados e Formulários Django
* **O que foi visto:** Envio de dados via método `POST`, proteção contra ataques de falsificação de requisição usando `{% csrf_token %}` e renderização dinâmica de dados do banco com a diretiva `{% for comentario in comentarios %}` e o tratamento de listas vazias com `{% empty %}`.

---

## 🛠️ Como Executar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone <link-do-seu-repositorio>