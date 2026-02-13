const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const convertPfxToPem = () => {
  try {
    const pfxPath = path.resolve('localhost.pfx');
    const certPath = path.resolve('localhost.crt');
    const keyPath = path.resolve('localhost.key');

    const powershellCmd = `
$pfxPath = "${pfxPath}"
$certPath = "${certPath}"
$keyPath = "${keyPath}"
$password = ConvertTo-SecureString -String "temp" -Force -AsPlainText
$pfx = New-Object System.Security.Cryptography.X509Certificates.X509Certificate2($pfxPath, $password)

# Export certificate
$certBytes = $pfx.Export([System.Security.Cryptography.X509Certificates.X509ContentType]::Cert)
$cert = "-----BEGIN CERTIFICATE-----\`n" + [System.Convert]::ToBase64String($certBytes, [System.Base64FormattingOptions]::InsertLineBreaks) + "\`n-----END CERTIFICATE-----"
[System.IO.File]::WriteAllText($certPath, $cert)

# Export private key  
$keyBytes = $pfx.PrivateKey.ExportRSAPrivateKey()
$key = "-----BEGIN RSA PRIVATE KEY-----\`n" + [System.Convert]::ToBase64String($keyBytes, [System.Base64FormattingOptions]::InsertLineBreaks) + "\`n-----END RSA PRIVATE KEY-----"
[System.IO.File]::WriteAllText($keyPath, $key)

Write-Host "Certificates generated successfully"
    `;

    execSync(`powershell.exe -Command "${powershellCmd}"`, {
      stdio: 'inherit',
      cwd: process.cwd()
    });

    console.log('✓ Certificates are ready!');
    console.log('  - localhost.crt');
    console.log('  - localhost.key');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

convertPfxToPem();
