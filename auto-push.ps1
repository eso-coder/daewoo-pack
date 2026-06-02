Write-Host "Fayl kuzatuv boshlandi... (to'xtatish uchun Ctrl+C)" -ForegroundColor Green

$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = "C:\Users\user\Desktop\Daewoo Pack"
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $true
$watcher.Filter = "*.*"

$action = {
    Start-Sleep -Seconds 3
    Set-Location "C:\Users\user\Desktop\Daewoo Pack"
    $changes = git status --porcelain
    if ($changes) {
        Write-Host "O'zgarish topildi! Push qilinmoqda..." -ForegroundColor Yellow
        git add .
        git commit -m "auto: fayl yangilandi $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
        git push
        Write-Host "GitHub yangilandi!" -ForegroundColor Green
    }
}

Register-ObjectEvent $watcher "Changed" -Action $action | Out-Null
Register-ObjectEvent $watcher "Created" -Action $action | Out-Null
Register-ObjectEvent $watcher "Deleted" -Action $action | Out-Null
Register-ObjectEvent $watcher "Renamed" -Action $action | Out-Null

while ($true) { Start-Sleep -Seconds 1 }
