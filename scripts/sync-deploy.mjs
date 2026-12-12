// Копирует production-сборку dist/ в папку для Netlify.
//
// Запуск: node scripts/sync-deploy.mjs Portfolio_Site_Master_1
//     или npm run deploy:folder
//
// Порядок работы:
//   1. проверяет, что цель — папка деплоя Portfolio_Site_Master_1 внутри проекта;
//   2. проверяет, что dist/ собран и содержит index.html;
//   3. переносит текущее содержимое папки деплоя в резервную папку;
//   4. копирует dist/ в папку деплоя;
//   5. только после успеха удаляет резерв.
// Ошибка или Ctrl+C на шагах 3–4 возвращают папку деплоя к прежнему состоянию.
//
// Папка деплоя не удаляется целиком (на Windows её может держать локальный
// сервер — EBUSY), поэтому заменяется её содержимое.
import { cp, mkdir, readdir, rename, rm, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

function fail(message) {
  console.error(`Ошибка: ${message}`)
  process.exit(1)
}

const target = process.argv[2]
if (!target) {
  fail('укажите папку деплоя, например: node scripts/sync-deploy.mjs Portfolio_Site_Master_1')
}

const projectRoot = path.resolve('.')
const dist = path.join(projectRoot, 'dist')
const out = path.resolve(projectRoot, target)

// Риск А: скрипт стирает содержимое цели, поэтому цель — только папка деплоя
// внутри проекта: ни «../», ни src/, ни dist/, ни корня.
if (!out.startsWith(projectRoot + path.sep)) {
  fail(`папка «${target}» должна находиться внутри проекта`)
}
if (path.basename(out) !== 'Portfolio_Site_Master_1') {
  fail('папка деплоя должна называться Portfolio_Site_Master_1 — другие папки скрипт не трогает')
}
if (existsSync(out) && !(await stat(out)).isDirectory()) {
  fail(`«${target}» существует и это не папка`)
}

// Риск С: неполная сборка не должна затирать рабочий деплой.
if (!existsSync(dist)) {
  fail('нет dist/ — сначала выполните npm run build')
}
if (!existsSync(path.join(dist, 'index.html'))) {
  fail('в dist/ нет index.html — сборка неполная, папка деплоя не тронута')
}

const backup = path.join(projectRoot, `.deploy-backup-${process.pid}-${Date.now()}`)
/** Где сейчас данные: idle — старые в папке деплоя, move — перенос в резерв, copy — копирование. */
let phase = 'idle'
/** Сигнал прерывания: не трогаем файлы, пока текущая операция не завершится. */
let aborted = null

async function moveChildren(from, to) {
  await mkdir(to, { recursive: true })
  for (const entry of await readdir(from)) {
    await rename(path.join(from, entry), path.join(to, entry))
  }
}

async function walk(dir, files = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(full, files)
    else files.push(full)
  }
  return files
}

/** Возвращает прежнее содержимое из резерва. Резерв удаляется, только если опустел. */
async function restore() {
  await moveChildren(backup, out).catch(() => {})
  const leftover = await readdir(backup).catch(() => ['?'])
  if (leftover.length === 0) {
    await rm(backup, { recursive: true, force: true }).catch(() => {})
  }
}

/** Откат во время копирования: убираем недокопированное и возвращаем прежнее. */
async function rollback() {
  for (const entry of await readdir(out).catch(() => [])) {
    await rm(path.join(out, entry), { recursive: true, force: true }).catch(() => {})
  }
  await restore()
  phase = 'idle'
}

/** Печатает итог прерывания и завершает процесс. */
function finishInterrupt(signal) {
  const code = signal === 'SIGINT' ? 130 : 143
  if (!existsSync(backup)) {
    console.error(`\nПрервано (${signal}). Прежнее содержимое возвращено в ${target}.`)
  } else {
    console.error(
      `\nПрервано (${signal}). Откат не удался, данные в ${path.relative(projectRoot, backup)}`,
    )
  }
  process.exit(code)
}

// Риск Б: прерывание не должно оставлять папку деплоя пустой или смешанной.
// Сигнал только помечает прерывание — файлы трогает основной поток, когда
// текущая операция (rename или cp) закончилась. Иначе cp продолжает писать
// поверх уже очищенной папки.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    if (aborted) {
      console.error('\nПовторное прерывание — выходим без отката.')
      process.exit(signal === 'SIGINT' ? 130 : 143)
    }
    if (phase === 'idle') {
      finishInterrupt(signal)
    }
    aborted = signal
  })
}

try {
  await mkdir(out, { recursive: true })

  phase = 'move'
  try {
    await moveChildren(out, backup)
  } catch (error) {
    await restore()
    phase = 'idle'
    throw error
  }
  if (aborted) throw new Error(`прервано (${aborted})`)

  phase = 'copy'
  try {
    await cp(dist, out, { recursive: true })
    if (aborted) throw new Error(`прервано (${aborted})`)
    if (!existsSync(path.join(out, 'index.html'))) {
      throw new Error('после копирования в папке деплоя нет index.html')
    }
  } catch (error) {
    await rollback()
    throw error
  }
  phase = 'idle'

  await rm(backup, { recursive: true, force: true }).catch(() => {
    console.warn(
      `Деплой собран, но временную папку ${path.relative(projectRoot, backup)} удалить не удалось — удалите её вручную.`,
    )
  })

  const files = await walk(out)
  let bytes = 0
  for (const file of files) bytes += (await stat(file)).size
  console.log(`dist/ → ${target}: ${files.length} файлов, ${(bytes / 1048576).toFixed(2)} МБ`)
} catch (error) {
  if (aborted) finishInterrupt(aborted)
  if (existsSync(backup)) {
    console.error(
      `Откат не удался. Прежнее содержимое лежит в ${path.relative(projectRoot, backup)}`,
    )
  }
  fail(error.message)
}
