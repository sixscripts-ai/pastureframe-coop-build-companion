import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const REPORTS_DIR = path.join(REPO_ROOT, 'reports');
const REPORT_PATH = path.join(REPORTS_DIR, 'coop_consistency_report.md');
fs.mkdirSync(REPORTS_DIR, { recursive: true });

const rules = [
  { pattern: /(54|72)\s*(in|inch|inches)\s*lower\s*run/i, issue: 'Incorrect lower run height found', severity: 'High', correction: 'Use 48 in lower run height as the final product spec.' },
  { pattern: /\b(six|6)\s*(4x4\s*)?posts\b/i, issue: 'Incorrect post count found', severity: 'High', correction: 'Use nine 4x4 posts as the final product spec.' },
  { pattern: /\bcaster\s*wheels?\b/i, issue: 'Incorrect mobility system found', severity: 'High', correction: 'Use skids + axle-mounted pneumatic wheels + tow tongue.' },
  { pattern: /\bpredator-proof\b/i, issue: 'Overclaim: predator-proof', severity: 'Critical', correction: 'Use predator-resistant instead.' },
  { pattern: /\bguaranteed safe\b/i, issue: 'Overclaim: guaranteed safe', severity: 'Critical', correction: 'Remove guarantee language.' },
  { pattern: /\b(1[3-9]|[2-9]\d+)\s*(hens|layers)\b/i, issue: 'Layer capacity exceeds 12', severity: 'Medium', correction: 'Use about 10-12 hens unless a higher number is clearly labeled theoretical.' },
  { pattern: /\b(4[6-9]|[5-9]\d+|\d{3,})\s*(broilers|meat birds)\b/i, issue: 'Broiler capacity exceeds 45', severity: 'Medium', correction: 'Use about 30-45 broilers unless a higher number is clearly labeled theoretical.' }
];

function isNegatedDisclaimer(line) {
  const l = line.toLowerCase();
  return (
    l.includes('not engineered') ||
    l.includes('not stamped') ||
    l.includes('not code-approved') ||
    l.includes('no engineered') ||
    l.includes('no stamped') ||
    l.includes('no code-approved') ||
    l.includes('do not claim') ||
    l.includes('never claim') ||
    l.includes('never ') ||
    l.includes('claiming ') ||
    l.includes('claim unless') ||
    l.includes('claim exists') ||
    l.includes('without proof') ||
    l.includes('unless real proof')
  );
}

function scanFile(filePath, issues) {
  if (filePath.includes('node_modules') || filePath.includes('dist') || filePath.includes('.git')) return;
  if (filePath.includes('scripts/scanConsistency')) return;
  if (filePath.includes('src/components/ConsistencyWarnings.tsx')) return;
  if (filePath.includes('reports/coop_consistency_report')) return;
  const ext = path.extname(filePath);
  if (!['.ts', '.tsx', '.md', '.json'].includes(ext)) return;

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const rel = path.relative(REPO_ROOT, filePath);

  lines.forEach((lineText, lineIndex) => {
    for (const rule of rules) {
      if (rule.pattern.test(lineText)) {
        if ((rule.issue.includes('Overclaim') || lineText.match(/engineered|stamped|code-approved|field-tested|prototype-built/i)) && isNegatedDisclaimer(lineText)) {
          continue;
        }
        issues.push({ file: rel, line: lineIndex + 1, issue: rule.issue, severity: rule.severity, correction: rule.correction });
      }
    }

    // Positive, risky proof claims are only allowed if proof assets exist. Negative disclaimers are allowed.
    if (/\b(engineered|stamped|code-approved|field-tested|prototype-built)\b/i.test(lineText) && !isNegatedDisclaimer(lineText)) {
      issues.push({ file: rel, line: lineIndex + 1, issue: 'Unverified proof/approval claim found', severity: 'Critical', correction: 'Remove unless real proof exists and claim is accurate.' });
    }
  });

  const listingLike = /listing|storyboard|manuscript|etsy/i.test(rel);
  const sourceData = /src\/data\//.test(rel) || /README|\.md$/.test(rel);
  if (listingLike && sourceData) {
    if (!/digital\s*(diy\s*)?plans|digital\s*download/i.test(content) || !/no\s*physical\s*coop\s*(will\s*be\s*|is\s*)?shipped/i.test(content)) {
      issues.push({ file: rel, line: 1, issue: "Missing digital-plan/no-physical-coop disclosure", severity: 'Critical', correction: "Add clear 'digital plans only' and 'no physical coop shipped' text." });
    }
  }
}

function scanDirectory(dir, issues) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (!['node_modules', '.git', 'dist', 'assets'].includes(name)) scanDirectory(full, issues);
    } else {
      scanFile(full, issues);
    }
  }
}

const issues = [];
scanDirectory(REPO_ROOT, issues);
let out = '# Coop Consistency Report\n\n';
out += `*Generated on: ${new Date().toISOString()}*\n\n`;
if (!issues.length) {
  out += '**All clear. No consistency issues found.**\n';
} else {
  out += '| File | Line | Issue | Severity | Recommended Correction |\n|---|---:|---|---|---|\n';
  for (const issue of issues) {
    out += `| \`${issue.file}\` | ${issue.line} | ${issue.issue} | **${issue.severity}** | ${issue.correction} |\n`;
  }
}
fs.writeFileSync(REPORT_PATH, out);
console.log(`Scan complete. Report generated at ${REPORT_PATH}`);
