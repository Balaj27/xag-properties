<?php get_header(); ?>
<style>
  /* Let the video begin at the viewport edge and continue behind the nav. */
  .home .site-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    border-bottom: 0;
  }

  .home .site-header::after {
    display: none;
  }

  /* ─── Hero Video Background ─────────────────────────────── */
  .hero-video-zone {
    position: relative;
    width: 100%;
    min-height: 90vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: #1B1F4B; /* Dark blue fallback matching company theme */
  }

  .hero-bg-video {
    position: absolute;
    top: 50%;
    left: 50%;
    min-width: 100%;
    min-height: 100%;
    width: auto;
    height: auto;
    z-index: 1;
    transform: translate(-50%, -50%);
    object-fit: cover;
  }

  .hero-video-overlay {
    position: absolute;
    inset: 0;
    background: rgba(27, 31, 75, 0.82); /* Dark blue company theme tint #1B1F4B */
    z-index: 2;
    pointer-events: none;
  }

  .hero-video-zone .hero {
    position: relative;
    z-index: 3;
    width: 100%;
    padding: 80px 24px;
    text-align: left;
  }

  .hero-video-zone .hero-inner {
    max-width: 800px;
    margin: 0;
  }

  /* ─── Kill theme's white hero background / gradient overlays ─── */
  .hero-video-zone .hero,
  .hero-video-zone .hero-inner {
    background: transparent !important;
    background-image: none !important;
    background-color: transparent !important;
    box-shadow: none !important;
  }

  .hero-video-zone .hero::before,
  .hero-video-zone .hero::after,
  .hero-video-zone .hero-inner::before,
  .hero-video-zone .hero-inner::after {
    content: none !important;
    display: none !important;
    background: none !important;
  }
  /* ─────────────────────────────────────────────────────────── */

  .hero-video-zone .hero-inner h1 {
    color: #ffffff;
    font-size: clamp(42px, 6vw, 72px);
    line-height: 1.08;
    margin: 0 0 16px;
    text-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    text-align: left;
    text-transform: none;
  }

  .hero-video-zone .hero-inner h1 .hero-support {
    display: block;
    font-size: .46em;
    font-weight: 500;
    letter-spacing: .16em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .hero-video-zone .hero-inner h1 .hero-emphasis {
    display: block;
    font-size: 1em;
    font-weight: 800;
    letter-spacing: .04em;
    line-height: 1.05;
    text-transform: uppercase;
  }

  @media (max-width: 768px) {
    .hero-video-zone {
      min-height: 60vh;
    }
    .hero-video-zone .hero-inner h1 {
      font-size: clamp(34px, 11vw, 48px);
    }
  }

  /* ─── Mobile: stats always on ONE row ───────────────────── */
    /* ─── Mobile: stats always on ONE row (all phone sizes) ─── */
  @media (max-width: 768px) {
    /* 3 equal columns, can never wrap to a second row */
    body .stats-bar,
    .home .stats-bar {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      grid-auto-flow: column !important;
      grid-template-rows: none !important;
      flex-wrap: nowrap !important;
      align-items: start !important;
      gap: 0 !important;
      padding-left: 10px !important;
      padding-right: 10px !important;
    }

    /* Reset anything the theme does to individual stats (e.g. nth-child spans, 50% widths) */
    body .stats-bar .stat,
    body .stats-bar .stat:nth-child(n),
    .home .stats-bar .stat,
    .home .stats-bar .stat:nth-child(n) {
      grid-column: auto !important;
      grid-row: auto !important;
      flex: none !important;
      width: auto !important;
      min-width: 0 !important;
      max-width: none !important;
      margin: 0 !important;
      padding: 0 4px !important;
      text-align: center !important;
      border: 0 !important;
      box-sizing: border-box;
    }

    /* Remove theme pseudo-element dividers, then draw one clean divider between stats */
    body .stats-bar .stat::before,
    body .stats-bar .stat::after {
      display: none !important;
      content: none !important;
    }

    body .stats-bar .stat + .stat {
      border-left: 1px solid var(--gray-200, #e5e5ea) !important;
    }

    body .stats-bar .stat strong {
      display: block;
      font-size: clamp(16px, 5.4vw, 26px) !important;  /* shrinks on narrow phones */
      line-height: 1.1 !important;
      white-space: nowrap;
    }

    body .stats-bar .stat span {
      display: block;
      font-size: clamp(8px, 2.4vw, 11px) !important;
      line-height: 1.3 !important;
      letter-spacing: .03em !important;   /* theme's wide letter-spacing causes wrapping */
      overflow-wrap: break-word;
      word-break: normal;
    }
  }

  /* ─── Mobile: Relationship-Driven photos all the same size ─── */
  @media (max-width: 768px) {
    .value-card-photo .team-slide-photo {
      display: block !important;
      flex: 0 0 auto !important;         /* text below can't squash or stretch it */
      width: 120px !important;
      height: 120px !important;
      aspect-ratio: 1 / 1;
      overflow: hidden;
    }

    .value-card-photo .team-slide-photo img {
      display: block;
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      object-fit: cover;
      object-position: center top;       /* keeps faces in frame */
    }

    /* Give the slider enough room so the role text never hits the card edge */
    .value-card-photo {
      height: auto !important;
      overflow: visible !important;
      padding-bottom: 28px !important;
    }

    .value-card-photo .team-slider {
      height: 210px !important;          /* 120px photo + up to 3 caption lines */
      min-height: 210px !important;
      overflow: visible !important;
    }

    /* Keep slides inside the card and let long names/roles wrap */
    .value-card-photo .team-slider,
    .value-card-photo .team-slide {
      max-width: 100% !important;
      min-width: 0 !important;
      box-sizing: border-box;
    }

    /* Same caption height for every slide so the card never resizes */
    .value-card-photo .team-slide-caption {
      display: block;
      width: 100%;
      max-width: 100%;
      min-height: 3.6em;
      box-sizing: border-box;
      padding-left: 8px;
      padding-right: 8px;
      white-space: normal !important;
      overflow-wrap: anywhere;
      word-break: break-word;
      text-align: center;
    }

    .value-card-photo .team-slide-caption em {
      display: block;
      max-width: 100%;
      white-space: normal !important;
      overflow-wrap: anywhere;
      line-height: 1.3;
    }
  }

  /* ─── Interest / gate modal ─────────────────────────────── */
  .share-modal {
    position: fixed;
    inset: 0;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(10, 10, 15, 0.55);
    backdrop-filter: blur(2px);
  }

  .share-modal-inner {
    position: relative;
    width: 100%;
    max-width: 460px;
    background: #fff;
    border-radius: 16px;
    padding: 40px 36px 32px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  }

  .share-modal-inner h3 {
    font-size: 22px;
    font-weight: 700;
    color: var(--ink, #14142b);
    margin: 0 0 8px;
  }

  .share-modal-inner > p {
    font-size: 14px;
    color: var(--gray-600, #6b6b7a);
    margin: 0 0 24px;
    line-height: 1.5;
  }

  .share-modal-close {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: var(--gray-100, #f2f2f5);
    color: var(--gray-600, #6b6b7a);
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.15s ease;
  }

  .share-modal-close:hover {
    background: var(--gray-200, #e5e5ea);
  }

  /* Checkbox pills */
  .xag-interest-options {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
  }

  .xag-checkbox {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border: 1.5px solid var(--gray-200, #e5e5ea);
    border-radius: 999px;
    font-size: 14px;
    font-weight: 600;
    color: var(--ink, #14142b);
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .xag-checkbox:has(input:checked) {
    border-color: var(--ink, #14142b);
    background: var(--gray-50, #f8f8fa);
  }

  .xag-checkbox input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: var(--ink, #14142b);
    cursor: pointer;
  }

  #xag-newsletter-other-text {
    width: 100%;
    padding: 12px 14px;
    border: 1.5px solid var(--gray-200, #e5e5ea);
    border-radius: 10px;
    font-size: 14px;
    font-family: inherit;
    margin-bottom: 20px;
    box-sizing: border-box;
  }

  #xag-newsletter-other-text:focus {
    outline: none;
    border-color: var(--ink, #14142b);
  }

  /* Submit button */
  #xag-newsletter-interests-form .btn {
    width: 100%;
    text-align: center;
    justify-content: center;
    padding: 14px 20px;
    font-size: 15px;
    background: #1B1F4B;
    border-color: #1B1F4B;
    color: #fff;
  }

  #xag-newsletter-interests-form .btn:hover {
    background: #14173A;
    border-color: #14173A;
  }

  .xag-form-msg {
    margin: 12px 0 0;
    font-size: 13px;
    text-align: center;
  }

    /* ─── Submit loader ─────────────────────────────────────── */
  #xag-newsletter-interests-form .btn.is-loading {
    pointer-events: none;
    opacity: .85;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .xag-spinner {
    display: inline-block;
    flex: 0 0 auto;
    width: 16px;
    height: 16px;
    margin-right: 10px;
    border: 2.5px solid rgba(255, 255, 255, .35);
    border-top-color: #fff;
    border-radius: 50%;
    animation: xag-spin .7s linear infinite;
  }

  @keyframes xag-spin {
    to { transform: rotate(360deg); }
  }
</style>

<!-- ─── Hero + Video Background ─────────────────────────── -->
<div class="hero-video-zone">
  <?php
  $hero_video = get_field( 'hero_background_video', get_the_ID() );
  if ( $hero_video ) :
    // ACF might return an array or a string URL depending on the field return format setting
    $video_url = is_array( $hero_video ) ? $hero_video['url'] : $hero_video;
  ?>
    <video class="hero-bg-video" autoplay muted loop playsinline>
      <source src="<?php echo esc_url( $video_url ); ?>" type="video/mp4">
    </video>
    <div class="hero-video-overlay"></div>
  <?php endif; ?>

  <section class="hero">
    <div class="hero-inner">
      <h1>
        <span class="typed-line hero-support"><?php echo esc_html( get_field( 'hero_support_1', get_the_ID() ) ?: 'Built on' ); ?></span>
        <span class="typed-line hero-emphasis"><?php echo esc_html( get_field( 'hero_emphasis_1', get_the_ID() ) ?: 'PARTNERSHIP' ); ?></span>
        <span class="typed-line hero-support"><?php echo esc_html( get_field( 'hero_support_2', get_the_ID() ) ?: 'Backed by' ); ?></span>
        <span class="typed-line hero-emphasis"><?php echo esc_html( get_field( 'hero_emphasis_2', get_the_ID() ) ?: 'EXPERIENCE' ); ?></span>
      </h1>

    </div>
  </section>
</div>

<!-- ─── Stats ──────────────────────────────────────────── -->
<div class="stats-bar">
  <div class="stat">
    <strong><?php echo esc_html( get_field( 'stat_1_value', get_the_ID() ) ?: "$502M" ); ?></strong>
    <span><?php echo wp_kses_post( get_field( 'stat_1_label', get_the_ID() ) ?: "Properties<br>Represented" ); ?></span>
  </div>
  <div class="stat">
    <strong><?php echo esc_html( get_field( 'stat_2_value', get_the_ID() ) ?: "25+" ); ?></strong>
    <span><?php echo wp_kses_post( get_field( 'stat_2_label', get_the_ID() ) ?: "Years<br>in Houston" ); ?></span>
  </div>
  <div class="stat">
    <strong><?php echo esc_html( get_field( 'stat_3_value', get_the_ID() ) ?: "—" ); ?></strong>
    <span><?php echo wp_kses_post( get_field( 'stat_3_label', get_the_ID() ) ?: "Your Metric<br>Here" ); ?></span>
  </div>
</div>

<!-- ─── What Makes Us Special ──────────────────────────── -->
<section class="value-section" id="about">
  <div class="value-inner">
    <div class="value-left">
      <h2><?php echo esc_html( get_field( 'value_heading', get_the_ID() ) ?: "What makes us special" ); ?></h2>
      <p class="value-copy"><?php echo esc_html( get_field( 'value_copy', get_the_ID() ) ?: "Clients don't get passed into a generic intake queue. Our team stays close to the strategy, the follow-up, and the deal path from listing to close." ); ?></p>
      <a href="<?php echo esc_url( home_url( "/index.php/company/" ) ); ?>" class="btn btn-dark">Meet the team <span aria-hidden="true">›</span></a>
    </div>

    <div class="value-cards">

      <!-- 1 — Relationship-Driven (full width, at the top) -->
      <div class="value-card value-card-photo">
        <div class="value-card-photo-text">
          <span class="icon-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 12l4-4 4 3 3-3 4 4" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 12v6h18v-6" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <h4><?php echo esc_html( get_field( 'value_card_1_heading', get_the_ID() ) ?: "Relationship-Driven Execution." ); ?></h4>
          <p><?php echo esc_html( get_field( 'value_card_1_copy', get_the_ID() ) ?: "The best sites often move through people. Our network helps the right conversations happen earlier — and keeps deal momentum from the first call to closing." ); ?></p>
        </div>
        <div class="team-slider" aria-hidden="true">
          <?php
          $xag_home_team = new WP_Query( array(
            'post_type'      => 'team_member',
            'posts_per_page' => 6,
            'meta_key'       => 'display_order',
            'orderby'        => 'meta_value_num',
            'order'          => 'ASC',
          ) );

          if ( $xag_home_team->have_posts() ) :
            $xag_slide_i = 0;
            while ( $xag_home_team->have_posts() ) : $xag_home_team->the_post();
              $xag_team_role = get_field( 'team_role' );
          ?>
          <div class="team-slide<?php echo ( 0 === $xag_slide_i ) ? ' active' : ''; ?>">
            <span class="team-slide-photo">
              <?php if ( has_post_thumbnail() ) : ?>
                <?php the_post_thumbnail( 'thumbnail', array( 'alt' => get_the_title() ) ); ?>
              <?php endif; ?>
            </span>
            <span class="team-slide-caption"><?php the_title(); ?><?php if ( $xag_team_role ) : ?><em><?php echo esc_html( $xag_team_role ); ?></em><?php endif; ?></span>
          </div>
          <?php
              $xag_slide_i++;
            endwhile;
            wp_reset_postdata();
          endif;
          ?>
        </div>
      </div>

      <!-- 2 — Houston Roots -->
      <div class="value-card">
        <span class="icon-badge">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z" stroke="white" stroke-width="1.6"/><circle cx="12" cy="10" r="2.4" stroke="white" stroke-width="1.6"/></svg>
        </span>
        <h4><?php echo esc_html( get_field( 'value_card_2_heading', get_the_ID() ) ?: "Houston Roots. Local Insight." ); ?></h4>
        <p><?php echo esc_html( get_field( 'value_card_2_copy', get_the_ID() ) ?: "Deep local knowledge helps us understand the owners, corridors, and growth patterns shaping the market." ); ?></p>
      </div>

      <!-- 3 — Development Side Experience -->
      <div class="value-card">
        <span class="icon-badge">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 21V10l9-6 9 6v11" stroke="white" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 21v-6h6v6" stroke="white" stroke-width="1.6" stroke-linejoin="round"/></svg>
        </span>
        <h4><?php echo esc_html( get_field( 'value_card_3_heading', get_the_ID() ) ?: "Development-Side Experience." ); ?></h4>
        <p><?php echo esc_html( get_field( 'value_card_3_copy', get_the_ID() ) ?: "We think through site potential, capital decisions, and timing with an owner-aware perspective." ); ?></p>
      </div>

    </div>
  </div>
</section>

<!-- ─── Partner logos ───────────────────────────────────── -->
<section class="gallery-section">
  <h2><?php echo esc_html( get_field( 'partners_heading', get_the_ID() ) ?: "Partners we have worked with" ); ?></h2>
  <div class="gallery-track">
    <div class="gallery-track-inner">
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/01.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/02.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/03.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/04.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/05.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/06.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/07.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/08.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/09.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/10.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/11.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/12.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/13.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/14.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/15.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/16.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/17.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/18.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/19.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/20.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/21.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/22.jpg" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/23.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/24.jpg" alt="Client or tenant brand logo" loading="lazy"></div>
      <div class="gallery-item"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/25.png" alt="Client or tenant brand logo" loading="lazy"></div>
      <!-- duplicates for seamless scroll -->
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/01.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/02.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/03.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/04.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/05.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/06.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/07.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/08.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/09.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/10.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/11.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/12.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/13.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/14.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/15.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/16.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/17.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/18.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/19.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/20.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/21.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/22.jpg" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/23.png" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/24.jpg" alt="brand" loading="lazy"></div>
      <div class="gallery-item" aria-hidden="true"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/gallery/25.png" alt="brand" loading="lazy"></div>
    </div>
  </div>
</section>

<!-- ─── Featured properties ────────────────────────────── -->
<section class="properties-section" id="properties">
  <div class="section-inner">

    <div class="section-head section-head-center">
      <div><h2><?php echo esc_html( get_field( 'featured_properties_heading', get_the_ID() ) ?: "Featured Properties" ); ?></h2></div>
      <div class="section-head-actions">
        <a href="<?php echo esc_url( get_post_type_archive_link( 'property' ) ); ?>" class="link-arrow">View all properties <span aria-hidden="true">›</span></a>
      </div>
    </div>

    <div class="properties-carousel">
      <div class="properties-track" id="properties-track">
        <?php
        $xag_featured = new WP_Query( array(
          'post_type'      => 'property',
          'posts_per_page' => 8,
          'meta_key'       => 'featured_order',
          'orderby'        => array(
            'meta_value_num' => 'ASC',
            'date'           => 'DESC',
          ),
          'meta_query'     => array(
            array(
              'key'     => 'featured',
              'value'   => '1',
              'compare' => '=',
            ),
          ),
        ) );

        if ( $xag_featured->have_posts() ) :
          while ( $xag_featured->have_posts() ) : $xag_featured->the_post();
            $availability = get_field( 'availability' );
            $ptype        = get_field( 'property_type' );
            $price        = get_field( 'price' );
            $address      = get_field( 'property_address' );
        ?>
        <a href="<?php the_permalink(); ?>" class="listing-card">
          <div class="listing-thumb">
            <?php if ( has_post_thumbnail() ) : ?>
              <?php the_post_thumbnail( 'medium_large' ); ?>
            <?php endif; ?>
            <?php if ( $availability ) : ?><span class="badge-tag"><?php echo esc_html( $availability ); ?></span><?php endif; ?>
          </div>
          <div class="listing-body">
            <h4><?php the_title(); ?></h4>
            <?php if ( $address ) : ?><p class="listing-loc">📍 <?php echo esc_html( $address ); ?></p><?php endif; ?>
            <?php if ( $ptype ) : ?><p class="listing-specs"><?php echo esc_html( $ptype ); ?></p><?php endif; ?>
          </div>
        </a>
        <?php
          endwhile;
          wp_reset_postdata();
        else :
        ?>
          <p>No featured properties selected yet — check the <strong>Featured</strong> toggle on a property to show it here.</p>
        <?php endif; ?>
      </div>
    </div>
  </div>
</section>

<!-- ─── CTA ─────────────────────────────────────────────── -->
<section class="cta-section">
  <div class="cta-inner">
    <h2><?php echo esc_html( get_field( 'cta_heading', get_the_ID() ) ?: "Connect with us now" ); ?></h2>
    <p class="cta-copy"><?php echo esc_html( get_field( 'cta_copy', get_the_ID() ) ?: "Have questions? Our team is ready to guide you. Connect today and start your next commercial real estate move." ); ?></p>
    <div class="cta-actions">
      <a href="<?php echo esc_url( home_url( "/index.php/company/" ) ); ?>" class="btn btn-ghost">Meet the Team</a>
      <a href="<?php echo esc_url( home_url( "/index.php/contact/" ) ); ?>" class="btn btn-dark">Contact the Team <span aria-hidden="true">›</span></a>
    </div>
  </div>
</section>

<!-- ─── Testimonials ───────────────────────────────────── -->
<section class="testimonials-section">
  <div class="section-inner">
    <div class="section-head section-head-center">
      <div><h2><?php echo esc_html( get_field( 'testimonials_heading', get_the_ID() ) ?: "What clients say" ); ?></h2></div>
    </div>
   <?php echo do_shortcode('[trustindex no-registration=google]'); ?>
    </div>
  </div>
</section>


<!-- ─── Newsletter ─────────────────────────────────────── -->
<section class="page-section" style="padding-top:0;">
  <div class="section-inner">
    <div class="offmarket-section">
      <div>
        <h2><?php echo esc_html( get_field( 'newsletter_heading', get_the_ID() ) ?: "New listings and submarket data, once a month." ); ?></h2>
        <p><?php echo esc_html( get_field( 'newsletter_subtext', get_the_ID() ) ?: "Sign up for the XAG Properties newsletter — no spam, just the deals and data worth knowing about." ); ?></p>
      </div>
      <form class="search-bar" id="xag-newsletter-form" style="margin:0;background:rgba(255,255,255,0.95);">
        <div class="search-field" style="text-align:left;">
          <label for="newsletter-email" style="color:var(--gray-600);">Email address</label>
          <input id="newsletter-email" name="email" type="email" placeholder="you@company.com" required style="border:none;background:transparent;font-size:14px;font-weight:600;color:var(--ink);width:100%;padding:0;font-family:inherit;">
        </div>
        <button type="submit" class="search-btn" aria-label="Sign up">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </form>

      <!-- Interests modal — opens after email entry; nothing is saved until this is submitted -->
      <div class="share-modal" id="xag-newsletter-interests-modal" hidden>
        <div class="share-modal-inner">
          <button type="button" class="share-modal-close" aria-label="Close">&times;</button>
          <h3>What are you interested in?</h3>
          <p>Select all that apply — we'll tailor what we send you.</p>
          <form id="xag-newsletter-interests-form">
            <div class="xag-interest-options">
              <label class="xag-checkbox"><input type="checkbox" name="interests[]" value="Retail"> Retail</label>
              <label class="xag-checkbox"><input type="checkbox" name="interests[]" value="Industrial"> Industrial</label>
              <label class="xag-checkbox"><input type="checkbox" name="interests[]" value="Land"> Land</label>
              <label class="xag-checkbox"><input type="checkbox" name="interests[]" value="Other"> Other</label>
            </div>
            <input type="text" id="xag-newsletter-other-text" placeholder="Tell us more..." style="display:none;">
            <button type="submit" class="btn btn-dark">Sign me up</button>
            <p class="xag-form-msg" id="xag-newsletter-interests-msg"></p>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>

<script>
(function () {
  var FORM_ID = 'xag-newsletter-interests-form';
  var MIN_MS = 700;      // spinner stays visible at least this long
  var MAX_MS = 20000;    // safety net: never spin forever
  var loading = false, startedAt = 0, maxTimer = null, btn = null, spinner = null;

  function start(button) {
    if (loading || !button) return;
    loading = true;
    btn = button;
    startedAt = Date.now();
    spinner = document.createElement('span');
    spinner.className = 'xag-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    btn.insertBefore(spinner, btn.firstChild);
    btn.classList.add('is-loading');
    btn.setAttribute('aria-busy', 'true');
    clearTimeout(maxTimer);
    maxTimer = setTimeout(stop, MAX_MS);
  }

  function stop() {
    if (!loading) return;
    var wait = Math.max(0, MIN_MS - (Date.now() - startedAt));
    setTimeout(function () {
      if (!loading) return;
      loading = false;
      clearTimeout(maxTimer);
      if (spinner && spinner.parentNode) spinner.parentNode.removeChild(spinner);
      btn.classList.remove('is-loading');
      btn.removeAttribute('aria-busy');
    }, wait);
  }

  // Start: on click of "Sign me up" OR on form submit (capture = runs before your handler)
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#' + FORM_ID + ' button[type="submit"]');
    if (b) start(b);
  }, true);

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === FORM_ID) {
      start(e.target.querySelector('button[type="submit"]'));
    }
  }, true);

  // Stop: when your handler writes a success/error message
  var msg = document.getElementById('xag-newsletter-interests-msg');
  if (msg) {
    new MutationObserver(function () {
      if (msg.textContent.trim() !== '') stop();
    }).observe(msg, { childList: true, characterData: true, subtree: true });
  }

  // Stop: when a fetch started during loading finishes
  if (window.fetch) {
    var origFetch = window.fetch;
    window.fetch = function () {
      var p = origFetch.apply(this, arguments);
      if (loading) p.then(stop, stop);
      return p;
    };
  }

  // Stop: when an XMLHttpRequest started during loading finishes
  var origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function () {
    if (loading) this.addEventListener('loadend', stop);
    return origSend.apply(this, arguments);
  };

  // Stop: jQuery AJAX
  if (window.jQuery) window.jQuery(document).on('ajaxComplete', stop);
})();
</script>
<?php get_footer(); ?>