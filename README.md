# Fitinity Community API

API REST desenvolvida em **Node.js e Express** para dar suporte ao Fitinity Community, uma plataforma de comunidade fitness na qual usuários podem compartilhar publicações, interagir por meio de curtidas e comentários e personalizar seus perfis.

O projeto foi desenvolvido com foco em organização do back-end, persistência relacional, autenticação, autorização e gerenciamento de arquivos.

---

## 📌 Sobre o projeto

O Fitinity Community tem como objetivo oferecer uma API para gerenciar as principais funcionalidades de uma comunidade fitness.

A aplicação permite que usuários criem suas contas, realizem login, personalizem seus perfis e compartilhem publicações com outros membros da comunidade.

Além disso, a API disponibiliza recursos de interação, como curtidas e comentários, garantindo que cada usuário tenha controle sobre o próprio conteúdo.

O desenvolvimento prioriza boas práticas de programação, segurança das informações e organização da aplicação em camadas.

## ✨ Funcionalidades

### Autenticação e usuários
- Cadastro de usuários com nome, e-mail e senha.
- Validação de e-mails duplicados.
- Criptografia de senhas utilizando bcrypt.
- Autenticação por tokens JWT.
- Consulta e atualização do perfil autenticado.
- Upload, substituição e exclusão de fotos de perfil.

### Publicações
- Criação de publicações com texto e imagem opcional.
- Listagem das publicações da comunidade.
- Consulta de publicações individuais.
- Edição e exclusão das próprias publicações.
- Associação de cada publicação ao usuário responsável.

### Interações
- Curtir publicações.
- Remover curtidas.
- Impedir curtidas duplicadas.
- Adicionar e listar comentários.
- Editar e excluir os próprios comentários.

### Segurança e validação
- Proteção de rotas privadas por JWT.
- Controle de propriedade dos recursos.
- Validação de IDs e dados recebidos.
- Validação de tipo e tamanho de imagens.
- Tratamento padronizado de erros.
- Utilização de variáveis de ambiente para informações sensíveis.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução JavaScript no back-end |
| Express.js | Construção e gerenciamento das rotas REST |
| MySQL | Banco de dados relacional |
| mysql2 | Conexão e consultas ao MySQL |
| JWT | Autenticação baseada em tokens |
| bcrypt | Hash seguro de senhas |
| Multer | Recebimento e gerenciamento de uploads |
| dotenv | Gerenciamento de variáveis de ambiente |
| CORS | Configuração de acesso entre origens |
| Git e GitHub | Versionamento e hospedagem do código |
| Postman | Testes e validação dos endpoints |

---

## 📁 Estrutura do projeto

```text
fitinity-community/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── post.controller.js
│   │   ├── like.controller.js
│   │   └── comment.controller.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── upload.middleware.js
│   │   ├── error.middleware.js
│   │   └── validate-id.middleware.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── post.routes.js
│   │   └── comment.routes.js
│   │
│   ├── services/
│   │   ├── jwt.service.js
│   │   └── file.service.js
│   │
│   ├── app.js
│   └── server.js
│
├── uploads/
│   └── .gitkeep
│
├── evidencias/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Organização da arquitetura

A aplicação utiliza uma estrutura organizada por responsabilidades:

- **Routes:** definem os endpoints e direcionam as requisições.
- **Controllers:** recebem as requisições, executam as operações e retornam as respostas HTTP.
- **Middlewares:** realizam verificações de autenticação, validação e processamento de arquivos.
- **Services:** concentram funcionalidades reutilizáveis, como geração de tokens e gerenciamento de arquivos.
- **Config:** mantém as configurações de conexão com o banco de dados.

Essa separação facilita a manutenção, a leitura e a evolução do código.

---

## ⚙️ Pré-requisitos

Antes de executar o projeto, certifique-se de possuir:

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).
- [MySQL](https://www.mysql.com/) instalado e em execução.
- [Git](https://git-scm.com/) para clonar o repositório.
- [Postman](https://www.postman.com/) para testar os endpoints.

---

## 🚀 Instalação e execução

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta:

```bash
cd fitinity-community
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o banco de dados

Crie o banco de dados no MySQL:

```sql
CREATE DATABASE fitinity_community;
```

Depois, execute a estrutura SQL de criação das tabelas `users`, `posts`, `likes` e `comments`, conforme o modelo de dados apresentado nesta documentação.

As tabelas utilizam chaves estrangeiras para manter a integridade dos relacionamentos entre usuários, publicações e interações.

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=fitinity_community

JWT_SECRET=sua_chave_secreta
JWT_EXPIRES_IN=1d
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| PORT | Porta utilizada pelo servidor |
| DB_HOST | Endereço do servidor MySQL |
| DB_PORT | Porta do MySQL |
| DB_USER | Usuário do banco de dados |
| DB_PASSWORD | Senha do banco de dados |
| DB_NAME | Nome do banco utilizado |
| JWT_SECRET | Chave secreta para assinatura dos tokens |
| JWT_EXPIRES_IN | Tempo de validade dos tokens |

> Importante: não compartilhe ou versione o arquivo `.env`. Utilize uma chave JWT segura e mantenha as credenciais fora do repositório.

### 5. Iniciar a aplicação

Para executar em ambiente de desenvolvimento:

```bash
npm run dev
```

Para executar em ambiente de produção:

```bash
npm start
```

Após iniciar, a API estará disponível em:

```text
http://localhost:3000
```

---

## 🔐 Autenticação

A autenticação é realizada utilizando JSON Web Token (JWT).

Após realizar o login com credenciais válidas, a API retorna um token que deve ser enviado nas requisições às rotas protegidas.

O token deve ser informado no cabeçalho HTTP:

```http
Authorization: Bearer SEU_TOKEN
```

O middleware de autenticação verifica a validade do token e disponibiliza as informações do usuário autenticado para os controllers.

As senhas são armazenadas utilizando bcrypt, evitando o armazenamento de credenciais em texto puro.

---

## 📡 Documentação dos endpoints

**URL base:**

```text
http://localhost:3000
```

### 1. Autenticação

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/auth/register` | Cadastrar usuário |
| POST | `/api/auth/login` | Realizar login |

**Cadastro — POST `/api/auth/register`**

Body JSON:

```json
{
  "name": "Vitor Prates",
  "email": "vitor@teste.com",
  "password": "12345678"
}
```

**Login — POST `/api/auth/login`**

Body JSON:

```json
{
  "email": "vitor@teste.com",
  "password": "12345678"
}
```

O login retorna um token JWT para autenticação nas rotas privadas.

### 2. Usuários e perfil

Todas as rotas abaixo exigem autenticação.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/users/me` | Consultar perfil autenticado |
| PATCH | `/api/users/me` | Atualizar dados do perfil |
| POST | `/api/users/me/avatar` | Enviar ou substituir avatar |
| DELETE | `/api/users/me/avatar` | Excluir avatar |

**Atualizar perfil — PATCH `/api/users/me`**

Body JSON:

```json
{
  "name": "Vitor Abe Prates",
  "email": "vitor.abe@teste.com"
}
```

**Enviar avatar — POST `/api/users/me/avatar`**

Utilize `multipart/form-data`:

| Campo | Tipo | Descrição |
|---|---|---|
| image | File | Imagem de perfil |

### 3. Publicações

Todas as rotas exigem autenticação.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/posts` | Criar publicação |
| GET | `/api/posts` | Listar publicações |
| GET | `/api/posts/:id` | Consultar publicação |
| PATCH | `/api/posts/:id` | Editar publicação própria |
| DELETE | `/api/posts/:id` | Excluir publicação própria |

**Criar publicação — POST `/api/posts`**

Para criar uma publicação somente com texto, utilize Body JSON:

```json
{
  "content": "Minha primeira publicação no Fitinity Community!"
}
```

Para criar uma publicação com imagem, utilize `multipart/form-data`:

| Campo | Tipo | Descrição |
|---|---|---|
| content | Text | Texto da publicação |
| image | File | Imagem opcional |

**Editar publicação — PATCH `/api/posts/:id`**

Body JSON:

```json
{
  "content": "Conteúdo atualizado da publicação."
}
```

Também é possível enviar uma nova imagem utilizando `multipart/form-data`.

Para remover a imagem existente sem enviar outra, utilize:

```json
{
  "removeImage": true
}
```

### 4. Curtidas

Todas as rotas exigem autenticação.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/posts/:id/likes` | Curtir publicação |
| DELETE | `/api/posts/:id/likes` | Remover curtida |

As curtidas são associadas ao usuário autenticado. O sistema impede que um mesmo usuário curta a mesma publicação mais de uma vez.

### 5. Comentários

Todas as rotas exigem autenticação.

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/posts/:id/comments` | Criar comentário |
| GET | `/api/posts/:id/comments` | Listar comentários |
| PATCH | `/api/comments/:id` | Editar comentário próprio |
| DELETE | `/api/comments/:id` | Excluir comentário próprio |

**Criar comentário — POST `/api/posts/:id/comments`**

Body JSON:

```json
{
  "content": "Muito interessante essa publicação!"
}
```

A edição e a exclusão são permitidas somente ao usuário responsável pelo comentário.

---

## 🖼️ Upload de imagens

O gerenciamento de arquivos é realizado com a biblioteca Multer.

A API permite o envio de imagens para publicações e fotos de perfil.

**Regras de validação:**

| Regra | Configuração |
|---|---|
| Formatos aceitos | JPG, JPEG, PNG e WebP |
| Tamanho máximo | 5 MB |
| Envio | multipart/form-data |
| Armazenamento | Diretório `uploads/` |

Os arquivos recebem nomes únicos para evitar conflitos entre uploads.

O acesso aos arquivos é disponibilizado pela rota estática:

```text
http://localhost:3000/uploads/NOME_DO_ARQUIVO
```

Quando uma imagem é substituída ou excluída, o arquivo anterior também é removido do armazenamento local.

---

## 🗄️ Modelo de dados

O banco de dados utiliza quatro entidades principais:

### USERS

Armazena as informações dos usuários.

| Campo | Descrição |
|---|---|
| id | Identificador do usuário |
| name | Nome |
| email | E-mail único |
| password_hash | Hash da senha |
| avatar_url | Caminho da foto de perfil |
| created_at | Data de criação |

### POSTS

Armazena as publicações da comunidade.

| Campo | Descrição |
|---|---|
| id | Identificador da publicação |
| user_id | Usuário responsável |
| content | Conteúdo textual |
| image_url | Caminho da imagem opcional |
| created_at | Data de criação |
| updated_at | Data da última atualização |

### LIKES

Armazena as curtidas realizadas pelos usuários.

| Campo | Descrição |
|---|---|
| id | Identificador da curtida |
| user_id | Usuário responsável |
| post_id | Publicação curtida |
| created_at | Data da curtida |

A combinação `user_id` + `post_id` possui uma restrição UNIQUE para impedir curtidas duplicadas.

### COMMENTS

Armazena os comentários das publicações.

| Campo | Descrição |
|---|---|
| id | Identificador do comentário |
| user_id | Usuário responsável |
| post_id | Publicação relacionada |
| content | Conteúdo do comentário |
| created_at | Data de criação |
| updated_at | Data da última atualização |

### Relacionamentos

- Um usuário pode possuir várias publicações.
- Um usuário pode realizar várias curtidas.
- Um usuário pode criar vários comentários.
- Uma publicação pode receber várias curtidas.
- Uma publicação pode possuir vários comentários.

As relações são mantidas por meio de chaves estrangeiras, garantindo a integridade dos dados.

---

## 🧪 Testes com Postman

Os testes foram realizados utilizando o Postman para validar o funcionamento dos endpoints, a autenticação e as regras de negócio.

### Cenários testados

| Cenário | Resultado esperado |
|---|---|
| Cadastro de usuário | 201 Created |
| Cadastro com e-mail duplicado | 409 Conflict |
| Login com credenciais válidas | 200 OK |
| Login com credenciais inválidas | 401 Unauthorized |
| Acesso a rota privada com token | 200 OK |
| Acesso a rota privada sem token | 401 Unauthorized |
| Upload de imagem válida | Sucesso |
| Upload de formato inválido | 400 Bad Request |
| Upload acima de 5 MB | 400 Bad Request |
| Criação de publicação | 201 Created |
| Edição de publicação própria | 200 OK |
| Alteração de publicação de outro usuário | 403 Forbidden |
| Curtida duplicada | 409 Conflict |
| ID inválido | 400 Bad Request |

Os códigos representam os resultados esperados dos cenários, conforme as regras implementadas nos controllers e middlewares.

### Evidências

As evidências dos testes podem ser encontradas no diretório:

```text
evidencias/
```

Os registros incluem respostas do Postman para os principais fluxos da aplicação, demonstrando o funcionamento dos recursos e das validações.

---

## 🔒 Segurança

Algumas medidas adotadas no projeto:

- Senhas armazenadas com hash utilizando bcrypt.
- Autenticação por JWT nas rotas privadas.
- Verificação de propriedade antes de editar ou excluir publicações e comentários.
- Consultas SQL parametrizadas para reduzir riscos de SQL Injection.
- Validação de dados e identificadores.
- Limitação do tamanho e dos formatos de arquivos enviados.
- Separação de credenciais e segredos em variáveis de ambiente.
- Exclusão do `.env` e de arquivos temporários do versionamento.

---

## 📋 Requisitos atendidos

- [x] Cadastro e autenticação de usuários.
- [x] Hash de senhas com bcrypt.
- [x] Autenticação JWT.
- [x] Consulta e atualização de perfil.
- [x] Upload e gerenciamento de avatares.
- [x] Criação, listagem, edição e exclusão de publicações.
- [x] Upload de imagens nas publicações.
- [x] Curtidas e prevenção de duplicidade.
- [x] Criação e listagem de comentários.
- [x] Edição e exclusão de comentários próprios.
- [x] Controle de propriedade dos recursos.
- [x] Validação de dados e tratamento de erros.
- [x] Persistência em banco de dados relacional.
- [x] Testes dos endpoints utilizando Postman.

---

## 👨‍💻 Desenvolvimento acadêmico

Projeto desenvolvido como atividade final da disciplina de Desenvolvimento de Sistemas, com o objetivo de aplicar na prática conceitos de desenvolvimento back-end, APIs REST, autenticação, autorização, persistência de dados e gerenciamento de arquivos.

O projeto também proporcionou a aplicação de conceitos de organização de código, validação de requisições, segurança e integração entre diferentes tecnologias.

---

## 📚 Referências

- [Node.js — Documentação oficial](https://nodejs.org/docs/latest/api/)
- [Express.js — Documentação oficial](https://expressjs.com/)
- [MySQL — Documentação oficial](https://dev.mysql.com/doc/)
- [JSON Web Tokens](https://jwt.io/)
- [Multer — Documentação](https://expressjs.com/en/resources/middleware/multer/)
- [bcrypt — npm](https://www.npmjs.com/package/bcrypt)

---

**Fitinity Community API**  
Desenvolvido com Node.js, Express e MySQL.
