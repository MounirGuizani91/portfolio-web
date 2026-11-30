import { Component, input } from '@angular/core';

/** Liste de technos sous forme de pastilles. */
@Component({
  selector: 'app-tag-list',
  template: `
    <ul class="tags" [attr.aria-label]="label()">
      @for (tag of tags(); track tag) {
        <li class="tag">{{ tag }}</li>
      }
    </ul>
  `,
  styles: `
    .tags { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  `,
})
export class TagList {
  readonly tags = input<string[]>([]);
  readonly label = input('Technologies');
}
