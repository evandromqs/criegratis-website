const SQL_KEYWORDS = [
  "SELECT", "FROM", "WHERE", "AND", "OR", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN",
  "FULL JOIN", "JOIN", "ON", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET",
  "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM", "CREATE TABLE", "DROP TABLE",
  "ALTER TABLE", "AS", "IN", "NOT IN", "IS NULL", "IS NOT NULL", "LIKE", "BETWEEN",
  "UNION", "UNION ALL", "EXISTS", "NOT EXISTS", "CASE", "WHEN", "THEN", "ELSE", "END",
  "DISTINCT", "COUNT", "SUM", "AVG", "MIN", "MAX", "ASC", "DESC"
];

const MAIN_CLAUSES = [
  "SELECT", "FROM", "WHERE", "GROUP BY", "HAVING", "ORDER BY", "LIMIT",
  "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN", "JOIN", "UNION ALL", "UNION",
  "VALUES", "SET"
];

// Textos, identificadores entre aspas e comentários não podem ser alterados.
const PROTECTED = /'(?:\\[\s\S]|''|[^'\\])*'?|"(?:""|[^"])*"?|`[^`]*`?|\[[^\]]*\]?|--[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/g;

/** Troca os trechos protegidos por marcadores, aplica `transform` e os devolve intactos. */
function preserve(sql: string, transform: (code: string) => string): string {
  const saved: string[] = [];
  const code = sql.replace(PROTECTED, (match) => `\u0001${saved.push(match) - 1}\u0001`);
  return transform(code).replace(/\u0001(\d+)\u0001([ \t]*\n?)/g, (_, index, after: string) => {
    const part = saved[Number(index)];
    // Um comentário "--" engoliria o resto da linha se não fosse seguido de quebra.
    return part.startsWith("--") ? `${part}\n` : part + after;
  });
}

export function minifySQL(sql: string): string {
  return preserve(sql, (code) => code.replace(/\s+/g, " ").trim()).trim();
}

export function formatSQL(sql: string, uppercaseKeywords = true): string {
  if (!sql.trim()) return "";

  return preserve(sql, (code) => {
    let formatted = code.replace(/\s+/g, " ").trim();

    if (uppercaseKeywords) {
      for (const keyword of SQL_KEYWORDS) {
        formatted = formatted.replace(new RegExp(`\\b${keyword}\\b`, "gi"), keyword);
      }
    }

    for (const clause of MAIN_CLAUSES) {
      formatted = formatted.replace(new RegExp(`\\s+(${clause})\\b`, "gi"), "\n$1");
    }

    formatted = formatted.replace(/\s+(AND|OR)\b/gi, "\n  $1");

    return formatted
      .split("\n")
      .map((line) => {
        const trimmed = line.trim();
        return /^(AND|OR|ON) /i.test(trimmed) ? `  ${trimmed}` : trimmed;
      })
      .join("\n");
  }).trim();
}
