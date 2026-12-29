import { Component, computed, signal } from '@angular/core';

interface Field {
  key: string;
  label: string;
  type: string;
  sample: string;
}

const FIELDS: readonly Field[] = [
  { key: 'name', label: 'Name', type: 'string', sample: 'Sourdough loaf' },
  { key: 'price', label: 'Price', type: 'number', sample: '6.50' },
  { key: 'inStock', label: 'In stock', type: 'boolean', sample: 'Yes' },
  { key: 'bakedOn', label: 'Baked on', type: 'Date', sample: 'Today' },
];

/** Shows the schema-first idea: the visitor picks fields, and the schema, the JSON and the screen follow. */
@Component({
  selector: 'app-schema-demo',
  template: `
    <fieldset class="demo-fields">
      <legend>Choose what a bakery keeps track of for each product</legend>
      @for (field of all; track field.key) {
        <label><input type="checkbox" [checked]="chosen().has(field.key)" (change)="toggle(field.key)">{{ field.label }}</label>
      }
    </fieldset>
    <div class="demo">
      <div>
        <h3>1. The schema</h3>
        <pre class="code" tabindex="0" aria-label="The schema in TypeScript"><span class="k">interface</span> Product &#123;
@for (field of fields(); track field.key) {  {{ field.key }}: <span class="s">{{ field.type }}</span>;
}&#125;</pre>
      </div>
      <div>
        <h3>2. The JSON</h3>
        <pre class="code" tabindex="0" aria-label="The screen described in JSON">&#123;
  <span class="k">"screen"</span>: <span class="s">"New product"</span>,
  <span class="k">"fields"</span>: [
@for (field of fields(); track field.key) {    <span class="s">"{{ field.key }}"</span>{{ $last ? '' : ',' }}
}  ]
&#125;</pre>
      </div>
      <div>
        <h3>3. The screen</h3>
        <div class="screen">
          <p class="panel-title">New product</p>
          @for (field of fields(); track field.key) {
            <div class="field">{{ field.label }}<span>{{ field.sample }}</span></div>
          } @empty {
            <p>Choose a field above, and it appears here.</p>
          }
        </div>
      </div>
    </div>
    <p class="note" style="margin-top: 1.25rem">A simplified illustration of the idea, not the Maya editor or its exact file format.</p>
  `,
})
export class SchemaDemo {
  protected readonly all = FIELDS;
  protected readonly chosen = signal<ReadonlySet<string>>(new Set(['name', 'price', 'inStock']));
  protected readonly fields = computed(() => FIELDS.filter((field) => this.chosen().has(field.key)));

  protected toggle(key: string): void {
    this.chosen.update((chosen) => {
      const next = new Set(chosen);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }
}
