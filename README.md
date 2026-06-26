# API Filmes React

Aplicação React para listar e exibir detalhes de filmes populares usando a [TMDB API](https://www.themoviedb.org/).

## Configuração

1. Crie uma conta em [themoviedb.org](https://www.themoviedb.org/) e gere uma API Key.
2. Crie um arquivo `.env` na raiz do projeto:

```
REACT_APP_KEY=sua_chave_aqui
```

3. Instale as dependências e rode o projeto:

```bash
npm install
npm start
```

## Funcionalidades

- ✅ Listagem de filmes populares
- ✅ Página de detalhes de cada filme (título, data de lançamento, descrição, votação)
- ✅ Navegação entre páginas com React Router
- ✅ **Sistema de Categorias** - Nova funcionalidade!
  - Visualizar todos os gêneros de filmes disponíveis
  - Filtrar e explorar filmes por categoria
  - Interface visual com cards coloridos para cada categoria
- ✅ Melhorias de UX/UI com styled-components
- ✅ Tratamento robusto de erros e estados de loading
- ✅ Rotas melhoradas e organizadas

## Melhorias Recentes

- Removidos emojis para uma apresentação mais profissional
- Textos humanizados com mensagens mais amigáveis ao usuário
- Categorias melhoradas: "Thriller" renomeado para "Suspense"
- Melhor tratamento de estados de carregamento e erro

- `/` - Home com filmes em destaque
- `/filme/:id` - Detalhes do filme
- `/categorias` - Lista de categorias/gêneros
- `/categoria/:id` - Filmes filtrados por categoria

## Bugs Corrigidos

- **Endpoint errado na página de detalhes**: usava `/movie/popular` em vez de `/movie/{id}`, então o filme nunca era encontrado corretamente.
- **`alt` como string literal**: `alt="{movie.title}"` foi corrigido para `alt={movie.title}`.
- **`font-size: 12 px`**: espaço inválido no CSS corrigido para `font-size: 12px` (em dois arquivos).
- **Estado inicial errado**: `movie` iniciava como `[]` (array) em vez de `null`, causando erros ao acessar propriedades.
- **Sem tratamento de loading/erro**: adicionados estados de carregamento e erro nas páginas.
- **Rota genérica `/:id`**: mudada para `/filme/:id` para evitar conflitos de roteamento.
- **Filmes sem poster**: adicionado filtro para exibir apenas filmes com poster disponível.
- **Validação de dados**: adicionada verificação de disponibilidade de dados antes de exibir (overview, poster_path).

## Tecnologias

- React 18.2.0
- React Router DOM 6.3.0
- Styled Components 5.3.5
- TMDB API
