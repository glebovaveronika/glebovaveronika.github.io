#!/usr/bin/env bash
# First publication from the extracted archive. Never run from CI.
set -euo pipefail
cd "$(dirname "$0")/.."
owner=glebovaveronika
repo="$owner/$owner.github.io"
remote="https://github.com/$repo.git"
fail() { printf '%s\n' "$1" >&2; exit 1; }

command -v gh >/dev/null || fail "Установите GitHub CLI командой brew install gh"
command -v git >/dev/null || fail "Установите Git командой xcode-select --install"
export GH_HOST=github.com
[[ "$(gh api user --jq .login)" == "$owner" ]] || fail "Нужен вход в GitHub CLI под $owner. См. README.md."
[[ -f .github/workflows/pages.yml && -f package-lock.json ]] || fail "Распакуйте архив полностью."
if [[ ! -d .git ]]; then
  git init -b main
fi
[[ "$(git branch --show-current)" == main ]] || fail "Ожидается ветка main."
if git remote get-url origin >/dev/null 2>&1; then
  [[ "$(git remote get-url --push origin)" == "$remote" ]] || fail "У origin другой адрес. Публикация остановлена."
else
  git remote add origin "$remote"
fi
if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git config --local user.name 'Veronika Glebova'
  git config --local user.email "$(gh api user --jq .id)+$owner@users.noreply.github.com"
  git add .github .gitignore .nvmrc .prettierrc README.md src scripts tests assets public next.config.ts tsconfig.json package.json package-lock.json
  git commit -m 'Publish bilingual portfolio and CV'
else
  [[ -z "$(git status --porcelain)" ]] || fail "Есть несохранённые в Git изменения. Сначала сделайте коммит."
fi

if ! gh api "repos/$repo" --silent 2>/dev/null; then
  gh repo create "$repo" --public
fi
[[ "$(gh api "repos/$repo" --jq .visibility)" == public ]] || fail "Проверьте видимость репозитория в GitHub."
pages="repos/$repo/pages"
mode=$(gh api "$pages" --jq .build_type 2>/dev/null) || mode=""
if [[ -z "$mode" ]]; then
  gh api --method POST "$pages" -f build_type=workflow --silent || true
elif [[ "$mode" != workflow ]]; then
  fail "В Settings → Pages выберите GitHub Actions и повторите команду."
fi
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -u origin main
if [[ "$(gh api "$pages" --jq .build_type 2>/dev/null || true)" != workflow ]]; then
  gh api --method POST "$pages" -f build_type=workflow --silent || fail "Код отправлен. В Settings → Pages выберите GitHub Actions, затем Actions → Portfolio → Run workflow."
fi
printf 'Проверьте сборку в https://github.com/%s/actions\nПосле успешного деплоя откройте https://%s.github.io/\n' "$repo" "$owner"
