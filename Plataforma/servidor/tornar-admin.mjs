// Dá acesso ao painel a uma conta que já existe. Uso: node servidor/tornar-admin.mjs email@exemplo.com [dono]
import { sql } from "./base.mjs";
const email = String(process.argv[2] || "").trim().toLowerCase(), papel = process.argv[3] === "dono" ? "dono" : "admin";
const n = email && sql("UPDATE usuarios SET papel=? WHERE email=?").run(papel, email).changes;
console.log(n ? `${email} agora é ${papel} da Certland. Atualize a página.` : "Conta não encontrada. Crie a conta no site primeiro e informe o mesmo e-mail.");
process.exit(n ? 0 : 1);
