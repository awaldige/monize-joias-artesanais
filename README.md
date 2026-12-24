# Monize Joias Artesanais

Projeto demonstrativo de uma loja virtual de joias artesanais, desenvolvido pela **AW TECHNOLOGY** para apresentar uma experiência digital elegante, moderna e responsiva para divulgação de produtos.

A aplicação permite explorar coleções, visualizar detalhes das peças e simular um fluxo de atendimento e pagamento, além de disponibilizar um painel administrativo para gerenciamento dos produtos.

## ✨ Funcionalidades

### Loja virtual
- Página inicial com identidade visual elegante.
- Apresentação de produtos em destaque.
- Catálogo de produtos com organização por categorias.
- Filtros para facilitar a navegação.
- Visualização dos detalhes dos produtos.
- Layout responsivo para computadores, tablets e celulares.

### Painel administrativo
- Perfil demonstrativo de acesso somente leitura, sem permissões para cadastrar, editar, excluir ou enviar imagens.
- Acesso protegido por autenticação.
- Cadastro de produtos.
- Edição e exclusão de produtos.
- Gerenciamento de preços, descrições e imagens.
- Ativação e desativação de produtos.
- Seleção de produtos em destaque.
- Upload de imagens utilizando Cloudinary.

### Atendimento e pagamento demonstrativos
- Simulação de seleção de produtos.
- Interface demonstrativa de atendimento.
- Simulação visual de opções de pagamento por PIX e cartão.
- Confirmação ilustrativa de uma operação.

**Importante:** o fluxo de atendimento e pagamento é exclusivamente demonstrativo. Não realiza transações financeiras, não processa pagamentos e não possui integração real com WhatsApp, Mercado Pago ou PagBank.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| Next.js 16 | Framework da aplicação |
| React 19 | Construção da interface |
| TypeScript | Tipagem e organização do código |
| Tailwind CSS 4 | Estilização |
| Prisma ORM | Acesso e gerenciamento do banco de dados |
| PostgreSQL | Banco de dados |
| Neon | Hospedagem do PostgreSQL |
| Cloudinary | Armazenamento e gerenciamento de imagens |
| JOSE | Autenticação e assinatura de tokens |
| bcryptjs | Hash de senhas |

## 📁 Estrutura do projeto

```text
monize-joias-artesanais/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── public/
├── scripts/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── api/
│   │   ├── colecao/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
├── prisma.config.ts
├── package.json
└── README.md
```

## 🚀 Como executar localmente

### Pré-requisitos

- Node.js
- npm
- PostgreSQL ou uma instância PostgreSQL no Neon
- Conta Cloudinary para utilizar o recurso de upload de imagens

### 1. Clonar o repositório

```bash
git clone https://github.com/awaldige/monize-joias-artesanais.git
```

Acessar a pasta:

```bash
cd monize-joias-artesanais
```

### 2. Instalar as dependências

```bash
npm install
```

Durante a instalação, o Prisma Client é gerado automaticamente pelo script `postinstall`.

### 3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="SUA_URL_DE_CONEXAO_POSTGRESQL"
AUTH_SECRET="SUA_CHAVE_SECRETA_DE_AUTENTICACAO"

CLOUDINARY_CLOUD_NAME="SEU_CLOUD_NAME"
CLOUDINARY_API_KEY="SUA_API_KEY"
CLOUDINARY_API_SECRET="SUA_API_SECRET"
```

Substitua os valores pelos dados reais dos respectivos serviços.

**Atenção:** nunca publique arquivos `.env` ou compartilhe credenciais no repositório.

### 4. Preparar o banco de dados

Aplicar as migrations:

```bash
npx prisma migrate deploy
```

Gerar o Prisma Client, se necessário:

```bash
npx prisma generate
```

### 5. Executar o projeto

```bash
npm run dev
```

Acesse:

- Loja: http://localhost:3000
- Coleção: http://localhost:3000/colecao
- Administração: http://localhost:3000/admin
- Login administrativo: http://localhost:3000/admin/login

Para acessar o painel administrativo, é necessário possuir uma conta previamente cadastrada.

#### Acesso demonstrativo somente leitura

- E-mail: `visitante@monizejoias.com`
- Senha: `MonizeLeitura#2026`

Esse perfil permite visualizar indicadores e produtos, mas não pode realizar alterações. Para criar ou atualizar a conta demonstrativa no banco configurado, execute `npm run db:seed:demo` após aplicar as migrations.

### 6. Build de produção

Para verificar a compilação de produção:

```bash
npm run build
```

Para iniciar a aplicação compilada:

```bash
npm run start
```

## ☁️ Deploy

O projeto está preparado para publicação na plataforma Vercel.

Para o funcionamento em produção, configure as variáveis de ambiente necessárias no painel da Vercel:

- `DATABASE_URL`
- `AUTH_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

O banco de dados PostgreSQL deve estar acessível pela aplicação publicada, e as migrations precisam estar aplicadas.

## 🎨 Identidade visual

A interface utiliza uma composição visual inspirada na elegância das joias artesanais, com:

- Tons suaves de bege e creme.
- Detalhes em dourado.
- Elementos em marrom.
- Tipografia refinada.
- Apresentação visual focada nos produtos.

## 🏢 Desenvolvimento

**AW TECHNOLOGY**

Desenvolvimento de sites, sistemas web e soluções digitais personalizadas.

GitHub: https://github.com/awaldige

Instagram: https://www.instagram.com/awtechnologybr/

---

*Este projeto foi desenvolvido para fins demonstrativos e de apresentação de portfólio. Os produtos, conteúdos e operações ilustrativas não representam necessariamente uma loja comercial em funcionamento.*
