# @19lemabe94/core-ui

Biblioteca centralizada de design tokens, temas (Light e Dark de alto contraste), tipografia, ícones e componentes React + TypeScript para aplicações Next.js e Tailwind CSS v4.

## Instalação

Instale diretamente via GitHub apontando para a tag da versão desejada:

```bash
npm install github:19lemabe94/core-ui#v0.1.0
```

## Configuração no Projeto Consumidor (Next.js + Tailwind CSS v4)

Importe a folha de estilos base do pacote no seu arquivo CSS principal (ex.: `src/app/globals.css`) e registre a diretiva `@source` para que o compilador do Tailwind gere as classes utilitárias utilizadas pelos componentes:

```css
@import "tailwindcss";
@import "@19lemabe94/core-ui/styles.css";
@source "../../node_modules/@19lemabe94/core-ui/dist";
```

## Uso Básico

### Componentes e Ícones

Todos os componentes e ícones padronizados são exportados na raiz do pacote:

```tsx
import { Button, Sun, Moon } from "@19lemabe94/core-ui";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-2">
      <Button size="md" variant="primary">
        Salvar registro
      </Button>
      <Button aria-label="Alternar tema" size="sm" variant="secondary">
        <Sun className="h-4 w-4 dark:hidden" />
        <Moon className="hidden h-4 w-4 dark:block" />
      </Button>
    </div>
  );
}
```

### Temas Light e Dark

Os tokens semânticos (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--border-subtle`, `--accent-primary`) respondem automaticamente à classe `.dark` aplicada no elemento raiz (`<html>`):

```html
<!-- Tema Claro (padrão) -->
<html lang="pt-BR">

<!-- Tema Escuro -->
<html lang="pt-BR" class="dark">
```

### Tipografia para Dados e KPIs

Para alinhamento vertical de valores monetários, contadores e tabelas financeiras, utilize a classe utilitária `.ui-kpi` (aplica `tabular-nums`):

```tsx
<span className="ui-kpi text-2xl">R$ 14.850,00</span>
```

## Estrutura do Repositório

```text
core-ui/
├── src/
│   ├── components/   # Componentes React estilizados com CVA + tokens CSS
│   ├── icons/        # Ícones padronizados (Lucide) e utilitários vetoriais
│   ├── lib/          # Helpers (cn para merge de classes Tailwind)
│   ├── styles/       # Tokens de cor, temas Light/Dark e escala tipográfica
│   └── index.ts      # Ponto de entrada público do pacote
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

## Publicando Novas Versões

Após validar as alterações localmente com `npm run build`, publique uma nova tag semântica no GitHub:

```bash
git add .
git commit -m "feat: adiciona novos componentes base"
git tag v0.2.0
git push origin main --tags
```

## Licença

Distribuído sob a licença MIT. Consulte o arquivo `LICENSE` para mais detalhes.
