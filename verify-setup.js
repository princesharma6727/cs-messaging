#!/usr/bin/env node

/**
 * Branch CS Messaging - Setup Verification Script
 * Run this to verify your environment is ready
 */

import { spawn } from 'child_process';
import { existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🔍 Branch CS Messaging - Setup Verification\n');

let hasErrors = false;

// Check Node.js version
function checkNodeVersion() {
  const version = process.version;
  const major = parseInt(version.slice(1).split('.')[0]);
  
  if (major >= 16) {
    console.log('✅ Node.js version:', version, '(Good!)');
  } else {
    console.log('❌ Node.js version:', version, '(Need v16 or higher)');
    hasErrors = true;
  }
}

// Check npm
function checkNpm() {
  return new Promise((resolve) => {
    const npm = spawn('npm', ['--version']);
    let version = '';
    
    npm.stdout.on('data', (data) => {
      version += data.toString();
    });
    
    npm.on('close', (code) => {
      if (code === 0) {
        console.log('✅ npm version:', version.trim(), '(Good!)');
      } else {
        console.log('❌ npm not found');
        hasErrors = true;
      }
      resolve();
    });
  });
}

// Check required files
function checkFiles() {
  console.log('\n📁 Checking required files...');
  
  const requiredFiles = [
    'package.json',
    'server/index.js',
    'server/database.js',
    'server/routes/messages.js',
    'server/routes/customers.js',
    'client/package.json',
    'client/src/App.jsx',
    'client/index.html',
    'GeneralistRails_Project_MessageData.csv',
    'README.md'
  ];
  
  requiredFiles.forEach(file => {
    const path = join(__dirname, file);
    if (existsSync(path)) {
      console.log('✅', file);
    } else {
      console.log('❌', file, '(Missing!)');
      hasErrors = true;
    }
  });
}

// Check dependencies installed
function checkDependencies() {
  console.log('\n📦 Checking dependencies...');
  
  const backendDeps = existsSync(join(__dirname, 'node_modules'));
  const frontendDeps = existsSync(join(__dirname, 'client', 'node_modules'));
  
  if (backendDeps) {
    console.log('✅ Backend dependencies installed');
  } else {
    console.log('⚠️  Backend dependencies not installed (Run: npm install)');
  }
  
  if (frontendDeps) {
    console.log('✅ Frontend dependencies installed');
  } else {
    console.log('⚠️  Frontend dependencies not installed (Run: cd client && npm install)');
  }
}

// Check ports
function checkPorts() {
  console.log('\n🔌 Port requirements:');
  console.log('   - Backend: 5000');
  console.log('   - Frontend: 3000');
  console.log('   (Make sure these ports are available)');
}

// Main execution
async function main() {
  checkNodeVersion();
  await checkNpm();
  checkFiles();
  checkDependencies();
  checkPorts();
  
  console.log('\n' + '='.repeat(50));
  
  if (hasErrors) {
    console.log('❌ Setup verification failed!');
    console.log('   Please fix the errors above before running the application.');
    process.exit(1);
  } else {
    console.log('✅ Setup verification passed!');
    console.log('\n🚀 You\'re ready to start the application:');
    console.log('   npm run dev');
    console.log('\n📖 For detailed instructions, see:');
    console.log('   - README.md (comprehensive guide)');
    console.log('   - SETUP_INSTRUCTIONS.md (quick start)');
  }
}

main();


