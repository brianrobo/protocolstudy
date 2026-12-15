# Split a long screenshot into 2400px-high parts: <name>_p0.png, _p1.png ... (keep this file ASCII-only: PowerShell 5.1 reads BOM-less UTF-8 as ANSI)
param([string]$Png, [int]$Step = 2400)
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($Png)
$base = [System.IO.Path]::ChangeExtension($Png, $null).TrimEnd('.')
$i = 0
while ($i * $Step -lt $img.Height) {
  $h = [Math]::Min($Step, $img.Height - $i * $Step)
  $bmp = New-Object System.Drawing.Bitmap $img.Width, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $img.Width, $h), (New-Object System.Drawing.Rectangle 0, ($i * $Step), $img.Width, $h), [System.Drawing.GraphicsUnit]::Pixel)
  $bmp.Save("${base}_p$i.png"); $g.Dispose(); $bmp.Dispose(); $i++
}
$img.Dispose()
"saved $i parts: ${base}_p*.png"
