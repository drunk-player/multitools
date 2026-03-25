    <footer class="footer">
        <div class="container">
            <p>&copy; <?php echo date('Y'); ?> MultiTools - Free Online Tools for Everyday Tasks</p>
        </div>
    </footer>
    <script src="<?php echo $basePath ?? ''; ?>assets/js/app.js"></script>
    <?php if (isset($toolSlug)): ?>
    <script src="<?php echo $basePath ?? ''; ?>assets/js/tools.js"></script>
    <?php
    $categoryFiles = [
        'calculators', 'converters', 'text', 'developer', 'css',
        'datetime', 'finance', 'health', 'random', 'encoding',
        'seo', 'media', 'misc'
    ];
    foreach ($categoryFiles as $cat):
    ?>
    <script src="<?php echo $basePath ?? ''; ?>assets/js/tools-<?php echo $cat; ?>.js"></script>
    <?php endforeach; ?>
    <script>if(typeof initTool==='function') initTool('<?php echo htmlspecialchars($toolSlug); ?>');</script>
    <?php endif; ?>
</body>
</html>
