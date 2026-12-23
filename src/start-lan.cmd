@echo off
chcp 65001 >nul
cd /d "%~dp0"
setlocal
set "NODE_EXE=node"
node -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)" >nul 2>nul
if not errorlevel 1 goto launch
set "NODE_EXE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%NODE_EXE%" goto launch
echo 多人联调需要 Node.js 24。单人演示可以直接用浏览器打开 dist 文件夹里的 index.html。
pause
exit /b 1
:launch
echo 仅在可信网络中使用。运营入口请保密，别发到群里。
"%NODE_EXE%" server.cjs --lan
pause
