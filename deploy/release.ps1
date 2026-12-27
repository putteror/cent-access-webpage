param(
    [string]$DockerHubUser = $(if ($env:DOCKERHUB_USER) { $env:DOCKERHUB_USER } else { "putteror" }),
    [string]$ImageName = $(if ($env:IMAGE_NAME) { $env:IMAGE_NAME } else { "centaccess-webpage" }),
    [string]$Version = $(if ($env:VERSION) { $env:VERSION } else { "latest" }),
    [string]$Platform = $(if ($env:PLATFORM) { $env:PLATFORM } else { "linux/amd64" })
)

$ErrorActionPreference = "Stop"

$FullImage = "$DockerHubUser/$ImageName"
$GitSha = (git rev-parse --short HEAD 2>$null)
if (-not $GitSha) { $GitSha = "nogit" }

Write-Host "==> Building & pushing Docker image: $FullImage" -ForegroundColor Cyan
Write-Host "    Version  : $Version"
Write-Host "    Git SHA  : $GitSha"
Write-Host "    Platform : $Platform"

docker info *> $null
if ($LASTEXITCODE -ne 0) {
    Write-Error "Docker is not running. Please start Docker Desktop first."
    exit 1
}

$Tags = @(
    "-t", "${FullImage}:${Version}",
    "-t", "${FullImage}:sha-${GitSha}"
)
if ($Version -ne "latest") {
    $Tags += @("-t", "${FullImage}:latest")
}

docker buildx build --platform $Platform -f Dockerfile @Tags --push .
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

Write-Host "==> Release complete!" -ForegroundColor Green
Write-Host "    Pushed: ${FullImage}:${Version}"
Write-Host "    Pushed: ${FullImage}:sha-${GitSha}"
if ($Version -ne "latest") {
    Write-Host "    Pushed: ${FullImage}:latest"
}
