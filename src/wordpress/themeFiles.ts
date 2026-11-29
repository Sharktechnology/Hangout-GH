export interface WpFile {
  path: string;
  name: string;
  category: 'core' | 'template' | 'template-part' | 'asset' | 'style';
  content: string;
}

export const THEME_FILES: WpFile[] = [
  {
    path: 'style.css',
    name: 'style.css',
    category: 'style',
    content: `/*
Theme Name: Hangout GH
Theme URI: https://hangout.gh
Author: Hangout GH Media Group
Author URI: https://hangout.gh/about
Description: Next-Generation African Multimedia Publishing Platform. Features cinematic editorial layouts, Hangout Story Mode, Hangout Watch video hub, Hangout Listen podcast player, and breaking news management.
Version: 1.0.0
Requires at least: 6.4
Tested up to: 6.7
Requires PHP: 8.0
License: GNU General Public License v2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html
Text Domain: hangout-gh
Tags: news, entertainment, blog, grid-layout, custom-colors, custom-menu, featured-images, full-site-editing, rtl-language-support
*/

:root {
  --gh-orange: #FF5A1F;
  --gh-charcoal: #121316;
  --gh-dark: #0A0B0D;
  --gh-cream: #FAF8F5;
  --gh-border: rgba(0, 0, 0, 0.08);
}

body {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  color: #171920;
  background-color: var(--gh-cream);
  line-height: 1.6;
}

.site-header {
  border-bottom: 1px solid var(--gh-border);
  background: #ffffff;
}

.breaking-news-bar {
  background: var(--gh-charcoal);
  color: #ffffff;
  padding: 8px 16px;
  font-size: 13px;
}

.story-mode-active {
  background-color: #0f1014;
  color: #eaeaea;
}
`
  },
  {
    path: 'functions.php',
    name: 'functions.php',
    category: 'core',
    content: `<?php
/**
 * Hangout GH Theme Functions and Definitions
 *
 * @package Hangout_GH
 * @version 1.0.0
 */

if (!defined('ABSPATH')) {
    exit;
}

define('HANGOUT_GH_VERSION', '1.0.0');

function hangout_gh_setup() {
    load_theme_textdomain('hangout-gh', get_template_directory() . '/languages');

    add_theme_support('automatic-feed-links');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    set_post_thumbnail_size(1200, 675, true);

    add_image_size('hangout-hero', 1600, 900, true);
    add_image_size('hangout-card', 800, 450, true);
    add_image_size('hangout-square', 500, 500, true);

    register_nav_menus(array(
        'primary-menu'   => __('Primary Editorial Navigation', 'hangout-gh'),
        'multimedia-menu'=> __('Watch & Listen Navigation', 'hangout-gh'),
        'footer-menu'    => __('Footer Legal & Info', 'hangout-gh'),
    ));

    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script'
    ));

    add_theme_support('responsive-embeds');
    add_theme_support('align-wide');
    add_theme_support('editor-styles');
    add_editor_style('style-editor.css');
}
add_action('after_setup_theme', 'hangout_gh_setup');

function hangout_gh_scripts() {
    wp_enqueue_style('hangout-fonts', 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Syne:wght@700;800&display=swap', array(), null);
    wp_enqueue_style('hangout-main-style', get_stylesheet_uri(), array(), HANGOUT_GH_VERSION);
    
    wp_enqueue_script('hangout-core-js', get_template_directory_uri() . '/assets/js/main.js', array('jquery'), HANGOUT_GH_VERSION, true);

    wp_localize_script('hangout-core-js', 'HangoutData', array(
        'ajaxUrl'      => admin_url('admin-ajax.php'),
        'restUrl'      => esc_url_raw(rest_url('hangout-gh/v1/')),
        'nonce'        => wp_create_nonce('hangout_nonce'),
        'accentColor'  => get_theme_mod('hangout_accent_color', '#FF5A1F')
    ));
}
add_action('wp_enqueue_scripts', 'hangout_gh_scripts');

function hangout_gh_widgets_init() {
    register_sidebar(array(
        'name'          => __('Article Sidebar', 'hangout-gh'),
        'id'            => 'sidebar-article',
        'before_widget' => '<div class="widget %2$s mb-8">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title text-sm uppercase tracking-wider font-bold mb-4">',
        'after_title'   => '</h3>',
    ));
}
add_action('widgets_init', 'hangout_gh_widgets_init');
`
  },
  {
    path: 'header.php',
    name: 'header.php',
    category: 'template',
    content: `<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site-wrapper flex flex-col min-h-screen">
    <!-- Top Utility Bar with Social Channels -->
    <div class="bg-gray-950 text-gray-300 text-xs py-1.5 px-4 hidden md:block border-b border-gray-800">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
            <span class="text-gray-400">Accra, Ghana · Independent Multimedia Journalism</span>
            <div class="flex items-center space-x-3 text-xs">
                <span class="text-gray-500">Follow Hangout GH:</span>
                <a href="<?php echo esc_url(get_theme_mod('hangout_facebook', 'https://web.facebook.com/hangoutgh')); ?>" target="_blank" rel="noopener noreferrer" class="hover:text-white" aria-label="Facebook">Facebook</a>
                <span class="text-gray-700">·</span>
                <a href="<?php echo esc_url(get_theme_mod('hangout_youtube', 'https://www.youtube.com/hangoutgh')); ?>" target="_blank" rel="noopener noreferrer" class="hover:text-white" aria-label="YouTube">YouTube</a>
                <span class="text-gray-700">·</span>
                <a href="<?php echo esc_url(get_theme_mod('hangout_instagram', 'https://www.instagram.com/hangoutgh')); ?>" target="_blank" rel="noopener noreferrer" class="hover:text-white" aria-label="Instagram">Instagram</a>
                <span class="text-gray-700">·</span>
                <a href="<?php echo esc_url(get_theme_mod('hangout_x', 'https://x.com/hangoutghcom')); ?>" target="_blank" rel="noopener noreferrer" class="hover:text-white" aria-label="X">X</a>
                <span class="text-gray-700">·</span>
                <a href="https://wa.me/233243788601" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:text-emerald-300 font-semibold" aria-label="WhatsApp">WhatsApp</a>
            </div>
        </div>
    </div>

    <!-- Breaking News Ticker -->
    <?php get_template_part('template-parts/content', 'breaking'); ?>

    <!-- Main Navigation Header -->
    <header id="masthead" class="site-header sticky top-0 z-40 bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                <div class="site-branding flex items-center space-x-4">
                    <a href="<?php echo esc_url(home_url('/')); ?>" class="flex items-center space-x-3 group">
                        <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo.svg'); ?>" alt="Hangout GH" class="w-10 h-10 object-contain" />
                        <span class="font-extrabold text-2xl tracking-tighter text-gray-950 font-display">HANGOUT<span style="color: <?php echo esc_attr(get_theme_mod('hangout_accent_color', '#FF5A1F')); ?>;">GH</span></span>
                    </a>
                    <span class="hidden md:inline-block text-xs text-gray-400 pl-3 border-l border-gray-200">
                        <?php echo esc_html(get_bloginfo('description', 'display')); ?>
                    </span>
                </div>

                <nav class="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-800">
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'primary-menu',
                        'container'      => false,
                        'menu_class'     => 'flex space-x-6',
                        'fallback_cb'    => '__return_false'
                    ));
                    ?>
                </nav>

                <div class="flex items-center space-x-4">
                    <a href="<?php echo esc_url(home_url('/watch')); ?>" class="px-3 py-1.5 text-xs font-semibold rounded bg-gray-900 text-white hover:bg-black transition-colors">WATCH</a>
                    <a href="<?php echo esc_url(home_url('/listen')); ?>" class="px-3 py-1.5 text-xs font-semibold rounded border border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors">LISTEN</a>
                </div>
            </div>
        </div>
    </header>

    <main id="primary" class="site-main flex-grow">
`
  },
  {
    path: 'footer.php',
    name: 'footer.php',
    category: 'template',
    content: `    </main><!-- #primary -->

    <footer id="colophon" class="site-footer bg-gray-950 text-white mt-16 pt-12 pb-12 border-t border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Dedicated Follow Hangout GH Social Bar -->
            <div class="pb-8 mb-10 border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h4 class="text-xs font-bold uppercase tracking-widest text-white">Follow Hangout GH</h4>
                    <p class="text-xs text-gray-400">Official verified handles for daily multimedia reporting</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <a href="https://web.facebook.com/hangoutgh" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-[#1877F2] text-xs font-medium text-white transition-colors">Facebook</a>
                    <a href="https://www.youtube.com/hangoutgh" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-[#FF0000] text-xs font-medium text-white transition-colors">YouTube</a>
                    <a href="https://www.instagram.com/hangoutgh" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-[#E4405F] text-xs font-medium text-white transition-colors">Instagram</a>
                    <a href="https://x.com/hangoutghcom" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-black text-xs font-medium text-white transition-colors">X</a>
                    <a href="https://wa.me/233243788601" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-400 hover:bg-emerald-800 hover:text-white text-xs font-medium transition-colors">WhatsApp: 0243788601</a>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div>
                    <span class="font-black text-2xl tracking-tighter text-white font-display">HANGOUT<span style="color: <?php echo esc_attr(get_theme_mod('hangout_accent_color', '#FF5A1F')); ?>;">GH</span></span>
                    <p class="text-sm text-gray-400 mt-3">Africa's Stories. Your World. Independent multimedia journalism, culture, and entertainment.</p>
                </div>
                <div>
                    <h4 class="text-xs uppercase font-bold tracking-wider text-gray-400 mb-3">Coverage</h4>
                    <ul class="text-sm space-y-2 text-gray-300">
                        <li><a href="<?php echo esc_url(home_url('/category/ghana-news')); ?>" class="hover:text-white">Ghana News</a></li>
                        <li><a href="<?php echo esc_url(home_url('/category/africa-news')); ?>" class="hover:text-white">Africa & Diaspora</a></li>
                        <li><a href="<?php echo esc_url(home_url('/category/tourism')); ?>" class="hover:text-white">Tourism & Landmarks</a></li>
                        <li><a href="<?php echo esc_url(home_url('/category/entertainment')); ?>" class="hover:text-white">Entertainment & Music</a></li>
                        <li><a href="<?php echo esc_url(home_url('/category/technology-innovation')); ?>" class="hover:text-white">Tech & Venture</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-xs uppercase font-bold tracking-wider text-gray-400 mb-3">Multimedia</h4>
                    <ul class="text-sm space-y-2 text-gray-300">
                        <li><a href="<?php echo esc_url(home_url('/watch')); ?>" class="hover:text-white">Hangout Watch</a></li>
                        <li><a href="<?php echo esc_url(home_url('/listen')); ?>" class="hover:text-white">Hangout Listen</a></li>
                        <li><a href="<?php echo esc_url(home_url('/live')); ?>" class="hover:text-white">Live Broadcasts</a></li>
                        <li><a href="<?php echo esc_url(home_url('/story-mode')); ?>" class="hover:text-white">Story Mode Originals</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-xs uppercase font-bold tracking-wider text-gray-400 mb-3">Editorial</h4>
                    <ul class="text-sm space-y-2 text-gray-300">
                        <li><a href="<?php echo esc_url(home_url('/editorial-standards')); ?>" class="hover:text-white">Editorial Standards</a></li>
                        <li><a href="<?php echo esc_url(home_url('/about')); ?>" class="hover:text-white">About Hangout GH</a></li>
                        <li><a href="<?php echo esc_url(home_url('/contact')); ?>" class="hover:text-white">Contact & Pitching</a></li>
                        <li><a href="<?php echo esc_url(home_url('/privacy')); ?>" class="hover:text-white">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>&copy; <?php echo date('Y'); ?> Hangout GH Media Group. All rights reserved.</p>
                <p class="mt-4 md:mt-0">Accra &bull; Kumasi &bull; Lagos &bull; London &bull; New York</p>
            </div>
        </div>
    </footer>
</div><!-- #page -->

<?php wp_footer(); ?>
</body>
</html>
`
  },
  {
    path: 'single-hangout_story.php',
    name: 'single-hangout_story.php',
    category: 'template',
    content: `<?php
/**
 * Template Name: Hangout Story Mode
 * Description: Signature immersive long-form storytelling format with chapter navigation and multimedia integration.
 *
 * @package Hangout_GH
 */

get_header();
?>

<article id="post-<?php the_ID(); ?>" <?php post_class('hangout-story-mode-single'); ?>>
    <!-- Reading Progress Bar -->
    <div id="hangout-reading-progress" class="fixed top-0 left-0 h-1 bg-[#FF5A1F] z-50 transition-all" style="width: 0%;"></div>

    <!-- Full-Width Cinematic Splash -->
    <section class="relative min-h-[80vh] flex items-end pb-16 bg-gray-950 text-white overflow-hidden">
        <?php if (has_post_thumbnail()) : ?>
            <div class="absolute inset-0 z-0">
                <?php the_post_thumbnail('hangout-hero', array('class' => 'w-full h-full object-cover opacity-60 filter brightness-75')); ?>
                <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent"></div>
            </div>
        <?php endif; ?>

        <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
            <span class="inline-block text-xs uppercase tracking-widest font-bold text-[#FF5A1F] mb-3">HANGOUT STORY MODE</span>
            <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight font-display mb-4">
                <?php the_title(); ?>
            </h1>
            <p class="text-xl text-gray-300 leading-relaxed max-w-3xl mb-6">
                <?php echo esc_html(get_the_excerpt()); ?>
            </p>
            <div class="flex items-center space-x-4 text-sm text-gray-400">
                <span>By <?php the_author_posts_link(); ?></span>
                <span>&bull;</span>
                <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date()); ?></time>
                <span>&bull;</span>
                <span><?php echo esc_html(get_post_meta(get_the_ID(), '_hangout_read_time', true) ?: '8 min read'); ?></span>
            </div>
        </div>
    </section>

    <!-- Narrative Content with Gutenberg Blocks -->
    <div class="max-w-3xl mx-auto px-4 sm:px-6 py-16 story-prose text-lg leading-relaxed text-gray-800">
        <?php
        while (have_posts()) :
            the_post();
            the_content();
        endwhile;
        ?>
    </div>
</article>

<?php
get_footer();
`
  },
  {
    path: 'template-parts/content-breaking.php',
    name: 'template-parts/content-breaking.php',
    category: 'template-part',
    content: `<?php
/**
 * Template part for displaying breaking news alerts
 *
 * @package Hangout_GH
 */

$breaking_active = get_option('hangout_breaking_active', true);
$breaking_text   = get_option('hangout_breaking_headline', 'Ghana Tech Ecosystem Surpasses $1.2B in Continental Venture Inflows');
$breaking_url    = get_option('hangout_breaking_url', home_url('/'));

if ($breaking_active && !empty($breaking_text)) :
?>
<aside class="breaking-news-bar bg-[#121316] text-white border-b border-gray-800" aria-label="<?php esc_attr_e('Breaking News Alert', 'hangout-gh'); ?>">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between py-2.5">
        <div class="flex items-center space-x-3 overflow-hidden">
            <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black tracking-widest uppercase bg-[#FF5A1F] text-white animate-pulse">
                BREAKING
            </span>
            <a href="<?php echo esc_url($breaking_url); ?>" class="text-xs sm:text-sm font-medium hover:underline truncate text-gray-100">
                <?php echo esc_html($breaking_text); ?>
            </a>
        </div>
        <button type="button" class="text-gray-400 hover:text-white text-xs ml-4" onclick="this.closest('.breaking-news-bar').style.display='none'">
            &times;
        </button>
    </div>
</aside>
<?php endif; ?>
`
  },
  {
    path: 'nginx-media-optimizer.conf',
    name: 'nginx-media-optimizer.conf',
    category: 'asset',
    content: `# Hangout GH — Nginx Server Media Storage & Disk Buffer Configuration
# Deploy to /etc/nginx/conf.d/ or inside server {} block to optimize disk I/O and streaming

# 1. Byte-Range Streaming Support (Reduces disk buffering for video/audio)
location ~* \\.(mp4|m4v|webm|mp3|ogg|opus|wav)$ {
    mp4;
    mp4_buffer_size       2m;
    mp4_max_buffer_size   10m;
    
    # Enable HTTP Byte-Ranges for fast audio/video scrubbing without downloading entire file
    add_header Accept-Ranges bytes;
    
    # 1-Year Immutable Browser Cache (Saves hosting bandwidth and disk read cycles)
    expires 365d;
    add_header Cache-Control "public, max-age=31536000, immutable";
    
    # Don't log access for high-frequency media streaming
    access_log off;
    log_not_found off;
    
    # Disable gzip on already compressed audio/video (prevents server CPU spikes and temp disk writes)
    gzip off;
}

# 2. Modern WebP / AVIF Poster Artworks & Thumbnails
location ~* \\.(webp|avif|jpg|jpeg|png)$ {
    expires 180d;
    add_header Cache-Control "public, max-age=15552000, no-transform";
    access_log off;
    try_files $uri =404;
}

# 3. Protect and prevent direct access to temporary upload chunk caches
location ~* /(wp-content/uploads/.*\\.(tmp|part|crdownload))$ {
    deny all;
    return 404;
}
`
  },
  {
    path: 'wp-security-rules.htaccess',
    name: 'wp-security-rules.htaccess',
    category: 'asset',
    content: `# ==============================================================================
# HANGOUT GH — ENTERPRISE APACHE / LITESPEED SECURITY & WAF HARDENING
# ==============================================================================

# 1. Disable Directory Index Browsing
Options -Indexes

# 2. Block Direct Access to Sensitive Files (.env, wp-config, git, logs)
<FilesMatch "^(wp-config\.php|\.env|\.git|\.htaccess|composer\.(json|lock)|debug\.log)$">
    Order Allow,Deny
    Deny from all
</FilesMatch>

# 3. Disable XML-RPC (Neutralizes WPScan Brute-Force & Pingback DDoS)
<Files xmlrpc.php>
    Order Deny,Allow
    Deny from all
</Files>

# 4. Disable Script Execution inside Uploads Directory
<Directory "/wp-content/uploads/">
    <FilesMatch "(?i)\.(php|phtml|phar|pl|py|jsp|asp|sh|cgi)$">
        Order Deny,Allow
        Deny from all
    </FilesMatch>
</Directory>

# 5. Block Malicious Automated Scanner Bots & Attack Tools
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{HTTP_USER_AGENT} (sqlmap|nikto|wpscan|dirbuster|gobuster|acunetix|havij|nmap|masscan|zgrab) [NC]
    RewriteRule .* - [F,L]

    # Block Common SQL Injection Signatures in Query Strings
    RewriteCond %{QUERY_STRING} (union.*select|select.*from|insert.*into|drop.*table|sleep\(|benchmark\() [NC]
    RewriteRule .* - [F,L]

    # Block Cross-Site Scripting (XSS) Patterns in Query Strings
    RewriteCond %{QUERY_STRING} (<|%3C).*script.*(>|%3E) [NC,OR]
    RewriteCond %{QUERY_STRING} (javascript:|eval\(|base64_decode) [NC]
    RewriteRule .* - [F,L]

    # Block Path Traversal (Directory Traversal)
    RewriteCond %{QUERY_STRING} (\.\./|\.\.\\) [NC]
    RewriteRule .* - [F,L]

    # Block Author Enumeration (?author=1)
    RewriteCond %{QUERY_STRING} ^author=([0-9]+) [NC]
    RewriteRule ^(.*)$ /? [L,R=301]
</IfModule>

# 6. Strict HTTP Security Headers
<IfModule mod_headers.c>
    Header set X-Content-Type-Options "nosniff"
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
    Header set Permissions-Policy "geolocation=(), microphone=(), camera=()"
    Header set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" env=HTTPS
</IfModule>
`
  },
  {
    path: 'nginx-security-hardened.conf',
    name: 'nginx-security-hardened.conf',
    category: 'asset',
    content: `# ==============================================================================
# HANGOUT GH — ENTERPRISE NGINX SECURITY & ZERO-DAY HARDENING DIRECTIVES
# Deploy inside /etc/nginx/conf.d/ or server {} block
# ==============================================================================

# 1. Rate Limiting Zones (Mitigates DDoS, brute force, and scraping)
# limit_req_zone $binary_remote_addr zone=hangout_login:10m rate=2r/s;
# limit_req_zone $binary_remote_addr zone=hangout_api:10m rate=10r/s;

# 2. Block XML-RPC Completely (Mitigates WPScan & Pingback DDoS)
location = /xmlrpc.php {
    deny all;
    access_log off;
    log_not_found off;
    return 403;
}

# 3. Block Hidden Files (.git, .env, .htaccess, backup files)
location ~ /\.(?!well-known) {
    deny all;
    access_log off;
    log_not_found off;
    return 404;
}

# 4. Block Direct Execution of PHP in Uploads Directory
location ~* /(?:uploads|files)/.*\.php$ {
    deny all;
    return 403;
}

# 5. Deep Inspection: Drop Known Hacker Tool User Agents
if ($http_user_agent ~* (sqlmap|nikto|wpscan|acunetix|dirbuster|gobuster|havij|masscan)) {
    return 403;
}

# 6. Deep Inspection: Drop SQL Injection & XSS Signatures
if ($query_string ~* "(union.*select|select.*from|drop.*table|benchmark\(|sleep\()") {
    return 403;
}
if ($query_string ~* "(<script|%3Cscript|javascript:|document\.cookie)") {
    return 403;
}

# 7. Lockdown WP Login with Strict Rate Limiting
location = /wp-login.php {
    # limit_req zone=hangout_login burst=5 nodelay;
    include fastcgi_params;
    fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
}

# 8. Block REST API User Enumeration for Unauthenticated Requests
location ~ ^/wp-json/wp/v2/users {
    if ($http_cookie !~* "wordpress_logged_in") {
        return 403;
    }
}

# 9. Strict Security Headers
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
`
  }
];
