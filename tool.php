<?php
$basePath = '';
require_once 'includes/tools-data.php';

$toolSlug = isset($_GET['t']) ? trim($_GET['t']) : '';

if (empty($toolSlug) || !isset($toolsBySlug[$toolSlug])) {
    header('Location: index.php');
    exit;
}

$currentTool = $toolsBySlug[$toolSlug];
$currentCategory = $categories[$currentTool['category']] ?? null;
$pageTitle = $currentTool['name'];
$pageDesc = $currentTool['desc'];

require_once 'includes/header.php';
?>

    <div class="tool-header">
        <div class="container">
            <div class="breadcrumb">
                <a href="index.php">Home</a> &raquo;
                <a href="index.php#cat-<?php echo htmlspecialchars($currentTool['category']); ?>"><?php echo htmlspecialchars($currentCategory['name'] ?? ''); ?></a> &raquo;
                <span><?php echo htmlspecialchars($currentTool['name']); ?></span>
            </div>
            <h1 class="tool-page-title"><?php echo htmlspecialchars($currentTool['name']); ?></h1>
            <p class="tool-page-desc"><?php echo htmlspecialchars($currentTool['desc']); ?></p>
        </div>
    </div>

    <main class="main-content">
        <div class="container">
            <div class="tool-container" id="toolContainer">
                <div class="tool-loading">Loading tool...</div>
            </div>
        </div>
    </main>

    <section class="related-tools">
        <div class="container">
            <h2>Related Tools</h2>
            <div class="tools-grid">
                <?php
                $related = array_filter($tools, function($t) use ($currentTool) {
                    return $t['category'] === $currentTool['category'] && $t['slug'] !== $currentTool['slug'];
                });
                $related = array_slice($related, 0, 6);
                foreach ($related as $tool):
                ?>
                <a href="tool.php?t=<?php echo urlencode($tool['slug']); ?>" class="tool-card" data-cat="<?php echo $tool['category']; ?>">
                    <h3 class="tool-name"><?php echo htmlspecialchars($tool['name']); ?></h3>
                    <p class="tool-desc"><?php echo htmlspecialchars($tool['desc']); ?></p>
                </a>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

<?php require_once 'includes/footer.php'; ?>
