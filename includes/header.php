<?php require_once __DIR__ . '/tools-data.php'; ?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($pageTitle) ? htmlspecialchars($pageTitle) . ' - ' : ''; ?>MultiTools - 200+ Free Online Tools</title>
    <meta name="description" content="<?php echo isset($pageDesc) ? htmlspecialchars($pageDesc) : 'Free online tools for everyday tasks: calculators, converters, text tools, developer tools, and more.'; ?>">
    <link rel="stylesheet" href="<?php echo $basePath ?? ''; ?>assets/css/style.css">
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🛠️</text></svg>">
</head>
<body>
    <nav class="navbar">
        <div class="container nav-container">
            <a href="<?php echo $basePath ?? ''; ?>index.php" class="nav-brand">
                <span class="nav-logo">MT</span>
                <span class="nav-title">MultiTools</span>
            </a>
            <div class="nav-actions">
                <button class="theme-toggle" id="themeToggle" title="Toggle dark mode">
                    <span class="theme-icon-light">&#9790;</span>
                    <span class="theme-icon-dark">&#9788;</span>
                </button>
            </div>
        </div>
    </nav>
