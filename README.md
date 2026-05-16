# 🇷🇺 MarkText — Русский языковой пакет

> Неофициальная русификация редактора [MarkText](https://github.com/marktext/marktext).  
> Unofficial Russian localization for the MarkText markdown editor.



---

## ⚠️ Важно перед установкой

- Это **неофициальный** мод. Он не связан с командой MarkText.
- Скрипт автоматически создаёт **резервную копию** оригинального файла (`app.asar.backup`). Вы всегда можете откатиться.
- После **обновления MarkText** русификацию нужно применить заново.
- Протестировано на MarkText версии **0.17.x**.

---

## 🖥️ Установка на Windows

### Требования

- [Node.js](https://nodejs.org) (LTS версия)
- MarkText установлен стандартным образом

### Вариант А — PowerShell

1. **Скачайте этот репозиторий** как ZIP (кнопка `Code → Download ZIP`) и распакуйте, или клонируйте:
   
   ```
   git clone https://github.com/vidrimers/marktext-russian-language-pack.git
   ```

2. **Откройте PowerShell** (Win+X → Windows PowerShell)

3. **Перейдите в папку** с репозиторием:
   
   ```powershell
   cd C:\путь\до\marktext-russian-language-pack
   ```

4. **Запустите скрипт установки:**
   
   PowerShell 7+ (`pwsh`):
   
   ```powershell
   pwsh -ExecutionPolicy Bypass -File install.ps1
   ```
   
   PowerShell 5 (встроенный в Windows):
   
   ```powershell
   powershell -ExecutionPolicy Bypass -File install.ps1
   ```
   
   > ⚠️ В PowerShell 5 возможны кракозябры в выводе — это визуальный баг, на работу скрипта не влияет. Для корректного отображения используйте PowerShell 7 (`pwsh`).

5. **Запустите MarkText** — интерфейс будет на русском.

### Вариант Б — Git Bash

Если у вас установлен [Git for Windows](https://git-scm.com/download/win), можно использовать Git Bash — это удобнее для тех, кто привык к bash-командам.

1. **Клонируйте репозиторий** (или распакуйте скачанный ZIP):
   
   ```bash
   git clone https://github.com/vidrimers/marktext-russian-language-pack.git
   cd marktext-russian-language-pack
   ```

2. **Запустите скрипт установки:**
   
   ```bash
   chmod +x install.sh
   ./install.sh
   ```

> **Примечание:** Git Bash использует Unix-пути, поэтому путь к MarkText будет выглядеть как  
> `$LOCALAPPDATA/Programs/MarkText/resources/` — скрипт находит его автоматически.

---

## 🐧 Установка на Linux

### Требования

- [Node.js](https://nodejs.org) (LTS версия)
- MarkText установлен

### Шаги

1. **Клонируйте репозиторий:**
   
   ```bash
   git clone https://github.com/vidrimers/marktext-russian-language-pack.git
   cd marktext-russian-language-pack
   ```

2. **Дайте права на выполнение и запустите:**
   
   ```bash
   chmod +x install.sh
   ./install.sh
   ```

3. **Если MarkText установлен в нестандартное место**, укажите путь вручную:
   
   ```bash
   MARKTEXT_PATH=/путь/до/resources ./install.sh
   ```

4. **Запустите MarkText.**

---

## 🍎 Установка на macOS

1. **Клонируйте репозиторий:**
   
   ```bash
   git clone https://github.com/vidrimers/marktext-russian-language-pack.git
   cd marktext-russian-language-pack
   ```

2. **Запустите скрипт:**
   
   ```bash
   chmod +x install.sh
   ./install.sh
   ```

> **Примечание для macOS:** если Gatekeeper заблокирует запуск MarkText после изменения, выполните:
> 
> ```bash
> xattr -cr /Applications/MarkText.app
> ```

---

## ↩️ Восстановление оригинала (откат)

Если хотите вернуть английский интерфейс:

**Windows (PowerShell 7+):**

```powershell
pwsh -ExecutionPolicy Bypass -File uninstall.ps1
```

**Windows (PowerShell 5):**

```powershell
powershell -ExecutionPolicy Bypass -File uninstall.ps1
```

**Windows (Git Bash):**

```bash
./uninstall.sh
```

**Linux/macOS:**

```bash
./uninstall.sh
```

---

## 🔧 Ручная установка (если скрипт не работает)

1. Установите инструмент `asar`:
   
   ```bash
   npm install -g @electron/asar
   ```

2. Перейдите в папку с ресурсами MarkText:
   
   - **Windows:** `%LOCALAPPDATA%\Programs\MarkText\resources\`
   - **Linux:** `/opt/marktext/resources/`
   - **macOS:** `/Applications/MarkText.app/Contents/Resources/`

3. Создайте резервную копию:
   
   ```bash
   cp app.asar app.asar.backup
   ```

4. Распакуйте архив:
   
   ```bash
   asar extract app.asar app_unpacked
   ```

5. Скопируйте переведённые файлы из папки `translated/` в `app_unpacked/dist/electron/`

6. Упакуйте обратно:
   
   ```bash
   asar pack app_unpacked app.asar
   ```

7. Удалите временную папку `app_unpacked` и запустите MarkText.

---

## ❓ Частые вопросы

**Q: После обновления MarkText перевод исчез**  
A: Просто запустите скрипт установки снова.

**Q: MarkText не запускается после установки**  
A: Запустите `uninstall.ps1` (Windows) или `uninstall.sh` (Linux/macOS) — это восстановит оригинальный файл.

**Q: Node.js не найден**  
A: Скачайте и установите LTS версию с [nodejs.org](https://nodejs.org), затем перезапустите терминал.

**Q: На Linux скрипт не может найти MarkText**  
A: Используйте переменную окружения: `MARKTEXT_PATH=/ваш/путь/resources ./install.sh`

---

## 🤝 Участие в проекте

Нашли непереведённую строку или хотите улучшить перевод?

1. Форкните репозиторий
2. Внесите изменения в файлы в папке `translated/`
3. Создайте Pull Request

---

## 📄 Лицензия

Скрипты установки распространяются под лицензией MIT.  
Переведённые файлы основаны на исходном коде MarkText (MIT License).

---

*Сделано с ❤️ для русскоязычного сообщества MarkText*
