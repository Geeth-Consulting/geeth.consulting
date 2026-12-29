import { Component, input } from '@angular/core';

/** A drawing of what a product does, by product id. Decorative: the text beside it says the same. */
@Component({
  selector: 'app-product-visual',
  host: { style: 'display: contents' },
  template: `
    @switch (product()) {
      @case ('world') {
        <div class="visual" aria-hidden="true">
          <div class="signin">
            <strong>Sign in once</strong>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14L6 11H10L13 14V18L10 21H6L3 18ZM11.5 12.5L20 4M16.5 7.5L19.5 10.5" /></svg>
              Use a passkey
            </span>
            <span>Use a security key</span>
          </div>
        </div>
      }
      @case ('design') {
        <!-- A house plan on the design canvas -->
        <div class="visual" aria-hidden="true">
          <svg viewBox="0 0 640 280" fill="none" stroke="currentColor">
            <g class="fine appear">
              <path d="M60 22H580M60 16v12M580 16v12M330 16v12" />
              <path d="M96 78h112v40H96zM96 78v40M152 78v40M120 142h64v30h-64z" />
              <path d="M352 62h66v24h-66zM434 62h122v24H434zM470 66h16v16h-16zM504 66h16v16h-16z" />
              <path d="M364 172h88v78h-88zM364 172h88v22h-88zM374 176h30v14h-30zM412 176h30v14h-30z" />
              <path d="M536 176h36v26h-36zM504 226a12 14 0 1 0 24 0a12 14 0 1 0 -24 0" />
            </g>
            <path class="draw" pathLength="1" stroke-width="7" stroke-linejoin="miter" d="M130 260H60V44H120M210 44H330V104M330 144V260H190M330 44H580V260H330M330 144H400M446 144H580M480 144V176M480 216V260" />
            <path stroke-width="2.5" d="M120 41H210M120 47H210" />
            <path class="appear" stroke-width="1.5" d="M130 260V200A60 60 0 0 1 190 260M330 104H290A40 40 0 0 0 330 144M446 144V98A46 46 0 0 0 400 144M480 176H520A40 40 0 0 1 480 216" />
            <g stroke="none"><text x="222" y="164">Living</text><text x="500" y="122">Kitchen</text><text x="340" y="164">Bedroom</text><text x="534" y="248">Bath</text></g>
            <!-- the selected room -->
            <g class="appear" stroke="var(--g-link)" stroke-width="2.5"><path d="M330 144H480V260H330z" /><g fill="var(--g-surface)"><path d="M324 138h12v12h-12zM474 138h12v12h-12zM324 254h12v12h-12zM474 254h12v12h-12z" /></g></g>
          </svg>
        </div>
      }
      @case ('ai') {
        <!-- One chat, the Context Switcher in the center, and its node agents -->
        <div class="visual" aria-hidden="true">
          <svg viewBox="0 0 480 270">
            <path class="flow" d="M112 135H186M290 118C330 100 330 40 366 40M294 128C330 122 336 103 366 103M294 142C330 148 336 167 366 167M290 152C330 170 330 230 366 230" />
            <path d="M14 108h98v50H48l-16 16v-16H14z" fill="var(--g-soft)" stroke="var(--g-field-line)" stroke-width="1.5" stroke-linejoin="round" />
            <text x="34" y="138">One chat</text>
            <circle class="pulse" cx="240" cy="135" r="54" fill="var(--g-accent)" />
            <g style="color: var(--g-on-accent)" text-anchor="middle"><text x="240" y="132">Context</text><text x="240" y="149">Switcher</text></g>
            <g fill="var(--g-soft)" stroke="var(--g-field-line)" stroke-width="1.5"><rect x="366" y="20" width="102" height="40" rx="20" /><rect x="366" y="83" width="102" height="40" rx="20" /><rect x="366" y="147" width="102" height="40" rx="20" /><rect x="366" y="210" width="102" height="40" rx="20" /></g>
            <g text-anchor="middle"><text x="417" y="45">Agent</text><text x="417" y="108">Agent</text><text x="417" y="172">Agent</text><text x="417" y="235">Agent</text></g>
          </svg>
        </div>
      }
      @case ('db') {
        <!-- Vector, SQL, NoSQL and big data in one database -->
        <div class="visual" aria-hidden="true">
          <svg viewBox="0 0 480 270" stroke-linecap="round" stroke-linejoin="round">
            <g class="fine"><path d="M240 22V248M30 135H450" /></g>
            <g fill="none" stroke="var(--g-link)" stroke-width="3">
              <path class="draw" pathLength="1" d="M70 100L120 48M70 100L156 74M70 100L144 104" />
              <path class="draw" pathLength="1" d="M290 36h120v68H290zM290 58h120M290 81h120M330 36v68" />
              <path class="draw" pathLength="1" d="M96 164c-14 0-6 26-20 30 14 4 6 30 20 30M144 164c14 0 6 26 20 30-14 4-6 30-20 30M108 184h24M108 204h14" />
              <path class="draw" pathLength="1" d="M292 224v-20M316 224v-34M340 224v-26M364 224v-48M388 224v-40M412 224v-62" stroke-width="12" stroke-linecap="butt" />
            </g>
            <g class="appear" fill="var(--g-link)"><circle cx="120" cy="48" r="6" /><circle cx="156" cy="74" r="6" /><circle cx="144" cy="104" r="6" /><circle cx="70" cy="100" r="4" /></g>
            <text x="180" y="52">Vector</text><text x="424" y="52">SQL</text><text x="180" y="182">NoSQL</text><text x="424" y="182">Big data</text>
          </svg>
        </div>
      }
      @case ('io') {
        <div class="visual logos-pair"><img src="assets/img/products/geeth-io.png" alt="" width="800" height="315"><img src="assets/img/products/maya.svg" alt="" width="400" height="400"></div>
      }
      @case ('cloud') {
        <!-- The endless loop of building and running applications -->
        <div class="visual" aria-hidden="true">
          <svg viewBox="0 0 320 200" fill="none" stroke-linecap="round">
            <path stroke="var(--g-soft)" stroke-width="34" d="M160 100C130 50 105 38 82 38a62 62 0 0 0 0 124c23 0 48-12 78-62s55-62 78-62a62 62 0 0 1 0 124c-23 0-48-12-78-62z" />
            <path class="flow" style="stroke-width: 5" d="M160 100C130 50 105 38 82 38a62 62 0 0 0 0 124c23 0 48-12 78-62s55-62 78-62a62 62 0 0 1 0 124c-23 0-48-12-78-62z" />
            <circle class="runner" r="9" fill="var(--g-accent)" />
            <g text-anchor="middle"><text x="82" y="105">Build</text><text x="238" y="105">Run</text></g>
          </svg>
        </div>
      }
    }
  `,
})
export class ProductVisual {
  readonly product = input.required<string>();
}
