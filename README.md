# 🦊 Nação Celeste - Museu do Maior de Minas

Um aplicativo mobile desenvolvido para celebrar a rica história, os ídolos e as conquistas inesquecíveis do Cruzeiro Esporte Clube.

Este projeto foi desenvolvido como requisito acadêmico para o curso de Ciência da Computação no **UniCEUB**.

---

## 📱 Sobre o Projeto

O **Nação Celeste** funciona como um museu virtual de bolso. O objetivo é proporcionar aos torcedores uma experiência nostálgica e informativa sobre os grandes momentos do clube, garantindo segurança no acesso e uma interface amigável.

### 🚀 Principais Funcionalidades

- **Autenticação Completa (Firebase):**
  - Sistema de Login e Cadastro de novos torcedores.
  - Proteção de rotas (acesso apenas para usuários logados).
  - Funcionalidade de visualizar/ocultar senha na digitação.
  - Sistema de recuperação de senha via e-mail automático.
- **Jogos Históricos:** Uma aba dedicada aos jogos mais emblemáticos da história do clube (como o 6x1, o Tetra de 2014 e as finais da Libertadores), com detalhes interativos de cada partida.
- **História Celeste:** Uma galeria de ídolos (como Dirceu Lopes) e conquistas marcantes do Maior de Minas.

---

## 🛠 Tecnologias Utilizadas

Este aplicativo foi construído utilizando as seguintes tecnologias e ferramentas:

- **[React Native](https://reactnative.dev/):** Biblioteca principal para desenvolvimento mobile.
- **[Expo (SDK 54)](https://expo.dev/):** Plataforma e framework para facilitar a criação e os testes no dispositivo físico.
- **[Firebase Authentication](https://firebase.google.com/):** BaaS (Backend as a Service) do Google utilizado para gerenciar o banco de dados de usuários de forma segura.
- **[React Navigation](https://reactnavigation.org/):** Gerenciamento de rotas e transições entre as telas do aplicativo.

---

## ⚙️ Como executar o projeto na sua máquina

### Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina o [Node.js](https://nodejs.org/en/) e o aplicativo **Expo Go** no seu smartphone (disponível para Android e iOS).

### Passo a passo

1. **Clone este repositório:**
   ```bash
   git clone git@github.com:Lukithas/Museu-Celeste-Entrega-2.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd Museu-Celeste-Entrega-2
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npx expo start -c
   ```

5. **Abra no celular:**
   - Abra o aplicativo **Expo Go** no seu smartphone.
   - Escaneie o QR Code que aparecerá no terminal ou no navegador.
   - > **Nota:** Certifique-se de que seu celular e seu computador estejam conectados à mesma rede Wi-Fi.

---

## 👨‍💻 Desenvolvedor

- **Lucas Bretas Prata de Pinho Tavares** — Estudante de Ciência da Computação (UniCEUB)

Projeto construído com muita dedicação (e muito café) para a disciplina de Desenvolvimento Mobile. 💙🤍
