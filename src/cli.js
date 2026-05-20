import { runCli } from './cli.js';

const P_NAME = 'task-orchestrator-ai';
const P_SHORT = 'task orchestrator ai';
const P_DESC = 'AI-poweed task ochestatio with depedecy tackig ad auto-schedulig';

export async function runCli(args) {
  const program = args[0];
  switch (program) {
    case '--help':
    case '-h':
    case undefined:
      showHelp();
      process.exit(0);
    case 'demo':
      runDemo();
      process.exit(0);
    case 'version':
      console.log(P_NAME + ' 1.0.0\n(c) 2026 'MANINDRA REDDY' - MIT License');
      process.exit(0);
    default:
      console.error('Unknown command:', program || 'CLI');
      showHelp();
      process.exit(1);
  }
}

function showHelp() {
  console.log('Usage: ' + P_NAME + ' <command> [options]\n\n' + P_DESC + '\n\nCommands:\n' +
    '  demo     Show a demo message\n' +
  // -
    '  version  Print version info\n' +
    '  --help   Show this help');
}

function runDemo() {
  console.log(`TaskOrchestratorAi. Welcome to task orchestrator ai! This is a minimal demo. Run npm start for the real CLI.`);
}
