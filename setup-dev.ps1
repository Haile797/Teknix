Write-Host "Setting up development environment..."


if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules"
    Write-Host "Removed node_modules"
}

# Cài lại gói npm
Write-Host "Installing dependencies..."
npm install

Write-Host "Setup complete!"
