# Creates GitHub issues from backlog-issues.json (run once on an empty backlog).
param(
  [string]$Repo = "caeher/caeher-ui-native",
  [string]$JsonPath = "$PSScriptRoot\backlog-issues.json",
  [string]$FilterMilestoneKey = ""
)

$issues = Get-Content -Raw -Encoding UTF8 -Path $JsonPath | ConvertFrom-Json

$milestoneByKey = @{
  "M0" = 1
  "M1" = 2
  "M2" = 3
  "M3" = 4
  "M4" = 5
  "M5" = 6
  "M6" = 7
}

foreach ($item in $issues) {
  if ($FilterMilestoneKey -and $item.milestoneKey -ne $FilterMilestoneKey) {
    continue
  }

  $acceptance = ($item.acceptance | ForEach-Object { "- $_" }) -join "`n"
  $deps = if ($item.deps.Count -eq 0) { "_Ninguna_" } else { ($item.deps | ForEach-Object { "- $_" }) -join "`n" }

  $body = @"
## Objetivo

$($item.objective)

## Referencia web

$($item.webRef)

## Dependencias

$deps

## Criterios de aceptación

$acceptance

## Catálogo

- [ ] Pantalla en `apps/example` (iOS y Android) cuando el componente aplique.
- [ ] Checklist en [docs/accessibility.md](../blob/main/docs/accessibility.md) (cuando exista) o convenciones M0.

---
_Backlog @caeher/ui-native — paridad con [@caeher/ui](https://github.com/caeher/caeher-ui)._
"@

  $tmp = [System.IO.Path]::GetTempFileName()
  Set-Content -Path $tmp -Value $body -Encoding UTF8

  $labelArgs = @()
  foreach ($l in $item.labels) {
    $labelArgs += @("--label", $l)
  }

  $url = gh issue create --repo $Repo --title $item.title --body-file $tmp @labelArgs
  if ($url -match '/issues/(\d+)') {
    $num = $Matches[1]
    $milestoneNum = $milestoneByKey[$item.milestoneKey]
    gh api -X PATCH "repos/$Repo/issues/$num" -f milestone=$milestoneNum | Out-Null
    Write-Host $url
  }

  Remove-Item $tmp
  Start-Sleep -Milliseconds 400
}