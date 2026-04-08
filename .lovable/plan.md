
## Página de Busca de Voos

Criar uma página de busca de passagens aéreas inspirada no visual da Onfly (azul e branco), com formulário de ida e volta.

### Layout
- **Header** azul com saudação ("Vitor, vamos viajar?")
- **Card de busca** branco com:
  - Abas: Aéreo (ativa), Hotel, Carro, Ônibus
  - Toggle: "Ida e volta" / "Somente ida"
  - Campos: Origem, botão de troca, Destino, Data (ida e volta)
  - Seletor de passageiros
  - Botão "Buscar" azul
- **Seção "Pesquisas Recentes"** com cards de buscas anteriores (dados mock)

### Estilo Visual
- Azul primário (#00AAFF) e branco, fiel à referência
- Ícones com Lucide React (avião, hotel, carro, calendário, etc.)
- Tipografia limpa e espaçamento generoso
- Bordas suaves e sombras leves nos cards

### Funcionalidades
- Alternância ida e volta / somente ida
- Troca de origem ↔ destino com botão
- Seleção de datas com calendário
- Dados fictícios para cidades e pesquisas recentes
- Tudo client-side, sem backend
