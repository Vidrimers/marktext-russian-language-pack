#!/bin/bash
# MarkText Russian Language Pack - Восстановление оригинала (Linux/macOS)

echo ""
echo "========================================"
echo "  MarkText - Восстановление оригинала"
echo "========================================"
echo ""

if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
    UNIX_APPDATA="${LOCALAPPDATA//\\//}"
    UNIX_APPDATA="${UNIX_APPDATA//C:/\/c}"
    RESOURCES_PATH="$UNIX_APPDATA/Programs/MarkText/resources"
elif [[ "$OSTYPE" == "darwin"* ]]; then
    RESOURCES_PATH="/Applications/MarkText.app/Contents/Resources"
elif [ -d "/opt/marktext/resources" ]; then
    RESOURCES_PATH="/opt/marktext/resources"
else
    RESOURCES_PATH="$HOME/.local/lib/marktext/resources"
fi

[ -n "$MARKTEXT_PATH" ] && RESOURCES_PATH="$MARKTEXT_PATH"

BACKUP_FILE="$RESOURCES_PATH/app.asar.backup"
ASAR_FILE="$RESOURCES_PATH/app.asar"

if [ ! -f "$BACKUP_FILE" ]; then
    echo "[ОШИБКА] Резервная копия не найдена: $BACKUP_FILE"
    exit 1
fi

cp "$BACKUP_FILE" "$ASAR_FILE"
echo "[OK] Оригинальный app.asar восстановлен."
echo "Запустите MarkText."
echo ""
