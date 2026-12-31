@echo off
rem Double-click: start the server + cloudflared public tunnel, print the addresses, keep showing logs.
chcp 65001 >nul
title Stronghold Protocol: Alliance - server + public tunnel
cd /d "%~dp0.."
call "%~dp0start-windows.bat" --tunnel %*
