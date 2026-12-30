/** Tipos partilhados entre o núcleo puro (testável sem VS Code) e a camada da extensão. */

/** Prioridade de um item, derivada da palavra-chave e do texto. */
export type TodoPriority = 'high' | 'medium' | 'low';

/** Um comentário TODO / FIXME / NOTE encontrado no código. */
export interface TodoItem {
  /** Caminho absoluto do arquivo onde o item foi encontrado. */
  file: string;
  /** Linha do item, começando em 1. */
  line: number;
  /** Coluna onde começa a palavra-chave, começando em 1. */
  column: number;
  /** Palavra-chave encontrada, na forma escrita no código (ex.: "TODO"). */
  keyword: string;
  /** Texto do comentário depois da palavra-chave, sem o marcador. */
  text: string;
  /** Prioridade calculada a partir da palavra-chave e do texto. */
  priority: TodoPriority;
  /** A linha completa do arquivo, tal como estava. */
  rawLine: string;
}

/** Configuração lida das definições da extensão (`todoLens.*`). */
export interface TodoLensConfig {
  /** Palavras-chave procuradas, ex.: ["TODO", "FIXME", "NOTE"]. */
  keywords: string[];
  /** Pastas ignoradas na varredura (nomes ou padrões glob simples). */
  ignoredFolders: string[];
  /** Padrões glob de arquivos ignorados na varredura. */
  ignoredFiles: string[];
  /** Tamanho máximo, em KB, de um arquivo varrido. */
  maxFileSizeKb: number;
}

export const DEFAULT_CONFIG: TodoLensConfig = {
  keywords: ['TODO', 'FIXME', 'NOTE'],
  ignoredFolders: ['node_modules', '.git', 'dist', 'out', '.venv', '__pycache__', 'build'],
  ignoredFiles: ['*.min.js', '*.map', 'package-lock.json'],
  maxFileSizeKb: 512,
};

/** Prioridade padrão de cada palavra-chave conhecida. */
export const KEYWORD_PRIORITY: Record<string, TodoPriority> = {
  FIXME: 'high',
  TODO: 'medium',
  NOTE: 'low',
  XXX: 'high',
  HACK: 'high',
};
