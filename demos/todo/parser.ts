import { KEYWORD_PRIORITY, TodoItem, TodoPriority } from './types';

/**
 * Núcleo puro do Todo Lens: encontra comentários TODO / FIXME / NOTE em texto.
 *
 * Não depende da API do VS Code, por isso é testado diretamente com Vitest.
 */

/** Escapa caracteres especiais para uso dentro de uma expressão regular. */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Calcula a prioridade de um item.
 * Um `!` no texto (ex.: "TODO!: corrigir antes do lançamento") sobe a prioridade.
 * Palavras-chave desconhecidas recebem prioridade média.
 */
export function priorityFor(keyword: string, text: string): TodoPriority {
  if (text.includes('!')) {
    return 'high';
  }
  return KEYWORD_PRIORITY[keyword.toUpperCase()] ?? 'medium';
}

/**
 * Procura marcadores numa única linha e devolve o item encontrado, ou `null`.
 *
 * Aceita os formatos mais comuns:
 *   // TODO: fazer isto
 *   // FIXME - corrigir isto
 *   # NOTE fazer isto
 *   <!-- TODO: fazer isto -->
 *
 * Linhas já marcadas como feitas (`TODO [x]`, `DONE:`) são ignoradas.
 */
export function parseLine(
  line: string,
  lineNumber: number,
  file: string,
  keywords: string[] = ['TODO', 'FIXME', 'NOTE'],
): TodoItem | null {
  if (!line || keywords.length === 0) {
    return null;
  }
  const pattern = new RegExp(
    `\\b(${keywords.map(escapeRegExp).join('|')})\\b\\s*[:\\-]?\\s*(.*)$`,
    'i',
  );
  const match = pattern.exec(line);
  if (!match) {
    return null;
  }
  const keyword = match[1].toUpperCase();
  const rawText = (match[2] ?? '').trim();
  // "TODO [x] ..." e "TODO DONE ..." já foram concluídos: não listar.
  if (/^\[x\]/i.test(rawText) || /^done\b/i.test(rawText)) {
    return null;
  }
  const text = rawText.replace(/[-*]+\/\s*$/, '').trim();
  return {
    file,
    line: lineNumber,
    column: (match.index ?? 0) + 1,
    keyword,
    text,
    priority: priorityFor(keyword, text),
    rawLine: line,
  };
}

/**
 * Varre o conteúdo completo de um arquivo e devolve todos os itens, em ordem de linha.
 */
export function parseText(
  content: string,
  file: string,
  keywords: string[] = ['TODO', 'FIXME', 'NOTE'],
): TodoItem[] {
  if (!content) {
    return [];
  }
  const items: TodoItem[] = [];
  const lines = content.split(/\r?\n/);
  lines.forEach((line, index) => {
    const item = parseLine(line, index + 1, file, keywords);
    if (item) {
      items.push(item);
    }
  });
  return items;
}

/** Ordem de prioridade, da mais urgente para a menos urgente. */
const PRIORITY_ORDER: Record<TodoPriority, number> = { high: 0, medium: 1, low: 2 };

/**
 * Ordena itens por prioridade (FIXME antes de TODO antes de NOTE) e,
 * dentro da mesma prioridade, por arquivo e linha.
 */
export function sortTodos(items: TodoItem[]): TodoItem[] {
  return [...items].sort((a, b) => {
    const byPriority = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (byPriority !== 0) {
      return byPriority;
    }
    if (a.file !== b.file) {
      return a.file.localeCompare(b.file);
    }
    return a.line - b.line;
  });
}

/**
 * Filtra itens por palavra-chave (ex.: só "FIXME") e/ou por texto livre.
 * A pesquisa de texto é insensível a maiúsculas e minúsculas.
 */
export function filterTodos(
  items: TodoItem[],
  options: { keyword?: string; query?: string } = {},
): TodoItem[] {
  return items.filter((item) => {
    if (options.keyword && item.keyword.toUpperCase() !== options.keyword.toUpperCase()) {
      return false;
    }
    if (options.query) {
      const query = options.query.toLowerCase();
      const haystack = `${item.text} ${item.file}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

/** Agrupa itens por arquivo, mantendo a ordem de primeira ocorrência do arquivo. */
export function groupByFile(items: TodoItem[]): Map<string, TodoItem[]> {
  const groups = new Map<string, TodoItem[]>();
  for (const item of items) {
    const group = groups.get(item.file) ?? [];
    group.push(item);
    groups.set(item.file, group);
  }
  return groups;
}

/** Conta quantos itens há de cada palavra-chave. */
export function countByKeyword(items: TodoItem[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) {
    counts[item.keyword] = (counts[item.keyword] ?? 0) + 1;
  }
  return counts;
}
