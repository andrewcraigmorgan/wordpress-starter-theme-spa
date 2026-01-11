<?php
/**
 * Template Name: Front Page
 * Description: Kajabi-style landing page for WordPress Starter theme
 */
get_header();
?>

<style>
/* Reset and Base */
.starter-landing * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

.starter-landing {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1a1a1a;
    line-height: 1.5;
    background: #fff;
}

.starter-btn-primary {
    background: #1a1a1a;
    color: #fff;
    padding: 12px 20px;
    border-radius: 6px;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: background 0.2s;
}

.starter-btn-primary:hover {
    background: #333;
}

/* Hero Section */
.starter-hero {
    text-align: center;
    padding: 80px 40px 60px;
    background: #fff;
}

.starter-hero h1 {
    font-size: 56px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -2px;
    margin-bottom: 20px;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
}

.starter-hero p {
    font-size: 18px;
    color: #666;
    margin-bottom: 32px;
}

/* Experts Section */
.starter-experts {
    padding: 40px 40px 60px;
    overflow: hidden;
}

.starter-experts-grid {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: nowrap;
}

.starter-expert-card {
    position: relative;
    width: 220px;
    height: 320px;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
}

.starter-expert-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.starter-expert-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20px;
    background: linear-gradient(transparent, rgba(0,0,0,0.7));
    color: #fff;
}

.starter-expert-name {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 4px;
}

.starter-expert-title {
    font-size: 13px;
    opacity: 0.9;
}

/* Stats Section */
.starter-stats {
    display: flex;
    justify-content: center;
    gap: 120px;
    padding: 60px 40px;
    background: #fff;
}

.starter-stat {
    text-align: center;
}

.starter-stat-number {
    font-size: 48px;
    font-weight: 600;
    letter-spacing: -2px;
    margin-bottom: 8px;
}

.starter-stat-label {
    font-size: 14px;
    color: #666;
}

/* Newsletter Section */
.starter-newsletter {
    background: #f5f5f5;
    padding: 80px 40px 120px;
}

.starter-newsletter-inner {
    max-width: 1100px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 40px;
}

.starter-newsletter-content h2 {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 12px;
    letter-spacing: -0.5px;
}

.starter-newsletter-content p {
    font-size: 15px;
    color: #666;
    line-height: 1.6;
    max-width: 400px;
}

.starter-newsletter-form {
    display: flex;
    gap: 12px;
}

.starter-newsletter-form input {
    padding: 14px 18px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 15px;
    width: 280px;
    background: #fff;
}

.starter-newsletter-form input::placeholder {
    color: #999;
}

.starter-newsletter-form button {
    background: #1a1a1a;
    color: #fff;
    padding: 14px 24px;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.2s;
}

.starter-newsletter-form button:hover {
    background: #333;
}


/* Feature CTA Sections */
.starter-feature-intro {
    text-align: center;
    padding: 80px 40px 40px;
    background: #fff;
}

.starter-feature-intro h2 {
    font-size: 48px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -1.5px;
    margin-bottom: 20px;
}

.starter-feature-intro p {
    font-size: 17px;
    color: #666;
    max-width: 500px;
    margin: 0 auto;
    line-height: 1.6;
}

.starter-feature-section {
    display: flex;
    gap: 60px;
    padding: 60px 40px 80px;
    max-width: 1200px;
    margin: 0 auto;
    align-items: center;
}

.starter-feature-section.reverse {
    flex-direction: row-reverse;
}

.starter-feature-mockup {
    flex: 1;
    background: #f8f8f8;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.06);
}

.starter-mockup-window {
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

.starter-mockup-header {
    background: #f5f5f5;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid #eee;
}

.starter-mockup-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ddd;
}

.starter-mockup-dot.red { background: #ff5f57; }
.starter-mockup-dot.yellow { background: #ffbd2e; }
.starter-mockup-dot.green { background: #28c940; }

.starter-mockup-body {
    display: flex;
    min-height: 300px;
}

.starter-mockup-sidebar {
    width: 180px;
    background: #fafafa;
    padding: 16px;
    border-right: 1px solid #eee;
}

.starter-mockup-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
    font-weight: 600;
    font-size: 14px;
}

.starter-mockup-logo-icon {
    width: 24px;
    height: 24px;
    background: #1a1a1a;
    border-radius: 4px;
}

.starter-mockup-nav-item {
    padding: 10px 12px;
    font-size: 13px;
    color: #666;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 6px;
    margin-bottom: 4px;
}

.starter-mockup-nav-item.active {
    background: #fff;
    color: #1a1a1a;
    font-weight: 500;
}

.starter-mockup-nav-icon {
    width: 16px;
    height: 16px;
    background: #ddd;
    border-radius: 3px;
}

.starter-mockup-content {
    flex: 1;
    padding: 20px;
}

.starter-mockup-title {
    font-size: 12px;
    color: #999;
    margin-bottom: 4px;
}

.starter-mockup-heading {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 20px;
}

.starter-mockup-stat {
    font-size: 28px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 20px;
}

.starter-mockup-chart {
    height: 120px;
    background: linear-gradient(135deg, #f0f0f0 0%, #e8e8e8 100%);
    border-radius: 8px;
    position: relative;
    overflow: hidden;
}

.starter-mockup-chart::after {
    content: '';
    position: absolute;
    bottom: 20px;
    left: 20px;
    right: 20px;
    height: 60px;
    background: linear-gradient(90deg, transparent 0%, #1a1a1a 50%, #1a1a1a 100%);
    clip-path: polygon(0 100%, 30% 60%, 60% 80%, 100% 20%, 100% 100%);
    opacity: 0.15;
}

.starter-feature-content {
    flex: 1;
}

.starter-feature-content h3 {
    font-size: 36px;
    font-weight: 600;
    margin-bottom: 16px;
    letter-spacing: -1px;
}

.starter-feature-content > p {
    font-size: 17px;
    color: #666;
    margin-bottom: 24px;
    line-height: 1.6;
}

.starter-feature-list {
    list-style: none;
    margin-bottom: 28px;
}

.starter-feature-list li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 12px;
    font-size: 15px;
    color: #444;
}

.starter-feature-list li::before {
    content: '✓';
    color: #1a1a1a;
    font-weight: 600;
    flex-shrink: 0;
}

.starter-replaces {
    margin-bottom: 24px;
}

.starter-replaces-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #999;
    margin-bottom: 10px;
}

.starter-replaces-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.starter-replaces-tag {
    background: #f5f5f5;
    padding: 8px 14px;
    border-radius: 20px;
    font-size: 13px;
    color: #666;
    border: 1px solid #e5e5e5;
}

/* Second Feature - Payment/Blocks mockup */
.starter-blocks-mockup {
    flex: 1;
    display: flex;
    gap: 20px;
    align-items: flex-start;
}

.starter-blocks-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.starter-block-item {
    background: #fff;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    padding: 12px 20px;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.starter-block-item.primary {
    background: #1a1a1a;
    color: #fff;
    border-color: #1a1a1a;
}

.starter-block-icon {
    width: 20px;
    height: 20px;
    background: #f0f0f0;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
}

.starter-block-item.primary .starter-block-icon {
    background: #333;
}

.starter-product-card {
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    width: 260px;
}

.starter-product-image {
    height: 140px;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    display: flex;
    align-items: center;
    justify-content: center;
}

.starter-product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.starter-product-info {
    padding: 20px;
}

.starter-product-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
}

.starter-product-option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-top: 1px solid #f0f0f0;
    font-size: 14px;
}

.starter-product-option:first-of-type {
    border-top: none;
}

.starter-product-option input[type="radio"] {
    margin-right: 8px;
}

.starter-product-btn {
    width: 100%;
    background: #c9a87c;
    color: #fff;
    border: none;
    padding: 14px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    margin-top: 16px;
    cursor: pointer;
}

/* Responsive */
@media (max-width: 1024px) {
    .starter-experts-grid {
        overflow-x: auto;
        justify-content: flex-start;
        padding-bottom: 20px;
    }

    .starter-stats {
        gap: 60px;
    }

    .starter-newsletter-inner {
        flex-direction: column;
        text-align: center;
    }

    .starter-newsletter-content p {
        max-width: none;
    }

    .starter-feature-section {
        flex-direction: column !important;
        gap: 40px;
    }

    .starter-blocks-mockup {
        justify-content: center;
    }
}

@media (max-width: 768px) {
    .starter-hero {
        padding: 60px 20px 40px;
    }

    .starter-hero h1 {
        font-size: 36px;
        letter-spacing: -1px;
    }

    .starter-stats {
        flex-direction: column;
        gap: 30px;
    }

    .starter-newsletter-form {
        flex-direction: column;
        width: 100%;
    }

    .starter-newsletter-form input {
        width: 100%;
    }

    .starter-feature-intro h2 {
        font-size: 32px;
    }

    .starter-feature-content h3 {
        font-size: 28px;
    }

    .starter-blocks-mockup {
        flex-direction: column;
        align-items: center;
    }
}
</style>

<div class="starter-landing">
    <!-- Hero Section -->
    <section class="starter-hero">
        <h1>The starter theme that gets out of your way</h1>
        <p>Clean code, modern tooling, and full block editor support. Just start building.</p>
        <a href="#" class="starter-btn-primary">Start Free Trial</a>
    </section>

    <!-- Experts Section -->
    <section class="starter-experts">
        <div class="starter-experts-grid">
            <div class="starter-expert-card">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop" alt="Natalie Ellis">
                <div class="starter-expert-info">
                    <div class="starter-expert-name">Natalie Ellis</div>
                    <div class="starter-expert-title">Female business coach</div>
                </div>
            </div>
            <div class="starter-expert-card">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop" alt="Justin Welsh">
                <div class="starter-expert-info">
                    <div class="starter-expert-name">Justin Welsh</div>
                    <div class="starter-expert-title">Solopreneur business coach</div>
                </div>
            </div>
            <div class="starter-expert-card">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=600&fit=crop" alt="Esther Perel">
                <div class="starter-expert-info">
                    <div class="starter-expert-name">Esther Perel</div>
                    <div class="starter-expert-title">Relationship therapy</div>
                </div>
            </div>
            <div class="starter-expert-card">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop" alt="Brendon Burchard">
                <div class="starter-expert-info">
                    <div class="starter-expert-name">Brendon Burchard</div>
                    <div class="starter-expert-title">High performance coach</div>
                </div>
            </div>
            <div class="starter-expert-card">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=600&fit=crop" alt="Dr. Simon">
                <div class="starter-expert-info">
                    <div class="starter-expert-name">Dr. Simon</div>
                    <div class="starter-expert-title">Doctor</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="starter-stats">
        <div class="starter-stat">
            <div class="starter-stat-number">98/100</div>
            <div class="starter-stat-label">Lighthouse performance score</div>
        </div>
        <div class="starter-stat">
            <div class="starter-stat-number">&lt;50KB</div>
            <div class="starter-stat-label">CSS footprint</div>
        </div>
        <div class="starter-stat">
            <div class="starter-stat-number">0</div>
            <div class="starter-stat-label">jQuery dependencies</div>
        </div>
    </section>

    <!-- Feature Intro -->
    <section class="starter-feature-intro">
        <h2>The starter theme for modern WordPress</h2>
        <p>WordPress Starter brings everything together in one unified theme. Build faster when everything works together.</p>
    </section>

    <!-- Feature 1: Block Editor -->
    <section class="starter-feature-section">
        <div class="starter-feature-mockup">
            <div class="starter-mockup-window">
                <div class="starter-mockup-header">
                    <span class="starter-mockup-dot red"></span>
                    <span class="starter-mockup-dot yellow"></span>
                    <span class="starter-mockup-dot green"></span>
                </div>
                <div class="starter-mockup-body">
                    <div class="starter-mockup-sidebar">
                        <div class="starter-mockup-logo">
                            <div class="starter-mockup-logo-icon"></div>
                            starter
                        </div>
                        <div class="starter-mockup-nav-item active">
                            <span class="starter-mockup-nav-icon"></span>
                            Dashboard
                        </div>
                        <div class="starter-mockup-nav-item">
                            <span class="starter-mockup-nav-icon"></span>
                            Pages
                        </div>
                        <div class="starter-mockup-nav-item">
                            <span class="starter-mockup-nav-icon"></span>
                            Posts
                        </div>
                        <div class="starter-mockup-nav-item">
                            <span class="starter-mockup-nav-icon"></span>
                            Media
                        </div>
                        <div class="starter-mockup-nav-item">
                            <span class="starter-mockup-nav-icon"></span>
                            Appearance
                        </div>
                        <div class="starter-mockup-nav-item">
                            <span class="starter-mockup-nav-icon"></span>
                            Plugins
                        </div>
                    </div>
                    <div class="starter-mockup-content">
                        <div class="starter-mockup-title">Site Performance</div>
                        <div class="starter-mockup-heading">Welcome back</div>
                        <div class="starter-mockup-stat">98/100</div>
                        <div class="starter-mockup-chart"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="starter-feature-content">
            <h3>Built for the block editor</h3>
            <p>WordPress Starter gives you a modern foundation with full Gutenberg support to build and customize your site.</p>

            <ul class="starter-feature-list">
                <li>Full Site Editing with block patterns and templates</li>
                <li>Clean, semantic HTML with modern CSS</li>
                <li>Performance optimized out of the box</li>
                <li>Developer-friendly with hooks and filters</li>
            </ul>

            <div class="starter-replaces">
                <div class="starter-replaces-label">Replaces</div>
                <div class="starter-replaces-tags">
                    <span class="starter-replaces-tag">Heavy page builders</span>
                    <span class="starter-replaces-tag">Bloated themes</span>
                    <span class="starter-replaces-tag">Slow load times</span>
                </div>
            </div>

            <a href="#" class="starter-btn-primary">View Documentation</a>
        </div>
    </section>

    <!-- Feature 2: Customization -->
    <section class="starter-feature-section reverse">
        <div class="starter-blocks-mockup">
            <div class="starter-blocks-list">
                <div class="starter-block-item primary">
                    <span class="starter-block-icon">◼</span>
                    Theme.json
                </div>
                <div class="starter-block-item">
                    <span class="starter-block-icon">◻</span>
                    Block Patterns
                </div>
                <div class="starter-block-item">
                    <span class="starter-block-icon">◻</span>
                    Template Parts
                </div>
                <div class="starter-block-item">
                    <span class="starter-block-icon">◻</span>
                    Custom Blocks
                </div>
                <div class="starter-block-item">
                    <span class="starter-block-icon">◻</span>
                    Style Variations
                </div>
            </div>

            <div class="starter-product-card">
                <div class="starter-product-image">
                    <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop" alt="Development">
                </div>
                <div class="starter-product-info">
                    <div class="starter-product-title">Developer Toolkit</div>
                    <div class="starter-product-option">
                        <label><input type="radio" name="plan" checked> Starter</label>
                        <span>Free</span>
                    </div>
                    <div class="starter-product-option">
                        <label><input type="radio" name="plan"> Pro</label>
                        <span>$49</span>
                    </div>
                    <button class="starter-product-btn">Get Started</button>
                </div>
            </div>
        </div>

        <div class="starter-feature-content">
            <h3>Customize with confidence</h3>
            <p>Design tokens, spacing, and typography controlled through theme.json. No CSS overrides needed for basic customization.</p>

            <ul class="starter-feature-list">
                <li>Color palettes and gradients defined centrally</li>
                <li>Responsive typography with fluid scaling</li>
                <li>Child theme ready for customization</li>
                <li>WooCommerce and plugin compatible</li>
                <li>Webpack build system included</li>
            </ul>

            <div class="starter-replaces">
                <div class="starter-replaces-label">Replaces</div>
                <div class="starter-replaces-tags">
                    <span class="starter-replaces-tag">Theme options panels</span>
                    <span class="starter-replaces-tag">CSS frameworks</span>
                    <span class="starter-replaces-tag">Manual builds</span>
                </div>
            </div>

            <a href="#" class="starter-btn-primary">Get Started</a>
        </div>
    </section>

    <!-- Newsletter Section -->
    <section class="starter-newsletter">
        <div class="starter-newsletter-inner">
            <div class="starter-newsletter-content">
                <h2>You already know more than you think</h2>
                <p>Every week, we break down how real experts turn experience into sustainable revenue, with strategy and tools you can actually use.</p>
            </div>
            <form class="starter-newsletter-form" action="#" method="post">
                <input type="email" name="email" placeholder="Enter email..." required>
                <button type="submit">Get Weekly Insights</button>
            </form>
        </div>
    </section>
</div>

<?php get_footer(); ?>
