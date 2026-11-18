// slop, ale tohle si odmítám psát sám

import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';

// Cesty podle vašeho zadání
const projectRoot = '/home/dlabaja/WebstormProjects/iniciativa-web';
const distDir = path.join(projectRoot, 'dist');
const distPublicDir = path.join(projectRoot, 'dist-deploy');
const remoteRepo = 'https://github.com/dlabaja/dlabaja.github.io.git';

function runCommand(command: string, cwd: string = projectRoot) {
    console.log(`\n▶ Spouštím: ${command}`);
    execSync(command, { cwd, stdio: 'inherit' });
}

try {
    console.log('🚀 Začínám proces buildu a deployi...');

    // 1. Pustí build (předpokládá, že máte v package.json příkaz 'build', např. astro build)
    runCommand('npm run build');

    // 2. Smaže obsah /dist-public kromě .git složky
    console.log(`\n🧹 Čistím složku ${distPublicDir} (ponechávám .git)...`);
    if (fs.existsSync(distPublicDir)) {
        const entries = fs.readdirSync(distPublicDir, { withFileTypes: true });
        for (const entry of entries) {
            if (entry.name === '.git' || entry.name == "CNAME") continue; // Necháme .git na pokoji

            const fullPath = path.join(distPublicDir, entry.name);
            fs.rmSync(fullPath, { recursive: true, force: true });
        }
    } else {
        throw new Error(`Cílová složka ${distPublicDir} neexistuje! Zkontrolujte cestu.`);
    }

    // 3. Překopíruje obsah z dist do dist-public
    console.log(`\n📦 Kopíruji nový build z ${distDir} do ${distPublicDir}...`);
    // Pozn.: Použijeme rekurzivní kopírování (Node.js 16.7.0+)
    fs.cpSync(distDir, distPublicDir, { recursive: true });

    // 4. Git operace uvnitř dist-public
    console.log('\n📌 Provádím git add, commit a push...');

    // Zjistíme, zda je v dist-public inicializovaný git, případně ho propojíme
    // (pokud už je naklonovaný z GitHubu, tohle jen přidá změny)
    runCommand('git add -A', distPublicDir);

    // Zkontrolujeme, jestli je co commitovat (aby to nespadlo na prázdném commitu)
    try {
        execSync('git diff --cached --quiet', { cwd: distPublicDir });
        console.log('ℹ️ Žádné nové změny k commitování.');
    } catch {
        const timestamp = new Date().toISOString();
        runCommand(`git commit -m "Deploy webu: ${timestamp}"`, distPublicDir);
    }
    runCommand(`git push ${remoteRepo} main`, distPublicDir); // Případně změňte 'main' na 'master' podle vaší větve
    console.log('\n✨ Hotovo! Web byl úspěšně nasazen.');

} catch (error: any) {
    console.error('\n❌ Chyba při deployi:', error.message);
    process.exit(1);
}