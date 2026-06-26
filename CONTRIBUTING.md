# Guia de Contribuição e Desenvolvimento

## Setup Inicial

Para clonar e configurar o projeto localmente:

```bash
# Clonar o repositório
git clone https://github.com/adam-diens/Api-filme-react.git

# Entrar no diretório
cd Api-filme-react

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm start
```

## Estrutura do Projeto

```
src/
├── pages/
│   ├── home/           # Página inicial com filmes em destaque
│   ├── movie/          # Página de detalhes do filme
│   ├── categories/     # Página de listagem de categorias
│   └── categoryMovies/ # Página de filmes por categoria
├── utils/
│   └── categoryMap.js  # Mapeamento de categorias (Thriller → Suspense)
├── App.js              # Configuração de rotas
├── global.css          # Estilos globais
└── index.js            # Ponto de entrada
```

## Como Contribuir

1. Crie uma branch para sua feature:
   ```bash
   git checkout -b feature/sua-feature
   ```

2. Faça suas alterações

3. Commit com mensagens descritivas:
   ```bash
   git commit -m "Adiciona [descrição da feature]"
   ```

4. Push para o repositório:
   ```bash
   git push origin feature/sua-feature
   ```

5. Abra um Pull Request no GitHub

## Commits Realizados

- **Commit 1**: "Projeto API Filmes React - Versão Inicial com Sistema de Categorias"
  - Inicialização do repositório
  - Implementação de sistema de categorias completo
  - Humanização de textos
  - Remoção de emojis
  - Mapeamento de categorias (Thriller → Suspense)
  - Melhorias de UX/UI

## Próximas Melhorias Sugeridas

- [ ] Implementar busca de filmes
- [ ] Adicionar favoritos com localStorage
- [ ] Implementar paginação
- [ ] Testes unitários
- [ ] Melhorias de performance (lazy loading)
- [ ] Deploy automático
