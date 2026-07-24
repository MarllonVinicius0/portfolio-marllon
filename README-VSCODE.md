# Portfólio Marllon — edição no VS Code

## Requisitos

- Node.js 22.13 ou superior
- VS Code

## Como abrir e executar

1. Clone o repositório.
2. Abra a pasta `portfolio-marllon` no VS Code.
3. Abra o terminal integrado do VS Code.
4. Instale as dependências:

   ```bash
   npm install
   ```

5. Inicie o site:

   ```bash
   npm run dev
   ```

6. Abra no navegador o endereço exibido pelo terminal, normalmente `http://localhost:5173`.

## Onde editar

- `app/data/portfolio.ts`: textos, projetos, experiências, tecnologias e links.
- `app/page.tsx`: estrutura e seções da página.
- `app/globals.css`: cores, tamanhos, espaçamentos e responsividade.
- `public/marllon-profile.png`: foto do portfólio.
- `public/cv-marllon-vinicius.pdf`: currículo disponibilizado no site.

O arquivo `app/data/portfolio.ts` concentra a maior parte do conteúdo. Para atualizações simples, normalmente não é necessário alterar o layout.

## Publicação

O projeto está preparado para deploy na Vercel usando o preset padrão do
Next.js.

## Gerar a versão de produção

```bash
npm run build
```

As pastas de dependências e arquivos temporários não estão incluídas no ZIP. Elas serão recriadas quando você executar `npm install` e os comandos do projeto.
