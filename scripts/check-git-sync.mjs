import { execFileSync } from 'node:child_process';

function runGit(args) {
  return execFileSync('git', args, {
    cwd: process.cwd(),
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

try {
  const remoteName = 'origin';
  const currentBranch = runGit(['branch', '--show-current']);

  if (!currentBranch) {
    throw new Error('Unable to determine the current git branch.');
  }

  const remoteUrl = runGit(['remote', 'get-url', remoteName]);
  runGit(['fetch', remoteName, '--prune']);

  const statusLine = runGit(['status', '--short', '--branch']).split(/\r?\n/, 1)[0] ?? '';
  const aheadBehind = runGit(['rev-list', '--left-right', '--count', `HEAD...${remoteName}/${currentBranch}`]);
  const [aheadRaw, behindRaw] = aheadBehind.split(/\s+/);
  const ahead = Number.parseInt(aheadRaw, 10);
  const behind = Number.parseInt(behindRaw, 10);
  const workingTreeClean = runGit(['status', '--porcelain']) === '';

  console.log(`Remote: ${remoteUrl}`);
  console.log(`Branch: ${currentBranch}`);
  console.log(`Status: ${statusLine}`);
  console.log(`Ahead: ${ahead}`);
  console.log(`Behind: ${behind}`);
  console.log(`Working tree clean: ${workingTreeClean}`);

  if (ahead === 0 && behind === 0 && workingTreeClean) {
    console.log('Sync check: local repo matches the remote branch.');
    process.exit(0);
  }

  console.log('Sync check: local repo differs from the remote branch or has local changes.');
  process.exit(1);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}