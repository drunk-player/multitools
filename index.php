<?php
$basePath = '';
$pageTitle = '';
$pageDesc = 'Free online tools for everyday tasks: calculators, converters, text tools, developer tools, and more. 200+ tools in one place.';
require_once 'includes/header.php';
?>

    <section class="hero">
        <div class="container">
            <h1>200+ Free Online Tools</h1>
            <p class="hero-subtitle">Calculators, Converters, Text Tools, Developer Tools &amp; more — all in one place.</p>
            <div class="search-wrapper">
                <input type="text" id="searchInput" class="search-input" placeholder="Search tools... (e.g. calculator, converter, JSON)" autofocus>
                <span class="search-icon">&#128269;</span>
            </div>
            <div class="tool-count" id="toolCount"><?php echo count($tools); ?> tools available</div>
        </div>
    </section>

    <section class="categories-bar">
        <div class="container">
            <div class="categories-scroll" id="categoriesBar">
                <button class="cat-btn active" data-cat="all">All Tools</button>
                <?php foreach ($categories as $catKey => $cat): ?>
                <button class="cat-btn" data-cat="<?php echo $catKey; ?>" style="--cat-color: <?php echo $cat['color']; ?>">
                    <span class="cat-icon"><?php echo $cat['icon']; ?></span> <?php echo $cat['name']; ?>
                </button>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <main class="main-content">
        <div class="container">
            <div class="no-results" id="noResults" style="display:none;">
                <p>No tools found matching your search. Try a different keyword.</p>
            </div>

            <?php foreach ($categories as $catKey => $cat): ?>
            <div class="category-section" data-category="<?php echo $catKey; ?>" id="cat-<?php echo $catKey; ?>">
                <h2 class="category-title" style="--cat-color: <?php echo $cat['color']; ?>">
                    <span class="cat-icon"><?php echo $cat['icon']; ?></span> <?php echo $cat['name']; ?>
                    <span class="cat-count"><?php echo count($toolsByCategory[$catKey] ?? []); ?></span>
                </h2>
                <div class="tools-grid">
                    <?php if (isset($toolsByCategory[$catKey])): ?>
                    <?php foreach ($toolsByCategory[$catKey] as $tool): ?>
                    <a href="tool.php?t=<?php echo urlencode($tool['slug']); ?>" class="tool-card" data-name="<?php echo htmlspecialchars(strtolower($tool['name'])); ?>" data-desc="<?php echo htmlspecialchars(strtolower($tool['desc'])); ?>" data-cat="<?php echo $catKey; ?>">
                        <h3 class="tool-name"><?php echo htmlspecialchars($tool['name']); ?></h3>
                        <p class="tool-desc"><?php echo htmlspecialchars($tool['desc']); ?></p>
                    </a>
                    <?php endforeach; ?>
                    <?php endif; ?>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </main>

<?php require_once 'includes/footer.php'; ?>
