# NEXUS / SPARROW CONSOLE

```text
[ OK ] REACT TERMINAL
[ OK ] PCRV PIPELINE
[ OK ] MEMORY TIER VIEW
[ SAFE ] FIXED DEMO COMMANDS ONLY
```

A responsive React terminal inspired by Linux startup consoles and the December 2025 Sparrow mini-agent. Companion project: [MEGANX Nexus Core](https://github.com/NOLAN3p/meganx-nexus-core).

## Start

Node.js 20.19+ or 22.12+ (or newer compatible release).

```bash
npm install
npm test
npm run dev
```

Open the localhost address printed by Vite. Run the Core server on 127.0.0.1:8765 for the live API demonstration. If the API is unavailable, the console uses a clearly labeled offline fixture.

Commands: help, status, run, memory, audit, clear. They operate on demo state only; they never invoke a shell. Production build: npm run build.

## Português

Interface React responsiva com estética de terminal, animação de inicialização, painel PCRV, memória ilustrativa e auditoria. Integração local com o Nexus Core; modo offline identificado. Nenhuma execução de comandos reais, acesso a arquivos pessoais ou conexão a modelos de IA.

Historic source: [Sparrow Lite, December 2025](https://github.com/Zeluix/NEXUS-SPARROW-LITE-). This is newly authored demonstration code, not a copy of the original. No new open-source license selected.
