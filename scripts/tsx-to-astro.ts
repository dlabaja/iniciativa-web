import fs from 'fs';
import path from 'path';
import {cont} from "estree-util-is-identifier-name";

function camelCase(str: string) {
    return str.split("-").map(x => {
        if (x.length > 0) {
            return `${x[0].toUpperCase()}${x.slice(1)}`
        }
        return ""
    }).join("")
}

const tsxDir = path.join(process.cwd(), 'src');

if (fs.existsSync(tsxDir)) {
    // Najde všechny .tsx soubory ve složce
    const files: string[] = fs.readdirSync(tsxDir, {recursive: true, encoding: "utf-8"});
    const tsxFiles = files.filter(file => file.endsWith('.tsx'));

    tsxFiles.forEach(file => {
        const parent = path.dirname(file);
        const fileBaseName = path.basename(file, '.tsx');
        const astroFilePath = path.join(tsxDir, parent, `${fileBaseName}.astro`);
        const componentName = camelCase(fileBaseName);

        const content = fs.readFileSync(path.join(tsxDir, file), {encoding: "utf-8"}).split(" ").join("");
        let body = `<${componentName}Component {...props}/>`
        
        if (!content.startsWith("//export") && !content.startsWith("//client")) {
            return
        }
        
        if (content.includes("children:ReactNode") || content.includes("{children}")) {
            body = `<${componentName}Component {...props}>
    <slot/>
</${componentName}Component>`
        }
        
        if (content.startsWith("//client")) {
            body = `<Fragment client:load>
    ${body}
</Fragment>`
        }

        const astroTemplate = `---
import {${componentName} as ${componentName}Component, I${componentName}Props} from './${fileBaseName}.tsx';

interface Props extends Omit<I${componentName}Props, 'children'> {
}

const props = Astro.props;
---

${body}
`;
        fs.writeFileSync(astroFilePath, astroTemplate);
        console.log(`Vygenerován Astro wrapper: ${fileBaseName}.astro`);
    });

    console.log(`Zkontrolováno ${tsxFiles.length} komponent.`);
} else {
    console.log(`Složka ${tsxDir} neexistuje.`);
}