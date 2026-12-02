<div align="center">

# `@19lemabe94/core-ui`

**Design system minimalista, tokens semânticos e componentes React + TypeScript.**

[![Versão](https://img.shields.io/badge/release-v0.1.0-880D2B?style=flat-square&labelColor=09090B)](https://github.com/19lemabe94/core-ui/tags)
[![React](https://img.shields.io/badge/React-19-09090B?style=flat-square&logo=react&logoColor=FAFAFA)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-09090B?style=flat-square&logo=typescript&logoColor=FAFAFA)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-09090B?style=flat-square&logo=tailwindcss&logoColor=FAFAFA)](https://tailwindcss.com)
[![Licença MIT](https://img.shields.io/badge/license-MIT-880D2B?style=flat-square&labelColor=09090B)](./LICENSE)

</div>

---

### ◈ Visão Geral

Biblioteca centralizada de **design tokens**, **temas Light / Dark de alto contraste**, **tipografia tabular** e **componentes React desacoplados** para manter consistência visual entre aplicações Next.js com mínimo atrito de configuração.

### ◈ Instalação

Instale diretamente via GitHub apontando para a tag estável:

```bash
npm install github:19lemabe94/core-ui#v0.1.0
```

### ◈ Configuração (Next.js + Tailwind CSS v4)

Importe os estilos base no seu CSS global (`src/app/globals.css`) e aponte a diretiva `@source` para o diretório compilado do pacote:

```css
@import "tailwindcss";
@import "@19lemabe94/core-ui/styles.css";
@source "../../node_modules/@19lemabe94/core-ui/dist";
```

---

### ◈ Componentes Base

Todos os componentes e ícones são exportados na raiz de `@19lemabe94/core-ui` e consomem exclusivamente os tokens CSS do tema ativo.

| Componente | Descrição | Variantes & Recursos |
| :--- | :--- | :--- |
| **`Button`** | Ações primárias, secundárias e de ícone | `primary` · `secondary` · `ghost` · `danger` · tamanhos `sm`, `md`, `lg`, `icon` |
| **`Input`** | Campo de entrada controlado ou não-controlado | Suporte nativo a `error?: boolean` e `forwardRef` |
| **`Badge`** | Indicadores de estado e etiquetas | `default` · `outline` · `success` · `warning` · `danger` |
| **`Card`** | Contêiner estrutural de superfícies e métricas | `Card` · `CardHeader` · `CardTitle` · `CardDescription` · `CardContent` · `CardFooter` |
| **`Table`** | Tabelas responsivas para listagens e financeiro | `Table` · `TableHeader` · `TableBody` · `TableRow` · `TableHead` · `TableCell` |
| **`cn`** | Composição segura de classes utilitárias | Combina `clsx` + `tailwind-merge` |

#### Exemplo de Uso

```tsx
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Moon,
  Plus,
  Sun,
} from "@19lemabe94/core-ui";

export function HeaderActions() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Resumo Operacional</CardTitle>
          <Badge variant="success">Aberta</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex items-center gap-2">
        <Input placeholder="Buscar registro..." />
        <Button size="md" variant="primary">
          <Plus className="h-4 w-4" />
          Novo
        </Button>
        <Button aria-label="Alternar tema" size="icon" variant="secondary">
          <Sun className="h-4 w-4 dark:hidden" />
          <Moon className="hidden h-4 w-4 dark:block" />
        </Button>
      </CardContent>
    </Card>
  );
}
```

---

### ◈ Tokens Semânticos & Temas

Os estilos alternam automaticamente entre **Light** e **Dark** através da classe `.dark` no elemento `<html>`:

```html
<html lang="pt-BR">              <!-- Tema Claro (padrão) -->
<html lang="pt-BR" class="dark"> <!-- Tema Escuro -->
```

| Camada | Tokens CSS | Papel Visual |
| :--- | :--- | :--- |
| **Superfícies** | `--bg-canvas` · `--bg-surface` · `--bg-subtle` | Fundo geral off-white/obsidian, cartões e áreas elevadas |
| **Tipografia** | `--text-primary` · `--text-secondary` · `--text-muted` | Hierarquia de alto contraste para leitura e metadados |
| **Bordas** | `--border-subtle` · `--border-strong` | Divisores finos e estados de foco |
| **Destaque** | `--accent-primary` · `--accent-foreground` | Ações principais e contraste invertido |
| **Status** | `--status-success` · `--status-warning` · `--status-danger` | Feedback semântico (acompanhados das variantes `-bg`) |
| **Raios** | `--radius-sm` · `--radius-md` · `--radius-lg` | Arredondamento consistente entre inputs, botões e cards |

#### Classes Tipográficas Utilitárias

* **`.ui-kpi`** — Aplica `tabular-nums`, `font-weight: 600` e `letter-spacing: -0.025em` para valores monetários e totais em destaque.
* **`.ui-tabular`** — Garante alinhamento vertical de dígitos (`font-variant-numeric: tabular-nums`) em colunas de tabelas e relógios.

```tsx
<span className="ui-kpi text-2xl">R$ 43,00</span>
```

---

### ◈ Arquitetura do Pacote

```text
core-ui/
├── src/
│   ├── components/    # Componentes React estilizados com CVA + tokens CSS
│   ├── icons/         # Re-exports padronizados do Lucide React
│   ├── lib/           # Helper cn (clsx + tailwind-merge)
│   ├── styles/        # Tokens semânticos Light/Dark e escala tipográfica
│   └── index.ts       # Ponto de entrada público do pacote
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

---

### ◈ Build & Versionamento

```bash
# 1. Validar tipagem e compilar o bundle (ESM + DTS + CSS)
npm run typecheck
npm run build

# 2. Publicar nova tag semântica no GitHub
git add .
git commit -m "feat: adiciona novos componentes"
git tag v0.2.0
git push origin main --tags
```

---

<div align="center">
  <sub>Distribuído sob a <a href="./LICENSE">Licença MIT</a> · Mantido por <a href="https://github.com/19lemabe94">@19lemabe94</a></sub>
</div>