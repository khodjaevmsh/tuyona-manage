const fs = require("fs")
const path = require("path")

const projectDir = path.resolve(__dirname, "src")
const results = []

const ignoreList = [
  path.join(projectDir, "translate.ts")
]

const russianRegex = /[А-Яа-яЁё][А-Яа-яЁё0-9.,!?\s"'-]*/g

function translit(str) {
  const map = {
    А: "A", Б: "B", В: "V", Г: "G", Д: "D", Е: "E", Ё: "E", Ж: "Zh",
    З: "Z", И: "I", Й: "Y", К: "K", Л: "L", М: "M", Н: "N", О: "O",
    П: "P", Р: "R", С: "S", Т: "T", У: "U", Ф: "F", Х: "Kh", Ц: "Ts",
    Ч: "Ch", Ш: "Sh", Щ: "Sch", Ъ: "", Ы: "Y", Ь: "", Э: "E", Ю: "Yu", Я: "Ya"
  }

  return str
    .split("")
    .map(char => map[char] || map[char.toUpperCase()]?.toLowerCase() || char)
    .join("")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase()
}

function isIgnored(filepath) {
  return ignoreList.some(ignored => filepath.startsWith(ignored))
}

function walk(dir) {
  const files = fs.readdirSync(dir)

  for (const file of files) {
    const filepath = path.join(dir, file)
    const stat = fs.statSync(filepath)

    if (isIgnored(filepath)) continue

    if (stat.isDirectory()) {
      walk(filepath)
    } else if (/\.(js|jsx|ts|tsx)$/.test(file)) {
      const content = fs.readFileSync(filepath, "utf8")
      const lines = content.split("\n")

      lines.forEach((line, index) => {
        let trimmed = line.trim()
        if (/console\.(log|warn|error|debug)\s*\(/.test(trimmed)) {
          return
        }
        const noComments = line.split("//")[0].split("/*")[0]

        const matches = noComments.match(russianRegex)
        if (matches) {
          matches.forEach(match => {
            const cleanText = match.trim().replace(/^['"]|['"]$/g, "")
            if (cleanText) {
              results.push({
                key: translit(cleanText).slice(0, 40),
                text: cleanText,
                file: path.relative(projectDir, filepath),
                line: index + 1
              })
            }
          })
        }
      })
    }
  }
}

walk(projectDir)

let output = "{\n"
results.forEach(r => {
  output += `  // ${r.file}:${r.line}\n`
  output += `  ${r.key}: "${r.text}",\n`
})
output += "}\n"

const outputPath = path.resolve(__dirname, "untranslated.js")
fs.writeFileSync(outputPath, output, "utf8")

console.log(`${results.length} строк. Результат: ${outputPath}`)
