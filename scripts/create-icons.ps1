Add-Type -AssemblyName System.Drawing

$outputDirectory = Join-Path $PSScriptRoot '..\public\icons'
$sourcePath = Join-Path $outputDirectory 'app-icon-original.png'
$source = [System.Drawing.Image]::FromFile($sourcePath)

try {
  foreach ($size in @(180, 192, 512)) {
    $bitmap = [System.Drawing.Bitmap]::new($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

    if ($size -eq 180) {
      $graphics.Clear([System.Drawing.Color]::FromArgb(34, 172, 255))
    } else {
      $graphics.Clear([System.Drawing.Color]::Transparent)
    }

    $graphics.DrawImage($source, [System.Drawing.Rectangle]::new(0, 0, $size, $size))
    $bitmap.Save((Join-Path $outputDirectory "icon-$size.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $bitmap.Dispose()
  }

  $size = 512
  $bitmap = [System.Drawing.Bitmap]::new($size, $size)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.Clear([System.Drawing.Color]::FromArgb(34, 172, 255))
  $inset = 64
  $graphics.DrawImage($source, [System.Drawing.Rectangle]::new($inset, $inset, $size - 2 * $inset, $size - 2 * $inset))
  $bitmap.Save((Join-Path $outputDirectory 'icon-512-maskable.png'), [System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose()
  $bitmap.Dispose()
} finally {
  $source.Dispose()
}
