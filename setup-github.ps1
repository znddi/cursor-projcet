# GitHub 저장소 생성 및 푸시 스크립트
# 사용법: .\setup-github.ps1 -Token "your_personal_access_token"

param(
    [Parameter(Mandatory=$true)]
    [string]$Token
)

$repoName = "cursor-project"
$username = "znddi"
$isPrivate = $true

Write-Host "GitHub 저장소 생성 중..." -ForegroundColor Yellow

# GitHub API를 사용하여 저장소 생성
$headers = @{
    "Authorization" = "token $Token"
    "Accept" = "application/vnd.github.v3+json"
}

$body = @{
    name = $repoName
    private = $isPrivate
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json"
    Write-Host "저장소가 성공적으로 생성되었습니다!" -ForegroundColor Green
    Write-Host "URL: $($response.html_url)" -ForegroundColor Cyan
} catch {
    if ($_.Exception.Response.StatusCode -eq 422) {
        Write-Host "저장소가 이미 존재합니다. 계속 진행합니다..." -ForegroundColor Yellow
    } else {
        Write-Host "오류 발생: $_" -ForegroundColor Red
        exit 1
    }
}

# 원격 저장소 설정
Write-Host "원격 저장소 설정 중..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin "https://${Token}@github.com/${username}/${repoName}.git"

# 푸시
Write-Host "코드 푸시 중..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "성공적으로 푸시되었습니다!" -ForegroundColor Green
} else {
    Write-Host "푸시 중 오류가 발생했습니다." -ForegroundColor Red
}

