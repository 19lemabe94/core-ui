import * as React from "react";
import ReactDOM from "react-dom/client";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CORE_THEMES,
  type CoreTheme,
  Input,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ThemeSwitcher,
} from "./index";
import * as CoreIcons from "./icons";

const THEME_LABELS: Record<CoreTheme, string> = {
  default: "Padrão",
  komanda: "Komanda",
  alacarte: "À La Carte",
  cobalt: "Cobalt",
};

const ICON_DESCRIPTIONS: Record<string, string> = {
  Plus: "Criar novo registro, comanda ou lançamento.",
  Search: "Campo de busca ou filtro rápido.",
  Filter: "Filtragem avançada em tabelas e listas.",
  SlidersHorizontal: "Ajustes de parâmetros e preferências.",
  Edit3: "Ação de edição de registro existente.",
  Trash2: "Exclusão ou cancelamento definitivo.",
  Check: "Confirmação simples ou item selecionado.",
  CheckCircle2: "Operação concluída ou status validado.",
  AlertCircle: "Aviso de validação, erro ou pendência.",
  X: "Fechar modal, painel ou limpar filtro.",
  RefreshCw: "Sincronizar dados ou recarregar estado.",
  Loader2: "Indicador de carregamento (use com animate-spin).",
  Download: "Exportar relatórios, CSV ou comprovantes.",
  QrCode: "Pagamento PIX ou leitura de comanda.",
  CreditCard: "Cobrança, assinatura ou meio de pagamento.",
  Wallet: "Saldo, caixa ou movimentação financeira.",
  ArrowUpRight: "Indicador positivo ou entrada financeira.",
  ArrowDownRight: "Indicador negativo ou saída financeira.",
  Home: "Navegação para tela inicial.",
  LayoutDashboard: "Visão geral e indicadores principais.",
  Building2: "Empresa, unidade ou estabelecimento.",
  MapPin: "Endereço, rua ou localização.",
  Users: "Clientes, equipe ou assinantes.",
  User: "Perfil individual ou operador.",
  Calendar: "Datas, vencimentos e agendamentos.",
  Clock: "Horários, turnos e tempo decorrido.",
  FileText: "Documentos, notas fiscais e contratos.",
  Shield: "Permissões, papéis e segurança.",
  Settings: "Configurações gerais do sistema.",
  Eye: "Visualizar detalhes ou exibir senha.",
  EyeOff: "Ocultar informação sensível.",
  Menu: "Abertura de menu lateral em telas menores.",
  MoreHorizontal: "Menu de ações contextuais em cards e linhas.",
  ChevronDown: "Expansão de dropdown ou acordeão.",
  ChevronLeft: "Voltar etapa ou paginação anterior.",
  ChevronRight: "Avançar etapa ou próxima página.",
  Sun: "Alternar para modo claro.",
  Moon: "Alternar para modo escuro.",
  LogOut: "Encerrar sessão do usuário.",
};

interface DocRowProps {
  title: string;
  description: string;
  usage: string;
  children: React.ReactNode;
}

function DocRow({ title, description, usage, children }: DocRowProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 border-b border-[var(--border-subtle)] py-8 lg:grid-cols-12">
      <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-6">
        {children}
      </div>

      <div className="space-y-2.5 lg:col-span-6">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
        <pre className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 font-mono text-xs text-[var(--text-primary)]">
          <code>{usage}</code>
        </pre>
      </div>
    </div>
  );
}

export function TryPage() {
  const [theme, setTheme] = React.useState<CoreTheme>("komanda");
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "default") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
    root.classList.toggle("dark", isDark);
  }, [theme, isDark]);

  const iconEntries = Object.entries(CoreIcons) as [
    string,
    React.ComponentType<{ className?: string }>,
  ][];

  const { Plus, Search, Sun, Moon } = CoreIcons;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* NOVO HEADER COM COMPONENTE DE SWITCH */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h1 className="font-mono text-xl font-bold tracking-tight">
                @19lemabe94/core-ui
              </h1>
              <Badge variant="outline">v0.3.0</Badge>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Documentação viva e testador visual dos tokens, temas, componentes e
              ícones do projeto.
            </p>
          </div>

          <ThemeSwitcher defaultTheme="komanda" />
        </header>

        <hr className="my-8 border-[var(--border-subtle)]" />

        {/* Seção 1: Temas & Tokens */}
        <section>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            01. Temas & Tokens Semânticos
          </h2>

          <DocRow
            title="Esquemas de Cores (data-theme + .dark)"
            description="Todos os componentes consomem variáveis CSS semânticas. Alterar o atributo data-theme no <html> ou a classe .dark adapta toda a aplicação sem alterar código de componente."
            usage={`// No layout.tsx do projeto consumidor:\n<html lang="pt-BR" data-theme="${theme}"${isDark ? ' className="dark"' : ""}>`}
          >
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {[
                { name: "canvas", varName: "--bg-canvas" },
                { name: "surface", varName: "--bg-surface" },
                { name: "subtle", varName: "--bg-subtle" },
                { name: "accent", varName: "--accent-primary" },
                { name: "success", varName: "--status-success" },
                { name: "danger", varName: "--status-danger" },
              ].map((token) => (
                <div key={token.varName} className="space-y-1">
                  <div
                    className="h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border-subtle)]"
                    style={{ backgroundColor: `var(${token.varName})` }}
                  />
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {token.name}
                  </p>
                </div>
              ))}
            </div>
          </DocRow>

          <DocRow
            title="Tipografia & Números Tabulares (.ui-kpi / .ui-tabular)"
            description="Classes utilitárias para valores financeiros, contadores de mesa e colunas numéricas alinhadas sem salto horizontal."
            usage={`<span className="ui-kpi text-2xl">R$ 1.240,00</span>\n<td className="ui-tabular">R$ 43,00</td>`}
          >
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Total em Aberto
              </p>
              <p className="ui-kpi text-3xl font-bold">R$ 1.240,00</p>
              <p className="ui-tabular text-sm text-[var(--text-secondary)]">
                08 comandas • Ticket médio R$ 155,00
              </p>
            </div>
          </DocRow>
        </section>

        {/* Seção 2: Fontes & Tipos de Texto */}
        <section className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            02. Fontes & Tipos de Texto
          </h2>

          <DocRow
            title="Famílias Tipográficas (--font-sans e --font-mono)"
            description="O sistema utiliza duas famílias: Sans-serif (Inter) como padrão global para títulos, rótulos e leitura fluida, e Monospace (JetBrains Mono) para códigos de comanda, identificadores, chaves técnicas e snippets."
            usage={`/* CSS / Tokens */\nfont-family: var(--font-sans); /* Interface geral */\nfont-family: var(--font-mono); /* Códigos e IDs */\n\n// Tailwind / JSX:\n<span className="font-mono text-xs">#CMD-014</span>`}
          >
            <div className="space-y-4">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  --font-sans • Inter (400, 500, 600, 700)
                </p>
                <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                  Aa Bb Cc — Atendimento rápido e leitura limpa no salão.
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  0123456789 • R$ 1.240,00 • Mesa 08
                </p>
              </div>

              <div className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  --font-mono • JetBrains Mono (400, 500, 600)
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-[var(--text-primary)]">
                  #CMD-014 • v0.2.0 • 192.168.0.104
                </p>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                  0123456789 • largura fixa por caractere
                </p>
              </div>
            </div>
          </DocRow>

          <DocRow
              title="ThemeSwitcher"
              description="Seletor compacto composto por dropdown de temas e switch em pílula para alternar entre modo claro e escuro, com persistência opcional em localStorage."
              usage={`import { ThemeSwitcher } from "@19lemabe94/core-ui";\n\n<ThemeSwitcher defaultTheme="komanda" />`}
            >
              <ThemeSwitcher defaultTheme="komanda" />
          </DocRow>    


          <DocRow
            title="Hierarquia & Escala de Textos"
            description="Padronização de pesos e tokens de cor para diferenciar títulos principais, texto corrido, descrições secundárias e rótulos de seção."
            usage={`// Título principal\n<h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">\n// Texto secundário / apoio\n<p className="text-sm text-[var(--text-secondary)]">\n// Overline / cabeçalho de grupo\n<span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">`}
          >
            <div className="space-y-3.5">
              <div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  OVERLINE • 12px / Semibold / Uppercase / --text-muted
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Resumo Operacional do Turno
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  HEADING • 20px / Bold / Tight / --text-primary
                </span>
                <p className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  Mesas e Comandas Abertas
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  BODY • 14px / Regular / --text-primary
                </span>
                <p className="text-sm text-[var(--text-primary)]">
                  Texto padrão utilizado em formulários, células de tabela e mensagens principais da interface.
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  SECONDARY / MUTED • 12px–14px / --text-secondary e --text-muted
                </span>
                <p className="text-xs text-[var(--text-secondary)]">
                  Subtítulos, horários de atualização e observações complementares.
                </p>
              </div>
            </div>
          </DocRow>

          <DocRow
            title="Números de Destaque e Alinhamento (.ui-kpi e .ui-tabular)"
            description="A classe .ui-kpi aplica negrito com espaçamento condensado para totais financeiros. A classe .ui-tabular ativa tabular-nums para que todos os dígitos ocupem a mesma largura e fiquem alinhados verticalmente em listas e tabelas."
            usage={`<p className="ui-kpi text-3xl">R$ 2.840,00</p>\n<span className="ui-tabular">R$ 143,50</span>`}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                <p className="text-xs text-[var(--text-muted)]">Classe .ui-kpi</p>
                <p className="ui-kpi mt-1 text-3xl text-[var(--text-primary)]">
                  R$ 2.840,00
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Totais de caixa e cards principais
                </p>
              </div>

              <div className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                <p className="text-xs text-[var(--text-muted)]">
                  Alinhamento .ui-tabular
                </p>
                <div className="ui-tabular mt-1.5 space-y-0.5 text-right font-medium text-sm">
                  <p>R$ 6,00</p>
                  <p>R$ 43,00</p>
                  <p>R$ 1.240,00</p>
                </div>
              </div>
            </div>
          </DocRow>
        </section>      





        {/* Seção 3: Componentes Base */}
        <section className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            03. Componentes Base
          </h2>

          <DocRow
            title="Button"
            description="Botão principal de ação. Aceita as variantes primary, secondary, ghost e danger, além dos tamanhos sm, md, lg e icon."
            usage={`import { Button, Plus } from "@19lemabe94/core-ui";\n\n<Button variant="primary">\n  <Plus className="h-4 w-4" /> Nova Comanda\n</Button>`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="primary">
                <Plus className="h-4 w-4" /> Primary
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button size="sm">Small</Button>
              <Button size="icon" variant="secondary" aria-label="Buscar">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </DocRow>

          <DocRow
            title="Input"
            description="Campo de entrada de texto com suporte nativo a estado de erro (prop error) e bloqueio (disabled)."
            usage={`import { Input } from "@19lemabe94/core-ui";\n\n<Input placeholder="Número da mesa..." />\n<Input error defaultValue="Campo obrigatório" />`}
          >
            <div className="space-y-2.5">
              <Input placeholder="Buscar cliente ou mesa..." />
              <Input error defaultValue="Valor inválido" />
              <Input disabled placeholder="Campo desabilitado" />
            </div>
          </DocRow>

          <DocRow
            title="Badge"
            description="Etiqueta compacta para estados operacionais (aberta, paga, pendente ou inadimplente)."
            usage={`import { Badge } from "@19lemabe94/core-ui";\n\n<Badge variant="success">Aberta</Badge>\n<Badge variant="danger">Em atraso</Badge>`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Aberta</Badge>
              <Badge variant="warning">Pendente</Badge>
              <Badge variant="danger">Em atraso</Badge>
            </div>
          </DocRow>

          <DocRow
            title="Card"
            description="Contêiner estruturado composto por Card, CardHeader, CardTitle, CardDescription, CardContent e CardFooter."
            usage={`import { Card, CardHeader, CardTitle, CardContent } from "@19lemabe94/core-ui";\n\n<Card>\n  <CardHeader><CardTitle>Jorge</CardTitle></CardHeader>\n  <CardContent>R$ 43,00</CardContent>\n</Card>`}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Jorge</CardTitle>
                  <Badge variant="success">Aberta</Badge>
                </div>
                <CardDescription>Comanda #014 • Salão Principal</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="ui-kpi text-2xl font-bold">R$ 43,00</p>
              </CardContent>
              <CardFooter className="text-xs text-[var(--text-muted)]">
                Atualizado há 2 min
              </CardFooter>
            </Card>
          </DocRow>

          <DocRow
            title="Table"
            description="Tabela responsiva com cabeçalho destacado e realce sutil ao passar o cursor nas linhas."
            usage={`import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@19lemabe94/core-ui";`}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mesa</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Mesa 08</TableCell>
                  <TableCell>
                    <Badge variant="success">Aberta</Badge>
                  </TableCell>
                  <TableCell className="ui-tabular text-right">
                    R$ 6,00
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Jorge</TableCell>
                  <TableCell>
                    <Badge variant="warning">Fechando</Badge>
                  </TableCell>
                  <TableCell className="ui-tabular text-right">
                    R$ 43,00
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </DocRow>
        </section>

        {/* Seção 4: Ícones */}
        <section className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            04. Catálogo de Ícones ({iconEntries.length})
          </h2>

          <div className="mt-4 divide-y divide-[var(--border-subtle)] rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {iconEntries.map(([name, Icon]) => (
              <div
                key={name}
                className="flex flex-col justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5 sm:w-56">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                    <Icon className="h-4 w-4 text-[var(--text-primary)]" />
                  </div>
                  <span className="font-mono text-xs font-semibold">
                    {name}
                  </span>
                </div>

                <p className="flex-1 text-xs text-[var(--text-secondary)]">
                  {ICON_DESCRIPTIONS[name] ??
                    "Ícone padronizado exportado em @19lemabe94/core-ui."}
                </p>

                <code className="rounded-[var(--radius-sm)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]">
                  {`<${name} className="h-4 w-4" />`}
                </code>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <TryPage />
    </React.StrictMode>
  );
}