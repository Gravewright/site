// An original, illustrative tabletop vignette; not an application screenshot.
export function tabletopScene(copy) {
  return `<section class="tabletop-scene shell" data-tabletop aria-labelledby="tabletop-title" data-result="${copy.tabletopResult}">
    <div class="tabletop-copy">
      <p class="section-label">${copy.tabletopLabel}</p>
      <h2 id="tabletop-title">${copy.tabletopTitle}</h2>
      <p>${copy.tabletopCopy}</p>
      <div class="tabletop-controls" hidden>
        <button class="button button-secondary" type="button" data-play-turn>${copy.tabletopPlay}<span aria-hidden="true"> ↗</span></button>
        <span class="tabletop-result" role="status" aria-atomic="true" data-turn-result>${copy.tabletopReady}</span>
      </div>
    </div>
    <div class="tabletop-board" aria-hidden="true">
      <svg class="tabletop-plan" viewBox="0 0 600 280" fill="none">
        <defs>
          <pattern id="tabletop-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="currentColor" stroke-opacity=".12"/></pattern>
          <radialGradient id="tabletop-glow"><stop stop-color="#e8ca91" stop-opacity=".2"/><stop offset=".55" stop-color="#d5ab60" stop-opacity=".06"/><stop offset="1" stop-color="#d5ab60" stop-opacity="0"/></radialGradient>
        </defs>
        <path fill="url(#tabletop-grid)" d="M0 0H600V280H0z"/>
        <circle class="tabletop-light" cx="340" cy="100" r="96" fill="url(#tabletop-glow)"/>
        <path class="tabletop-walls" d="M40 240V80H200V40H440V160H560V240H360V200H240V240H40Z M48 232V88H208V48H432V168H552V232H368V192H232V232H48Z"/>
        <path class="tabletop-route" d="M100 180H220V100H340"/>
        <circle cx="340" cy="100" r="18" class="tabletop-destination"/>
        <path d="M332 100H348M340 92V108" stroke="currentColor"/>
        <path d="M65 120H90M65 128H90M65 136H90M65 144H90" stroke="currentColor" opacity=".35"/>
        <g class="tabletop-token tabletop-token--sword">
          <circle r="18"/><circle class="tabletop-token-rim" r="15"/>
          <svg x="-11" y="-11" width="22" height="22" viewBox="0 0 32 32" fill="none"><path d="M12 20L23 5L26 6L27 9L16 24M9 17L20 26M8 25L12 21M6 27L8 25"/></svg>
        </g>
        <g class="tabletop-token tabletop-token--star">
          <circle r="18"/><circle class="tabletop-token-rim" r="15"/>
          <svg x="-11" y="-11" width="22" height="22" viewBox="0 0 32 32" fill="none"><path d="M16 5L19 13L27 16L19 19L16 27L13 19L5 16L13 13Z"/></svg>
        </g>
        <g class="tabletop-token tabletop-token--shield">
          <circle r="18"/><circle class="tabletop-token-rim" r="15"/>
          <svg x="-11" y="-11" width="22" height="22" viewBox="0 0 32 32" fill="none"><path d="M16 5L25 9V16Q25 22 16 27Q7 22 7 16V9Z M16 10V21M11 15H21"/></svg>
        </g>
        <g class="tabletop-die" transform="translate(472 172)">
          <svg data-die-shape width="56" height="56" viewBox="0 0 100 100" fill="none"><path class="tabletop-die-face" d="M50 4L90 27V73L50 96L10 73V27Z"/><path d="M50 4L74 64H26L50 4Z M10 27L26 64L10 73M90 27L74 64L90 73M26 64L50 96L74 64M10 27L50 4L90 27M10 73L50 96L90 73"/></svg>
          <text x="28" y="30" text-anchor="middle" dominant-baseline="middle" data-die-value>20</text>
        </g>
      </svg>
    </div>
  </section>`;
}
