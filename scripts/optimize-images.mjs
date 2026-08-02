import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC_DIR = path.join(ROOT, 'source-images/originals');
const OUT_DIR = path.join(ROOT, 'public/images/optimized');
const WIDTHS = [480, 768, 1200, 1920];

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  await mkdir(OUT_DIR, { recursive: true });

  if (!(await exists(SRC_DIR))) {
    console.log(`Nenhuma imagem original encontrada em ${SRC_DIR}`);
    return;
  }

  const files = (await readdir(SRC_DIR)).filter((f) =>
    /\.(png|jpe?g)$/i.test(f),
  );

  if (files.length === 0) {
    console.log('Nenhuma imagem original para otimizar.');
    return;
  }

  let generated = 0;
  let skipped = 0;

  for (const file of files) {
    const name = path.basename(file, path.extname(file));
    const srcPath = path.join(SRC_DIR, file);
    const srcMeta = await sharp(srcPath).metadata();

    for (const width of WIDTHS) {
      if (srcMeta.width && width > srcMeta.width) continue;

      for (const format of ['avif', 'webp']) {
        const outPath = path.join(OUT_DIR, `${name}-${width}.${format}`);

        if (await exists(outPath)) {
          skipped++;
          continue;
        }

        const pipeline = sharp(srcPath)
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .withMetadata({ exif: {} });

        if (format === 'avif') {
          await pipeline.avif({ quality: 55 }).toFile(outPath);
        } else {
          await pipeline.webp({ quality: 75 }).toFile(outPath);
        }

        generated++;
      }
    }
  }

  console.log(
    `Otimização concluída: ${generated} arquivos gerados, ${skipped} já existentes (pulados). Fonte: ${files.length} imagens originais.`,
  );
}

run().catch((err) => {
  console.error('Erro ao otimizar imagens:', err);
  process.exit(1);
});
