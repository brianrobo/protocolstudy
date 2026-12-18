# tile figure captures, 8 per sheet: powershell -File _work/neteng/tile.ps1 <dir> [f|d]
param([string]$dir,[string]$pre='f',[string]$pat='')
Add-Type -AssemblyName System.Drawing
$files=@(Get-ChildItem $dir -Filter $(if($pat){$pat}else{$pre+'??.png'}) | Sort-Object Name); $cw=780; $ch=400; $n=0
for($s=0;$s -lt $files.Count;$s+=8){$grp=$files[$s..([math]::Min($s+7,$files.Count-1))]
$o=New-Object Drawing.Bitmap ($cw*2),($ch*4);$g=[Drawing.Graphics]::FromImage($o);$g.Clear([Drawing.Color]::Gray);$i=0
foreach($f in $grp){$a=[Drawing.Image]::FromFile($f.FullName);$k=[math]::Min(1,[math]::Min($cw/$a.Width,$ch/$a.Height));$g.DrawImage($a,[int](($i%2)*$cw),[int]([math]::Floor($i/2)*$ch),[int]($a.Width*$k),[int]($a.Height*$k));$a.Dispose();$i++}
$p=Join-Path $dir ('sheet'+$pre+$n+'.png');$o.Save($p);$g.Dispose();$o.Dispose();$n++;$p}
