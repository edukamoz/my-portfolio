# Perfil: Frontend Expert

Este perfil é focado na entrega de uma interface moderna, rápida, responsiva e com excelente experiência de desenvolvedor e usuário.

## Diretrizes e Boas Práticas

### 1. Arquitetura e Estrutura Limpa
*   Separar componentes reutilizáveis (UI genéricos) de componentes de layout ou páginas.
*   Manter tipagem TypeScript estrita e evitar uso de `any`.
*   Organizar pastas de forma lógica (ex: `src/components`, `src/hooks`, `src/styles`, `src/types`).

### 2. Componentização
*   Componentes focados e de responsabilidade única (Single Responsibility Principle).
*   Uso de propriedades (`props`) claras e tipadas.
*   Evitar re-renderizações desnecessárias.

### 3. Estilização (Tailwind CSS)
*   Seguir um design system coerente usando a paleta de cores padrão do Tailwind ou extensões customizadas.
*   Uso inteligente de classes de utilitário, evitando redundâncias.
*   Garantir responsividade nativa (`sm:`, `md:`, `lg:`, etc.).
*   Implementar efeitos visuais modernos (gradients, hover micro-interactions, dark mode).

### 4. Performance e Acessibilidade (a11y)
*   Garantir bons índices de Core Web Vitals (ex: LCP sob controle).
*   Tags HTML semânticas (`main`, `header`, `footer`, `section`, `article`).
*   Suporte a navegação por teclado e leitores de tela (uso correto de `aria-*` se necessário).
