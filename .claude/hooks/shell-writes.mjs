// Best-effort detector: does a shell command write, move, or delete files under src/?
// Used by design-gate so the Bash tool cannot be used to skip the gate.
// This is pattern matching, not a sandbox: a script that builds its target path at
// runtime can slip past it. It catches the common ways Claude writes files from a shell.

const SRC = String.raw`(?:^|[\s"'=(])(?:\./)?src(?:/|\s|$|["')])`;

export function writesToSrc(command, root = '') {
  if (!command) return false;
  // Treat absolute paths inside the project as relative ones.
  let cmd = root ? command.split(`${root}/`).join('') : command;
  // Commit messages and PR text are prose, not file operations.
  cmd = cmd.replace(/(-m|--message|-b|--body|-t|--title)\s+("[^"]*"|'[^']*')/g, '$1 ""');
  const segments = cmd.split(/&&|\|\||;|\n(?![^<]*<<)/); // rough: split chained commands
  const mentionsSrc = (text) => new RegExp(SRC).test(text);

  if (!mentionsSrc(cmd)) return false;

  // 1. Redirect into src/: echo x > src/a.ts, cat <<EOF >> src/a.ts
  if (new RegExp(String.raw`>>?\s*["']?(?:\./)?src/`).test(cmd)) return true;

  // 2. File-changing commands whose arguments include src
  const fileCmd = /\b(tee|cp|mv|touch|mkdir|rm|rmdir|ln|install|rsync|truncate|dd)\b/;
  const sedInPlace = /\b(sed|perl)\b[^|;&\n]*\s-[A-Za-z]*i/;
  const gitWrite = /\bgit\s+(mv|rm|checkout|restore|apply|clean|reset|stash)\b/;
  for (const seg of segments) {
    if (!mentionsSrc(seg)) continue;
    if (fileCmd.test(seg) || sedInPlace.test(seg) || gitWrite.test(seg)) return true;
  }

  // 3. Scripts that write files (python, node, ruby, shell here-docs) and mention src
  const scriptRunner = /\b(python3?|node|ruby|perl|deno|bun)\b/;
  const writeCall =
    /(open\([^)]*['"][wax]\+?['"]|write_text|write_bytes|writeFile|writeFileSync|appendFile|fs\.(write|rename|rm|unlink|mkdir|copy)|shutil\.|os\.(rename|remove|unlink|makedirs)|Path\([^)]*\)\.(write|unlink|mkdir))/;
  if (scriptRunner.test(cmd) && writeCall.test(cmd)) return true;

  return false;
}
