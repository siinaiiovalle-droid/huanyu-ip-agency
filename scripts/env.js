'use strict';
/**
 * 极简 .env 加载器（零依赖）
 * 从项目根目录读取 .env，把 KEY=VALUE 写入 process.env（不覆盖已存在的变量）
 * 支持 # 注释、空行、值两侧引号
 */
const fs = require('fs');
const path = require('path');

module.exports = function loadEnv() {
  const file = path.resolve(__dirname, '..', '.env');
  if (!fs.existsSync(file)) return false;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const s = line.trim();
    if (!s || s.startsWith('#')) continue;
    const i = s.indexOf('=');
    if (i < 1) continue;
    const key = s.slice(0, i).trim();
    let val = s.slice(i + 1).trim();
    if (/^(".*"|'.*')$/.test(val)) val = val.slice(1, -1);
    if (!process.env[key]) process.env[key] = val;
  }
  return true;
};
