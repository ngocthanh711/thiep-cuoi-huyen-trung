@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist assets\images mkdir assets\images
if not exist assets\music mkdir assets\music
echo Dang tai anh cuoi (ban nen, ~1800px) ve assets\images ...
curl.exe -sSL -o "assets\images\photo-01.jpg" "https://lh3.googleusercontent.com/d/1QH4LpMWZ5tCVVBP3Dzh6aQhEn9xikwk8=w1800" && echo   - photo-01.jpg
curl.exe -sSL -o "assets\images\photo-02.jpg" "https://lh3.googleusercontent.com/d/1S1MLnDk4vMfc9NWgtmCKIhEZPTafywKa=w1800" && echo   - photo-02.jpg
curl.exe -sSL -o "assets\images\photo-03.jpg" "https://lh3.googleusercontent.com/d/132nxV5gUayqpVOKJiGdP5nEb_rF3K9KW=w1800" && echo   - photo-03.jpg
curl.exe -sSL -o "assets\images\album-1529.jpg" "https://lh3.googleusercontent.com/d/1MVsERqv85dEn6HCnGvigG5D9luH0Eapn=w1800" && echo   - album-1529.jpg
curl.exe -sSL -o "assets\images\photo-05.jpg" "https://lh3.googleusercontent.com/d/1xCHYi2tG7I9Kk5_yuFkzKC4QwC2OPdiX=w1800" && echo   - photo-05.jpg
curl.exe -sSL -o "assets\images\album-1505.jpg" "https://lh3.googleusercontent.com/d/1sat3Sw9mXUW5zISozi77cj4ZV4Xn2B3L=w1800" && echo   - album-1505.jpg
curl.exe -sSL -o "assets\images\photo-07.jpg" "https://lh3.googleusercontent.com/d/1cCoLEyNhB1VIZTKbPaOfGdxP_uWwYgQA=w1800" && echo   - photo-07.jpg
curl.exe -sSL -o "assets\images\album-1599.jpg" "https://lh3.googleusercontent.com/d/1dAGhWn5X2qVCQgCx-TWsaQGh8M8jeUqC=w1800" && echo   - album-1599.jpg
curl.exe -sSL -o "assets\images\photo-09.jpg" "https://lh3.googleusercontent.com/d/1ZvuUM2igMMeJUhuH4XKUbGREf6Ua1Mrw=w1800" && echo   - photo-09.jpg
curl.exe -sSL -o "assets\images\photo-10.jpg" "https://lh3.googleusercontent.com/d/1-hA34uLGIJdmaFlawaYZCDx8GA9AvDIu=w1800" && echo   - photo-10.jpg
curl.exe -sSL -o "assets\images\groom.jpg" "https://lh3.googleusercontent.com/d/1oyz7QRdLPURyqsikZ23S28_x5C6kvF9F=w1800" && echo   - groom.jpg
echo Dang tai nhac nen ...
curl.exe -sSL -o "assets\music\song.mp3" "https://cdn.ewedding.pro/defaults/sounds/i_do.mp3" && echo   - song.mp3
echo.
echo Xong!
pause
