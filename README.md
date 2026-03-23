# Sistema de Login

Aplicação web que simula um sistema de autenticação de usuários, permitindo cadastro, login e controle de acesso a uma área protegida.

---

## Funcionalidades

* Cadastro de usuário
* Login com validação de credenciais
* Proteção de página (acesso restrito ao dashboard)
* Exibição do nome do usuário logado
* Logout
* Mensagens de erro e sucesso exibidas na interface (sem uso de alert)

---

## Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* LocalStorage (armazenamento de dados no navegador)

---

## Como usar

### Cadastro

1. Acesse a página de cadastro
2. Preencha nome, email e senha
3. Clique em **Cadastrar**

---

### Login

1. Insira email e senha cadastrados
2. Clique em **Entrar**

---

### Dashboard

* Após login, o usuário é redirecionado para a área protegida
* O nome do usuário é exibido na tela
* Utilize o botão **Sair** para encerrar a sessão

---

## Preview

[(Preview)](https://andersonfmartins.github.io/login-system-js/)

---

## Objetivo do projeto

Este projeto foi desenvolvido para praticar:

* Manipulação do DOM
* Estruturação de aplicações em múltiplos arquivos
* Controle de estado do usuário
* Simulação de autenticação
* Organização de código (separação entre lógica e interface)

---

## Aviso importante

Este projeto utiliza autenticação simulada no frontend com LocalStorage.

Não é seguro para uso em produção.

---

## Aprendizados

* Separação de responsabilidades (`auth.js` e `main.js`)
* Gerenciamento de autenticação no frontend
* Persistência de dados no navegador
* Criação de interfaces com feedback ao usuário

---

## Autor

Desenvolvido por Anderson Martins.
