const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const includeNlp = process.argv.includes('--all');
const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

const rootDir = __dirname;
const backendDir = path.join(rootDir, 'backend');
const frontendDir = path.join(rootDir, 'frontend', 'my-app');
const nlpDir = path.join(rootDir, 'nlp-service');

const services = [
    {
        name: 'backend',
        cmd: npmCmd,
        args: ['run', 'dev'],
        cwd: backendDir
    },
    {
        name: 'frontend',
        cmd: npmCmd,
        args: ['run', 'dev'],
        cwd: frontendDir
    }
];

if (includeNlp) {
    const venvPython = path.join(
        nlpDir,
        isWin ? '.venv/Scripts/python.exe' : '.venv/bin/python'
    );
    const pythonCmd = fs.existsSync(venvPython) ? venvPython : 'python';

    services.push({
        name: 'nlp',
        cmd: pythonCmd,
        args: ['-m', 'uvicorn', 'main:app', '--host', '127.0.0.1', '--port', '8005'],
        cwd: nlpDir
    });
}

const children = [];
let shuttingDown = false;

const prefixOutput = (stream, label, target) => {
    let buffer = '';
    stream.on('data', (chunk) => {
        buffer += chunk.toString();
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? '';
        for (const line of lines) {
            if (line.length > 0) {
                target.write(`[${label}] ${line}\n`);
            }
        }
    });
    stream.on('end', () => {
        if (buffer.length > 0) {
            target.write(`[${label}] ${buffer}\n`);
        }
    });
};

const shutdown = (exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;

    for (const child of children) {
        if (!child.killed && child.pid) {
            if (isWin) {
                spawn('taskkill', ['/pid', String(child.pid), '/t', '/f'], {
                    stdio: 'ignore'
                });
            } else {
                child.kill('SIGTERM');
            }
        }
    }

    setTimeout(() => process.exit(exitCode), 300);
};

for (const svc of services) {
    const child = spawn(svc.cmd, svc.args, {
        cwd: svc.cwd,
        shell: isWin,
        env: process.env
    });

    children.push(child);
    prefixOutput(child.stdout, svc.name, process.stdout);
    prefixOutput(child.stderr, svc.name, process.stderr);

    child.on('exit', (code) => {
        if (!shuttingDown) {
            console.error(`[${svc.name}] exited with code ${code ?? 0}`);
            shutdown(code ?? 0);
        }
    });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
