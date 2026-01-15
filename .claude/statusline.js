// 크로스 플랫폼 Status Line 스크립트 (PS1 스타일)
const os = require('os');
const fs = require('fs');
const { execSync } = require('child_process');

// ANSI 색상 코드
const GREEN = '\x1b[01;32m';
const BLUE = '\x1b[01;34m';
const RESET = '\x1b[00m';
const YELLOW = '\x1b[01;33m';
const CYAN = '\x1b[01;36m';
const RED = '\x1b[01;31m';

let cwd = process.cwd();
let contextInfo = null;
let modelInfo = null;
let costInfo = null;

try {
  const input = fs.readFileSync(0, 'utf8');
  if (input && input.trim()) {
    const data = JSON.parse(input);
    cwd = data.workspace?.current_dir || data.cwd || cwd;
    contextInfo = data.context_window;
    modelInfo = data.model;
    costInfo = data.cost;
  }
} catch (e) {
  // JSON 파싱 실패 시 기본값 사용
}

// 모델 정보
let modelName = 'Unknown';
if (modelInfo?.display_name) {
  modelName = modelInfo.display_name;
}

// Git 브랜치 정보 가져오기
let gitBranch = '';
try {
  gitBranch = execSync('git rev-parse --abbrev-ref HEAD 2>nul', {
    cwd: cwd,
    encoding: 'utf8',
    timeout: 500,
    env: { ...process.env, GIT_OPTIONAL_LOCKS: '0' }
  }).trim();
} catch (e) {
  gitBranch = '-';
}

// 숫자를 k 단위로 포맷팅 (예: 1500 -> 1.5k)
function formatTokens(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

// 컨텍스트 사용률 및 토큰 정보 계산
let contextUsage = '0%';
let inputTokens = '0';
let outputTokens = '0';

if (contextInfo?.current_usage) {
  const usage = contextInfo.current_usage;

  // 입력 토큰 (캐시 포함)
  const totalInput = (usage.input_tokens || 0) +
                     (usage.cache_creation_input_tokens || 0) +
                     (usage.cache_read_input_tokens || 0);
  inputTokens = formatTokens(totalInput);

  // 출력 토큰
  outputTokens = formatTokens(usage.output_tokens || 0);

  // 컨텍스트 사용률
  if (contextInfo.context_window_size) {
    const percentage = Math.round((totalInput * 100) / contextInfo.context_window_size);
    contextUsage = `${percentage}%`;
  }
}

// 총 비용 계산
let totalCost = '$0.00';
if (costInfo?.total_cost_usd !== undefined) {
  totalCost = '$' + costInfo.total_cost_usd.toFixed(2);
}

// 출력: 🤖 모델 | 🌿 브랜치 | 📊 컨텍스트% | ▼ 입력 | ▲ 출력 | 💰 비용
const separator = ` ${RESET}| `;
console.log(`🤖 ${CYAN}${modelName}${separator}🌿 ${YELLOW}${gitBranch}${separator}📊 ${GREEN}${contextUsage}${separator}${RED}▼ ${inputTokens}${separator}${BLUE}▲ ${outputTokens}${separator}💰 ${YELLOW}${totalCost}${RESET}`);
