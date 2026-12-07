# Portfólio de Bruno Leite

Portfólio pessoal bilíngue desenvolvido com Next.js, TypeScript e CSS. A página apresenta projetos, competências, formação e experiência profissional, sem publicar telefone ou e-mail.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Atualizar projetos

Os projetos são mantidos em `src/data/portfolio.ts`. Para adicionar um projeto, inclua um item no array `projects` com:

- `id`: identificador único;
- `title`, `category` e `description`: textos em português (`pt`) e inglês (`en`);
- `stack`: tecnologias usadas;
- `repository`: URL do repositório, se estiver público;
- `demo`: URL da demonstração, se houver;
- `visual`, `symbol` e `shortTitle`: identificadores para o cartão visual.

Os links de repositório e demonstração são opcionais. A página mostra automaticamente os cartões cadastrados nesse array.

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento;
- `npm run lint`: verifica o código com ESLint;
- `npm run build`: gera a versão de produção;
- `npm start`: inicia o servidor de produção.
