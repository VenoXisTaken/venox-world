# Stuck On Me guncelleyici: GitHub'daki son surumden yalniz degisen dosyalari bu klasore indirir.
# Baska klasore yazmaz, her dosyayi SHA-256 ile denetler, hepsi inmeden hicbirini degistirmez.
param([string]$Adres = '', [switch]$Kaydet, [switch]$Sessiz)
$ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'
$K = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\'); $G = Join-Path $env:TEMP ('stuckonme-' + [guid]::NewGuid().ToString('N'))
function Yaz($s) { if (-not $Sessiz) { Write-Host $s } }
function Yol($p) { if ($p -notmatch '^[\w][\w .\-/()]*$' -or $p -match '\.\.' ) { throw "Gecersiz dosya adi: $p" }; $t = [IO.Path]::GetFullPath((Join-Path $K ($p -replace '/', '\'))); if (-not $t.StartsWith($K + '\')) { throw "Klasor disi: $p" }; $t }
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  if ($Kaydet) { # "Guncelle" dugmesi bu betigi cagirabilsin: yalniz bu kullanici icin, disaridan deger almaz
    $r = 'HKCU:\Software\Classes\stuckonme'; New-Item -Path "$r\shell\open\command" -Force | Out-Null; Set-ItemProperty $r '(default)' 'URL:Stuck On Me'; Set-ItemProperty $r 'URL Protocol' ''
    Set-ItemProperty "$r\shell\open\command" '(default)' ('powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "{0}\guncelle.ps1" -Sessiz' -f $K) }
  if (-not $Adres) { $Adres = (Get-Content -LiteralPath "$K\guncelle.json" -Raw | ConvertFrom-Json).adres }
  if ($Adres -notmatch '^https://raw\.githubusercontent\.com/[\w.-]+/[\w.-]+/[\w.-]+$' -and $Adres -notmatch '^http://127\.0\.0\.1:\d+/main$') { throw 'Guncelleme adresi ayarli degil.' }
  $w = New-Object Net.WebClient; $w.Encoding = [Text.Encoding]::UTF8; $son = $w.DownloadString("$Adres/son.json?t=$([DateTime]::UtcNow.Ticks)") | ConvertFrom-Json
  if ($son.commit -notmatch '^[0-9a-f]{40}$') { throw 'Surum bilgisi bozuk.' }
  $yerel = 0; try { $yerel = [long](Get-Content -LiteralPath "$K\surum.json" -Raw | ConvertFrom-Json).no } catch {}
  if ([long]$son.no -le $yerel) { Yaz "Zaten en yeni surum: $($son.surum)"; return }
  $kok = $Adres.Substring(0, $Adres.LastIndexOf('/')) + '/' + $son.commit; $L = @($son.dosyalar.PSObject.Properties | ForEach-Object { [pscustomobject]@{ p = $_.Name; h = $_.Value; t = (Yol $_.Name) } }); if (-not ($L.p -contains 'manifest.json')) { throw 'Dosya listesi eksik.' }
  $sha = [Security.Cryptography.SHA256]::Create(); function Oz($f) { $s = [IO.File]::OpenRead($f); try { ([BitConverter]::ToString($sha.ComputeHash($s)) -replace '-', '').ToLower() } finally { $s.Dispose() } }
  $degisen = @($L | Where-Object { -not (Test-Path -LiteralPath $_.t) -or (Oz $_.t) -ne $_.h }); Yaz "$($degisen.Count) dosya indirilecek"; $n = 0
  foreach ($d in $degisen) { $h = Join-Path $G ($d.p -replace '/', '\'); New-Item -ItemType Directory -Force (Split-Path $h) | Out-Null; $u = "$kok/" + (($d.p -split '/' | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/')
    for ($i = 0; ; $i++) { try { $w.DownloadFile($u, $h); if ((Oz $h) -ne $d.h) { throw "Dosya bozuk indi: $($d.p)" }; break } catch { if ($i -ge 3) { throw }; Start-Sleep -Seconds (1 + $i) } }; $n++; if ($n % 10 -eq 0) { Yaz "$n / $($degisen.Count)" } }
  foreach ($d in ($degisen | Sort-Object { $_.p -eq 'surum.json' })) { New-Item -ItemType Directory -Force (Split-Path $d.t) | Out-Null; Copy-Item -LiteralPath (Join-Path $G ($d.p -replace '/', '\')) -Destination $d.t -Force } # surum.json en son: oyun onu gorunce kendini yeniler
  Yaz "Guncellendi: $($son.surum)"
} catch { if ($Sessiz) { try { Add-Type -AssemblyName System.Windows.Forms; [Windows.Forms.MessageBox]::Show("Guncellenemedi. $($_.Exception.Message)", 'Stuck On Me') | Out-Null } catch {} } else { Write-Host "Guncellenemedi. $($_.Exception.Message)" }; exit 1 } finally { if (Test-Path -LiteralPath $G) { Remove-Item -LiteralPath $G -Recurse -Force } }
