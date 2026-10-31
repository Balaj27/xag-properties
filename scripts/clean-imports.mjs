import ts from "typescript";

/** Remove migration-only imports using syntax identifiers, not text matches. */
export function cleanImports(content) {
  const file = ts.createSourceFile(
    "template.tsx",
    content,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const used = new Set();
  function visit(node) {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isIdentifier(node)) used.add(node.text);
    ts.forEachChild(node, visit);
  }
  visit(file);
  const edits = [];
  for (const node of file.statements) {
    if (!ts.isImportDeclaration(node) || !node.importClause) continue;
    const clause = node.importClause;
    const bindings = clause.namedBindings;
    const parts = [];
    if (clause.name && used.has(clause.name.text)) parts.push(clause.name.text);
    if (bindings && ts.isNamedImports(bindings)) {
      const names = bindings.elements
        .filter((element) => used.has(element.name.text))
        .map((element) => element.getText(file));
      if (names.length) parts.push(`{ ${names.join(", ")} }`);
    } else if (bindings && used.has(bindings.name.text))
      parts.push(bindings.getText(file));
    const text = parts.length
      ? `import ${clause.isTypeOnly ? "type " : ""}${parts.join(", ")} from ${node.moduleSpecifier.getText(file)};`
      : "";
    edits.push({ start: node.getStart(file), end: node.end, text });
  }
  for (const edit of edits.reverse())
    content =
      content.slice(0, edit.start) + edit.text + content.slice(edit.end);
  return content.replace(/\n{3,}/g, "\n\n");
}
