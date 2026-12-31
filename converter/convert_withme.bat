@echo off
chcp 65001 >nul
setlocal EnableExtensions
rem ============================================================
rem  위드미 .mdw -> withme_data.json 변환기 (윈도우용)
rem  * .mdw 파일을 이 배치 파일 위로 끌어다 놓으면 바로 변환합니다.
rem  * 그냥 더블클릭하면 파일 선택 창이 열립니다.
rem ============================================================
set "SCRIPT=%~dp0withme_mdw_to_json.py"
set "TARGET=%~1"
if not defined TARGET (
  for /f "usebackq delims=" %%F in (`powershell -NoProfile -STA -Command "Add-Type -AssemblyName System.Windows.Forms; $d = New-Object System.Windows.Forms.OpenFileDialog; $d.Title = 'WithMe backup file'; $d.Filter = 'WithMe backup (*.mdw)|*.mdw|All files (*.*)|*.*'; if ($d.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) { $d.FileName }"`) do set "TARGET=%%F"
)
if not defined TARGET (
  echo.
  echo [!] 파일을 선택하지 않았습니다. .mdw 파일을 이 배치 파일 위로 끌어다 놓으세요.
  echo.
  pause
  exit /b 1
)
if not exist "%TARGET%" (
  echo [!] 파일을 찾을 수 없습니다: "%TARGET%"
  pause
  exit /b 1
)
for %%I in ("%TARGET%") do set "OUT=%%~dpnI_withme_data.json"

where py >nul 2>nul
if not errorlevel 1 (
  py -3 "%SCRIPT%" "%TARGET%" -o "%OUT%"
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo [!] Python 3 이 설치되어 있지 않습니다. https://www.python.org/downloads/ 에서 설치한 뒤 다시 실행하세요.
    pause
    exit /b 1
  )
  python "%SCRIPT%" "%TARGET%" -o "%OUT%"
)
if errorlevel 1 (
  echo.
  echo [!] 변환에 실패했습니다. 위 메시지를 확인하세요.
  pause
  exit /b 1
)
echo.
echo 변환 완료: "%OUT%"
echo 이 파일을 위드미 PWA의 [설정 > 데이터 > withme_data.json 가져오기]에서 선택하세요.
echo (이 파일에는 개인 일기 내용이 들어 있으니 남에게 보내지 마세요.)
echo.
pause
