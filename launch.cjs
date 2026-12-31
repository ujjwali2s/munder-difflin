const load = require(process.cwd() + '/test/load-ts.cjs');
const { inferAgentProvider } = load('src/shared/agentProvider.ts');
const { buildWorkerLaunch } = load('src/main/workerLaunch.ts');
const requestCommand = '"C:\\Program Files\\Codex\\codex.exe" --model "test model"';
console.log('Command    ' + requestCommand);
console.log('Provider   ' + inferAgentProvider(requestCommand));
for (const autoMode of [true, false]) {
  const {bin, args} = buildWorkerLaunch({requestCommand, autoMode});
  console.log('\nAuto mode  ' + (autoMode ? 'on' : 'off'));
  console.log('Binary     ' + bin);
  console.log('Arguments  ' + JSON.stringify(args));
}
