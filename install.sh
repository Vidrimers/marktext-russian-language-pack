#!/bin/bash
set -e

GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; CYAN='\033[0;36m'; NC='\033[0m'

spinner() {
    local pid=$1 msg=$2 frames='⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏' i=0
    while kill -0 "$pid" 2>/dev/null; do
        printf "\r${YELLOW}[${frames:$i:1}] %s${NC}" "$msg"
        i=$(( (i+1) % ${#frames} )); sleep 0.1
    done
    printf "\r\033[K"
}

ok()  { echo -e "${GREEN}[✓]${NC} $1"; }
err() { echo -e "${RED}[✗] $1${NC}"; exit 1; }

echo ""
echo -e "${CYAN}========================================\n  MarkText - Установка русского языка\n========================================${NC}\n"

if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
    UNIX_APPDATA="${LOCALAPPDATA//\\//}"
    UNIX_APPDATA="${UNIX_APPDATA//C:/\/c}"
    RESOURCES_PATH="$UNIX_APPDATA/Programs/MarkText/resources"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    RESOURCES_PATH="/Applications/MarkText.app/Contents/Resources"
else
    if [ -d "/opt/marktext/resources" ]; then RESOURCES_PATH="/opt/marktext/resources"
    elif [ -d "$HOME/.local/lib/marktext/resources" ]; then RESOURCES_PATH="$HOME/.local/lib/marktext/resources"
    elif [ -d "/usr/lib/marktext/resources" ]; then RESOURCES_PATH="/usr/lib/marktext/resources"
    else err "Папка MarkText не найдена. Укажите путь: MARKTEXT_PATH=/path/to/resources ./install.sh"; fi
fi

[ -n "$MARKTEXT_PATH" ] && RESOURCES_PATH="$MARKTEXT_PATH"
[ -d "$RESOURCES_PATH" ] || err "Папка не существует: $RESOURCES_PATH"
ok "Найден MarkText: $RESOURCES_PATH"

command -v node &>/dev/null || err "Node.js не найден. Установите с https://nodejs.org"
ok "Node.js $(node --version)"

if ! npx asar --version &>/dev/null 2>&1; then
    npm install -g @electron/asar &>/dev/null & spinner $! "Устанавливаю @electron/asar..."; wait $!
    ok "asar установлен."
else
    ok "asar уже установлен."
fi

ASAR_FILE="$RESOURCES_PATH/app.asar"
BACKUP_FILE="$RESOURCES_PATH/app.asar.backup"
[ -f "$ASAR_FILE" ] || err "Файл app.asar не найден: $ASAR_FILE"

if [ ! -f "$BACKUP_FILE" ]; then
    cp "$ASAR_FILE" "$BACKUP_FILE"; ok "Резервная копия создана."
else
    ok "Резервная копия уже существует, пропускаю."
fi

UNPACK_DIR="$RESOURCES_PATH/app_unpacked"
rm -rf "$UNPACK_DIR"
npx asar extract "$ASAR_FILE" "$UNPACK_DIR" &>/dev/null & spinner $! "Распаковываю app.asar..."; wait $!
ok "Распаковано."

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TRANSLATED_DIR="$SCRIPT_DIR/translated"
[ -d "$TRANSLATED_DIR" ] || err "Папка translated/ не найдена."

[ -f "$TRANSLATED_DIR/main.js" ] && cp "$TRANSLATED_DIR/main.js" "$UNPACK_DIR/dist/electron/main.js" && ok "main.js заменён."
[ -f "$TRANSLATED_DIR/renderer.js" ] && cp "$TRANSLATED_DIR/renderer.js" "$UNPACK_DIR/dist/electron/renderer.js" && ok "renderer.js заменён."

npx asar pack "$UNPACK_DIR" "$ASAR_FILE" &>/dev/null & spinner $! "Упаковываю app.asar..."; wait $!
ok "app.asar обновлён!"

rm -rf "$UNPACK_DIR"
ok "Временные файлы удалены."

echo -e "\n${GREEN}========================================\n  Готово! Запустите MarkText.\n========================================${NC}\n"
