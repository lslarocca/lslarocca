# Security Audit: lslarocca/lslarocca

## Summary
Portfolio site built with Next.js 16 + React 19 + Tailwind v4 + MDX. Static export deployment model. Audit conducted 2026-12-06.

## Critical Vulnerabilities (High Severity)

### 1. MDX Server-Side Rendering (next-mdx-remote 5.0.0)
- **Issue**: Arbitrary code execution in server-side rendering of untrusted MDX content (GHSA-g4xw-jxrg-5f6m)
- **Risk**: If malicious .mdx content is added to `content/cases/`, it could execute arbitrary code during build
- **Context**: Content comes from local files, but vulnerability exists in parsing/rendering pipeline
- **Fix**: Upgrade to `next-mdx-remote@6.0.0` (breaking change)

### 2. Zod Memory Exhaustion (zod 3.24.1)
- **Issue**: Memory exhaustion while validating oversized constrained collections (GHSA-mrhx-c7xc-m3w5)
- **Risk**: Potential build failures or DoS conditions
- **Fix**: Upgrade to `zod@4.6.7` (breaking change)

## Moderate Findings

### 1. Zod Version Vulnerability
- Current `zod 3.24.1` is vulnerable. Fix requires upgrade to `4.6.7`.

### 1.1 MDX Content Risk
- MDX content is rendered via `next-mdx-remote` with custom components
- No `dangerouslySetInnerHTML` or `eval` usage found
- Components are class-based with proper sanitization
- Risk only exists if vulnerability remains unpatched

## Mitigations & Recommendations

### Immediate Actions
- `npm install next-mdx-remote@6.0.0 zod@4.6.7`
- Update `package-lock.json` and commit changes
- Run `npm audit fix --force`
- Verify no breaking changes affect site functionality

### Preventive Measures
- Add `npm audit` step to CI pipeline
- Document MDX security model in README
- Consider pre-commit hooks for secret detection
- Maintain dependency update schedule

### Deployment Security
- Static export model is secure (no secrets in deployment pipeline)
- Caddy configuration on VPS is secure with `try_files` for trailing slashes
- No SSH keys or deployment secrets in repository

## Audit Notes
- All `.env` files properly ignored in `.gitignore`
- No hardcoded secrets in codebase
- GitHub Actions workflow is secure (uses public actions, no secrets exposed)
- Node 22 is specified in workflow - compatible with current codebase
- Git history shows removal of old Surge deployment workflow with secrets references
- No evidence of secrets leaked in public history

## Conclusion
The repository is ready for secure deployment after dependency upgrades. The architecture follows best practices with proper separation of concerns and no hardcoded secrets. Critical vulnerabilities are fixable with dependency upgrades.