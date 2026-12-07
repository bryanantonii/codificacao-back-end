import { formatLog } from './utils.js';
import fs from 'node:fs';
import path from 'node:path';

const pastaLogs = path.join(import.meta.dirname, 'logs');

if (!fs.existsSync(pastaLogs)) {
    fs.mkdirSync(pastaLogs);
}

const arquivoLog = path.join(pastaLogs, 'system.log');
const mensagem = formatLog('Sistema iniciado com sucesso.');

fs.appendFileSync(arquivoLog, `${mensagem}\n`, 'utf8');

console.log(mensagem);
