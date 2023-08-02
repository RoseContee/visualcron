param
(
    $CurrentFolder = (Get-Item -Path ".\").FullName,
    $Source = $CurrentFolder + "\build\static",
    $Filter = "main.*",
    $LocalBuildSettings = ".\build.local.json",
    $VisualCronRepoProperty = "VisualCronRepo",
    $VisualCronRepoChildPath = "VisualCron - Addons\VisualCronWebClient\VisualCronWebClient.MVC\VisualCronWebClient\Scripts\workflow"
)

if (!(Test-Path -Path $LocalBuildSettings -PathType Leaf)) {
    throw "Path to VisualCron local root folder must be set in '$VisualCronRepoProperty' property in file '$LocalBuildSettings', e.g.: { ""$VisualCronRepoProperty"": ""d:\\VisualCron"" }"
}

$localBuildSettingsJson = Get-Content $LocalBuildSettings -Raw | ConvertFrom-Json
$VisualCronRepo = $localBuildSettingsJson.$VisualCronRepoProperty
$Destination = (Join-Path -Path $VisualCronRepo -ChildPath $VisualCronRepoChildPath)

$ErrorActionPreference = "Stop"
npm run build
$Files = `
    Get-ChildItem -Path $Source -Recurse `
    | Where-Object -Property Name -Like -Value $Filter

for ($i=0;$i -lt $Files.Count;$i++ )
{
    $ext = $Files[$i].Extension
    $path = $Files[$i].Directory.Name
    $newName = ""    
    if ($ext.Contains($path)){
        $newName = '{0}{1}' -f "main",$ext
    }
    elseif ($Files[$i].Name.Contains("LICENSE")) {
        $newName = '{0}.{1}.LICENSE{2}' -f "main",$path,$ext
    }
    else {
        $newName = '{0}.{1}{2}' -f "main",$path,$ext
    }
    $newPath = Join-Path -Path $Destination -ChildPath $newName
    try
    {
        Copy-Item -Path $($Files[$i].FullName) -Destination $newPath -force
    }
    catch
    {
        $_.Exception.Message
        throw "Error copying file from '$($Files[$i].FullName)' to '$newPath'"
    }
    $newName+" => Done"
}
