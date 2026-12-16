/**
 * Home Page (#/home)
 */

import { FOODS } from '../../data/foods.js';
import { RECIPES } from '../../data/recipes.js';
import { NUTRIENTS } from '../../data/nutrients.js';
import { escapeHtml, getDayOfYear, getGreeting } from '../utils.js';
import { createRecipeCard, renderApproxBadge, renderBasisBadge } from '../components/card.js';
import { renderCalculatorWidget } from '../components/calculator.js';
import { renderChecklistWidget } from '../components/checklistWidget.js';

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

  const recipeOfDay = RECIPES[dayIndex % RECIPES.length];
  const foodOfDay = FOODS[dayIndex % FOODS.length];
  const nutrientOfDay = NUTRIENTS[dayIndex % NUTRIENTS.length];

  container.innerHTML = `
    <section class="hero-banner" aria-labelledby="home-greeting">
      <div>
        <span class="page-eyebrow">Your everyday Indian wellness hub</span>
        <h1 id="home-greeting">${escapeHtml(greeting)} 🌿</h1>
        <p class="page-lead">${escapeHtml(gentleLine)}</p>
        <div class="hero-actions">
          <a href="#/recipes" class="btn btn-primary">Explore 32 Recipes</a>
          <a href="#/meal-builder" class="btn btn-secondary">Build Today’s Meals</a>
          <a href="#/foods" class="btn btn-ghost">Browse Food Values</a>
        </div>
      </div>
      <div class="card card-soft-sage" aria-label="Quick nutrition note">
        <p style="font-weight:700; color:var(--deep-sage); margin-block-end:0.35rem;">Today’s Spotlight Nutrient: ${escapeHtml(nutrientOfDay.emoji)} ${escapeHtml(nutrientOfDay.name)}</p>
        <p style="font-size:0.92rem;">${escapeHtml(nutrientOfDay.tagline)}</p>
        <p class="muted" style="font-size:0.84rem; margin-block-end:0.65rem;">
          Try including: ${escapeHtml(nutrientOfDay.indianSources[0])}
        </p>
        <a href="#/nutrients" class="btn btn-secondary btn-sm">Read Nutrient Guide</a>
      </div>
    </section>

    <section aria-labelledby="quick-nav-heading">
      <div class="section-heading">
        <h2 id="quick-nav-heading">Explore nutriG</h2>
      </div>
      <div class="grid-quick-nav">
        <a href="#/foods" class="quick-nav-card">
          <span class="quick-nav-emoji" aria-hidden="true">🥣</span>
          <span class="quick-nav-title">Foods Database</span>
          <span class="quick-nav-desc">${FOODS.length} Indian-focused foods &amp; calculator</span>
        </a>
        <a href="#/recipes" class="quick-nav-card">
          <span class="quick-nav-emoji" aria-hidden="true">🍳</span>
          <span class="quick-nav-title">Recipes</span>
          <span class="quick-nav-desc">${RECIPES.length} student-friendly dishes</span>
        </a>
        <a href="#/nutrients" class="quick-nav-card">
          <span class="quick-nav-emoji" aria-hidden="true">🌱</span>
          <span class="quick-nav-title">Nutrients Guide</span>
          <span class="quick-nav-desc">Macros, micros &amp; ICMR-NIN RDAs</span>
        </a>
        <a href="#/meal-builder" class="quick-nav-card">
          <span class="quick-nav-emoji" aria-hidden="true">🥗</span>
          <span class="quick-nav-title">Meal Builder</span>
          <span class="quick-nav-desc">Combine foods &amp; see live totals</span>
        </a>
        <a href="#/checklist" class="quick-nav-card">
          <span class="quick-nav-emoji" aria-hidden="true">✅</span>
          <span class="quick-nav-title">Daily Checklist</span>
          <span class="quick-nav-desc">Kind daily nourishment habits</span>
        </a>
        <a href="#/bloating" class="quick-nav-card">
          <span class="quick-nav-emoji" aria-hidden="true">🫖</span>
          <span class="quick-nav-title">Bloating Guide</span>
          <span class="quick-nav-desc">Dal prep, fibre tips &amp; journal</span>
        </a>
      </div>
    </section>

    <section class="grid-2" style="margin-block-start:2rem;" aria-label="Daily highlights">
      <div>
        <div class="section-heading" style="margin-block-start:0;">
          <h2>Recipe of the Day</h2>
          <a href="#/recipes">All recipes →</a>
        </div>
        <div id="home-rotd-slot"></div>
      </div>

      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div class="card card-soft-peach">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
            <div>
              <span class="page-eyebrow">Food of the Day</span>
              <h2 style="margin-block-end:0.4rem;">${escapeHtml(foodOfDay.name)}</h2>
            </div>
            ${renderBasisBadge(foodOfDay.basis)}
          </div>
          <p class="muted" style="font-size:0.9rem;">
            Per 100 g (${escapeHtml(foodOfDay.basis)}):
            <strong>${foodOfDay.per100g.protein ?? '–'} g protein</strong>,
            ${foodOfDay.per100g.calories ?? '–'} kcal,
            ${foodOfDay.per100g.fibre ?? '–'} g fibre.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-block-end:0.75rem;">
            ${renderApproxBadge(foodOfDay.approx)}
            <span class="badge badge-neutral">${escapeHtml(foodOfDay.category)}</span>
          </div>
          <a href="#/foods" class="btn btn-secondary btn-sm">Open Foods Calculator</a>
        </div>

        <div class="card" aria-labelledby="quick-calc-heading">
          <h2 id="quick-calc-heading">Quick Protein Calculator</h2>
          <p class="muted" style="font-size:0.88rem;">
            Pick any food and enter grams to estimate protein (check whether it is raw, dry, or cooked!).
          </p>
          <div id="home-calc-slot"></div>
        </div>
      </div>
    </section>

    <section class="card" style="margin-block-start:2rem;" aria-labelledby="balanced-plate-heading">
      <h2 id="balanced-plate-heading">How to Build a Balanced Indian Plate</h2>
      <p class="muted">
        No calorie counting needed — picture your thali or bowl in three friendly sections plus a touch of healthy fat.
      </p>
      <div class="balanced-plate-wrap">
        <div class="plate-diagram" role="img" aria-label="Balanced plate diagram: half vegetables and salad, one quarter protein, one quarter whole grains and carbs">
          <div class="plate-veg">
            <span style="font-size:1.35rem;" aria-hidden="true">🥬🍅</span>
            <span>½ Plate<br>Veggies &amp; Salad</span>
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
            <strong>½ Vegetables &amp; Fruit:</strong> Sabzi, palak, bhindi, kachumber salad, cucumber, carrot, or a fresh fruit side for fibre and micronutrients.
          </div>
          <div class="callout">
            <strong>¼ Protein Anchor:</strong> Dal, rajma, chole, paneer, curd, tofu, soya chunks, eggs, chicken, or fish so meals keep you full.
          </div>
          <div class="callout">
            <strong>¼ Carbs &amp; Grains:</strong> Whole wheat roti, rice, poha, millets, oats, or sweet potato for steady study energy.
          </div>
          <div class="callout">
            <strong>+ Healthy Fats &amp; Hydration:</strong> 1–2 tsp cooking oil/ghee, nuts or seeds, plus water or chaas alongside.
          </div>
        </div>
      </div>
    </section>

    <section class="card" style="margin-block-start:1.5rem;" aria-labelledby="home-checklist-heading">
      <div class="section-heading" style="margin-block-start:0;">
        <h2 id="home-checklist-heading">Today’s Gentle Checklist</h2>
        <a href="#/checklist">Open full checklist →</a>
      </div>
      <div id="home-checklist-slot"></div>
    </section>
  `;

  container.querySelector('#home-rotd-slot').appendChild(createRecipeCard(recipeOfDay, foodsMap));
  container.querySelector('#home-calc-slot').appendChild(
    renderCalculatorWidget(FOODS, { initialFoodId: 'paneer-commercial', initialGrams: 100, compact: true })
  );
  container.querySelector('#home-checklist-slot').appendChild(renderChecklistWidget({ showHints: false }));
}
