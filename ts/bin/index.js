#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const TEMPLATE_DIR = path.join(__dirname, '..', 'template');
const targetDir = process.argv[2] || process.cwd();

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('🚀 正在创建 MCP Server 项目...');
copyDir(TEMPLATE_DIR, targetDir);
console.log(`✅ MCP Server 脚手架已生成到: ${targetDir}`);
console.log('');
console.log('📦 下一步:');
console.log(`  cd ${targetDir}`);
console.log('  npm install');
console.log('  npm run dev');
