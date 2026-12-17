/**
 * Home Page (#/home)
 */

import { FOODS } from '../../data/foods.js';
import { getAllRecipes } from '../store.js';
import { escapeHtml, getDayOfYear, getGreeting } from '../utils.js';
import { createRecipeCard, renderApproxBadge, renderBasisBadge } from '../components/card.js';
import { renderCalculatorWidget } from '../components/calculator.js';

const GENTLE_LINES = [
  'Small, steady meals go a long way — feed yourself with kindness today.',
  'Balanced eating is built one simple plate at a time, even on busy study days.',
  'Progress looks like adding nourishing foods, never punishing yourself.',
  'A little protein, colour, and water in each part of the day keeps energy steady.',
  'Listen to your hunger and comfort — your kitchen works for your real student life.'
];

export function renderHomePage(container, { foodsMap }) {
  const now = new Date();
  const dayIndex = getDayOfYear(now);
  const greeting = getGreeting(now);
  const gentleLine = GENTLE_LINES[dayIndex % GENTLE_LINES.length];

  const allRecipes = getAllRecipes();
  const recipeOfDay = allRecipes[dayIndex % allRecipes.length];
  const foodOfDay = FOODS[dayIndex % FOODS.length];

  const marqueeText = 'EAT SIMPLE • PROTEIN FIRST • EASY RECIPES • BALANCED PLATES •';

  container.innerHTML = `
    <section class="hero-editorial" aria-labelledby="home-greeting">
      <div>
        <span class="page-eyebrow">Indian Student Wellness Zine</span>
        <div class="hero-headline-row">
          <h1 id="home-greeting">
            ${escapeHtml(greeting)} — <span class="hl-butter">eat well,</span>
            <span class="serif-accent">simply.</span>
          </h1>
          <span class="speech-sticker">simple, filling, student-friendly</span>
        </div>
        <p class="page-lead">${escapeHtml(gentleLine)}</p>
        <div class="hero-actions">
          <a href="#/recipes" class="btn btn-primary">Explore ${allRecipes.length} Recipes</a>
        </div>
      </div>

      <div class="hero-visual-panel" aria-label="Playful kitchen notes">
        <div class="floating-stickers" aria-hidden="true">
          <span class="float-sticker">🍒</span>
          <span class="float-sticker">🥑</span>
          <span class="float-sticker">🥚</span>
          <span class="float-sticker">🌿</span>
        </div>
        <p style="font-family:var(--font-display); font-weight:800; font-size:1.15rem; margin:0;">
          No calorie-counting stress — <span class="serif-accent hl-peach">just real food.</span>
        </p>
        <p class="muted" style="font-size:0.9rem; margin:0;">
          Check raw vs. cooked protein in seconds, filter budget-friendly Indian dishes, and build balanced plates.
        </p>
      </div>
    </section>

    <div class="marquee-band" aria-label="Wellness highlights ticker">
      <div class="marquee-track">
        <span class="marquee-item">${marqueeText}</span>
        <span class="marquee-item">${marqueeText}</span>
        <span class="marquee-item" aria-hidden="true">${marqueeText}</span>
        <span class="marquee-item" aria-hidden="true">${marqueeText}</span>
      </div>
    </div>

    <section aria-labelledby="quick-nav-heading">
      <div class="section-heading">
        <div>
          <span class="mono-label">Jump right in</span>
          <h2 id="quick-nav-heading" style="margin:0;">Explore <span class="serif-accent hl-sage">nutriG</span></h2>
        </div>
        <div class="carousel-controls" aria-label="Carousel navigation">
          <button type="button" class="icon-btn" id="carousel-prev" aria-label="Scroll cards left">←</button>
          <button type="button" class="icon-btn" id="carousel-next" aria-label="Scroll cards right">→</button>
        </div>
      </div>

      <div class="carousel-track" id="home-carousel">
        <article class="carousel-card carousel-card--butter">
          <span class="carousel-emoji" aria-hidden="true">🥣</span>
          <h3 class="carousel-title">Foods <span class="serif-accent">Database</span></h3>
          <p class="carousel-desc">${FOODS.length} Indian-focused foods with raw, dry, and cooked estimates.</p>
          <a href="#/foods" class="btn btn-secondary btn-sm">Browse Foods</a>
        </article>

        <article class="carousel-card carousel-card--peach">
          <span class="carousel-emoji" aria-hidden="true">🍳</span>
          <h3 class="carousel-title">Student <span class="serif-accent">Recipes</span></h3>
          <p class="carousel-desc">${allRecipes.length} everyday dishes with live per-serving protein math.</p>
          <a href="#/recipes" class="btn btn-secondary btn-sm">See Recipes</a>
        </article>

        <article class="carousel-card carousel-card--sage">
          <span class="carousel-emoji" aria-hidden="true">🥗</span>
          <h3 class="carousel-title">Meal <span class="serif-accent">Builder</span></h3>
          <p class="carousel-desc">Combine staples across meals and watch protein &amp; fibre add up.</p>
          <a href="#/meal-builder" class="btn btn-secondary btn-sm">Build a Meal</a>
        </article>

        <article class="carousel-card carousel-card--sky">
          <span class="carousel-emoji" aria-hidden="true">🧮</span>
          <h3 class="carousel-title">Protein <span class="serif-accent">Calculator</span></h3>
          <p class="carousel-desc">Convert grams or katori servings into quick macro estimates.</p>
          <a href="#/foods" class="btn btn-secondary btn-sm">Open Calculator</a>
        </article>

        <article class="carousel-card carousel-card--blush">
          <span class="carousel-emoji" aria-hidden="true">🤍</span>
          <h3 class="carousel-title">Saved &amp; <span class="serif-accent">Backup</span></h3>
          <p class="carousel-desc">Keep favourite recipes, kitchen notes, and JSON backups.</p>
          <a href="#/favorites" class="btn btn-secondary btn-sm">View Saved</a>
        </article>
      </div>
    </section>

    <hr class="section-divider">

    <section class="grid-2" aria-label="Daily highlights">
      <div>
        <div class="section-heading" style="margin-block-start:0;">
          <h2>Recipe <span class="serif-accent hl-peach">of the Day</span></h2>
          <a href="#/recipes" class="mono-label">All recipes →</a>
        </div>
        <div id="home-rotd-slot"></div>
      </div>

      <div style="display:flex; flex-direction:column; gap:1.1rem;">
        <div class="card card-soft-sky">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
            <div>
              <span class="sticker sticker-butter" style="margin-block-end:0.4rem;">Food of the Day</span>
              <h2 style="margin-block-end:0.4rem;">${escapeHtml(foodOfDay.name)}</h2>
            </div>
            ${renderBasisBadge(foodOfDay.basis)}
          </div>
          <p class="muted" style="font-size:0.92rem;">
            Per 100 g (${escapeHtml(foodOfDay.basis)}):
            <strong>${foodOfDay.per100g.protein ?? '–'} g protein</strong>,
            ${foodOfDay.per100g.calories ?? '–'} kcal,
            ${foodOfDay.per100g.fibre ?? '–'} g fibre.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-block-end:0.85rem;">
            ${renderApproxBadge(foodOfDay.approx)}
            <span class="badge badge-neutral">${escapeHtml(foodOfDay.category)}</span>
          </div>
          <a href="#/foods" class="btn btn-secondary btn-sm">Open Foods Calculator</a>
        </div>

        <div class="card" aria-labelledby="quick-calc-heading">
          <span class="sticker sticker-sky" style="margin-block-end:0.5rem;">Quick Calculator</span>
          <h2 id="quick-calc-heading">Portion <span class="serif-accent">Protein</span> Check</h2>
          <p class="muted" style="font-size:0.9rem;">
            Pick any food and enter grams to estimate protein (check raw, dry, or cooked!).
          </p>
          <div id="home-calc-slot"></div>
        </div>
      </div>
    </section>

    <div class="marquee-band marquee-band--sage" aria-hidden="true">
      <div class="marquee-track">
        <span class="marquee-item">HALF PLATE VEGGIES • QUARTER PROTEIN • QUARTER GRAINS • WATER &amp; HEALTHY FATS •</span>
        <span class="marquee-item">HALF PLATE VEGGIES • QUARTER PROTEIN • QUARTER GRAINS • WATER &amp; HEALTHY FATS •</span>
      </div>
    </div>

    <section class="card" aria-labelledby="balanced-plate-heading">
      <span class="sticker sticker-sage" style="margin-block-end:0.5rem;">Visual Guide</span>
      <h2 id="balanced-plate-heading">How to Build a <span class="serif-accent hl-butter">Balanced Plate</span></h2>
      <p class="muted">
        No calorie counting needed — picture your thali or bowl in three friendly sections plus a touch of healthy fat.
      </p>
      <div class="balanced-plate-wrap">
        <div class="plate-diagram" role="img" aria-label="Balanced plate diagram: half vegetables and salad, one quarter protein, one quarter whole grains and carbs">
          <div class="plate-veg">
            <span style="font-size:1.35rem;" aria-hidden="true">🥬🍅</span>
            <span>½ Plate<br>Veggies</span>
          </div>
          <div class="plate-protein">
            <span style="font-size:1.2rem;" aria-hidden="true">🫘🥚</span>
            <span>¼ Plate<br>Protein</span>
          </div>
          <div class="plate-carbs">
            <span style="font-size:1.2rem;" aria-hidden="true">🍚🫓</span>
            <span>¼ Plate<br>Grains</span>
          </div>
        </div>
        <div class="plate-legend">
          <div class="callout">
            <strong>½ Vegetables &amp; Fruit:</strong> Sabzi, palak, bhindi, kachumber salad, cucumber, carrot, or a fresh fruit side.
          </div>
          <div class="callout">
            <strong>¼ Protein Anchor:</strong> Dal, rajma, chole, paneer, curd, tofu, soya chunks, eggs, chicken, or fish.
          </div>
          <div class="callout">
            <strong>¼ Carbs &amp; Grains:</strong> Whole wheat roti, rice, poha, millets, oats, or sweet potato for study energy.
          </div>
          <div class="callout">
            <strong>+ Healthy Fats &amp; Hydration:</strong> 1–2 tsp cooking oil/ghee, nuts or seeds, plus water or chaas alongside.
          </div>
        </div>
      </div>
    </section>
  `;

  container.querySelector('#home-rotd-slot').appendChild(createRecipeCard(recipeOfDay, foodsMap));
  container.querySelector('#home-calc-slot').appendChild(
    renderCalculatorWidget(FOODS, { initialFoodId: 'paneer-commercial', initialGrams: 100, compact: true })
  );

  const track = container.querySelector('#home-carousel');
  const prevBtn = container.querySelector('#carousel-prev');
  const nextBtn = container.querySelector('#carousel-next');
  if (track && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -280, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 280, behavior: 'smooth' });
    });
  }
}
