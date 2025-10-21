import { crush } from "html-crush";
import fs from "fs-extra";

const inputDir = "./emails";
const outputDir = "./dist";

fs.ensureDirSync(outputDir);

const files = fs.readdirSync(inputDir).filter((file) => file.endsWith(".html"));

for (const file of files) {
  const inputPath = `${inputDir}/${file}`;
  const outputPath = `${outputDir}/${file}`;

  const html = fs.readFileSync(inputPath, "utf-8");

  const { result } = crush(html, {
    removeComments: false,
    removeHTMLComments: false,
    removeCSSComments: true,
    removeLineBreaks: true,
    removeIndentations: true,
    collapseWhitespaces: true,
    lineLengthLimit: 500,
    ignoreHTMLCommentsContaining: ['[if', '[endif]'],
  });

  
  fs.writeFileSync(outputPath, result);
  console.log(`✅ Minificado: ${file}`);

  console.log('\n✨ Todos los templates se han comprimido correctamente.');
}
