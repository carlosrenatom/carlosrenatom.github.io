/** Tipos partilhados entre o núcleo puro (testável sem VS Code) e a camada da extensão. */
export const DEFAULT_CONFIG = {
    keywords: ['TODO', 'FIXME', 'NOTE'],
    ignoredFolders: ['node_modules', '.git', 'dist', 'out', '.venv', '__pycache__', 'build'],
    ignoredFiles: ['*.min.js', '*.map', 'package-lock.json'],
    maxFileSizeKb: 512,
};
/** Prioridade padrão de cada palavra-chave conhecida. */
export const KEYWORD_PRIORITY = {
    FIXME: 'high',
    TODO: 'medium',
    NOTE: 'low',
    XXX: 'high',
    HACK: 'high',
};
