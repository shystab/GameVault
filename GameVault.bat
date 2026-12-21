@echo off
cd /d "%~dp0"
if exist GameVault-Tauri.exe (
 start "" "%~dp0GameVault-Tauri.exe"
) else if exist GameVault.exe (
 start "" "%~dp0GameVault.exe"
) else (
 python tauri_desktop.py
 if errorlevel 1 pause
)
