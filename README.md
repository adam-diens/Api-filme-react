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
- ✅ Seção de **Melhores Avaliados** (top rated) na Home
- ✅ Página de detalhes de cada filme (título, data de lançamento, descrição, votação)
- ✅ Navegação entre páginas com React Router
- ✅ **Menu de navegação** fixo com acesso a Home, Categorias e Favoritos
- ✅ **Sistema de Categorias**
  - Visualizar todos os gêneros de filmes disponíveis
  - Filtrar e explorar filmes por categoria
  - Interface visual com cards coloridos para cada categoria
- ✅ **Busca reativa** — resultados aparecem automaticamente enquanto o usuário digita (debounce de 400ms), com dropdown de sugestões e página completa de resultados
- ✅ **Login e cadastro** de usuário (autenticação simples via localStorage)
- ✅ **Favoritos pessoais** — qualquer usuário pode marcar filmes com o botão de coração; a lista fica salva no dispositivo (ou vinculada à conta, se estiver logado)
- ✅ **Compartilhar lista de filmes** — gera um link público (`/lista?ids=...`) que qualquer pessoa pode abrir para ver a lista, usando o compartilhamento nativo do navegador quando disponível ou copiando o link
- ✅ **Comentários por filme** — usuários logados podem comentar na página de detalhes; comentários ficam salvos localmente
- ✅ Melhorias de UX/UI com styled-components
- ✅ Tratamento robusto de erros e estados de loading
- ✅ Rotas melhoradas e organizadas

## Sobre a autenticação e o armazenamento

Login, favoritos e comentários usam `localStorage` no navegador — não há backend/servidor. Isso é suficiente para os objetivos deste projeto acadêmico, mas **não deve ser usado como padrão de segurança real** (senhas ficam em texto puro, dados não são compartilhados entre dispositivos).

## Rotas

- `/` - Home com filmes populares e melhores avaliados
- `/filme/:id` - Detalhes do filme (com favoritar e comentários)
- `/categorias` - Lista de categorias/gêneros
- `/categoria/:id` - Filmes filtrados por categoria
- `/busca?q=` - Resultados de busca
- `/favoritos` - Lista de favoritos do usuário, com opção de compartilhar
- `/lista?ids=` - Visualização pública de uma lista compartilhada
- `/login` - Login
- `/registrar` - Cadastro de novo usuário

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
