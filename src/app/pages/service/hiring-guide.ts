import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type Way = 'hire' | 'direct' | 'contract';

interface Choice {
  label: string;
  /** How much this answer speaks for each way of hiring. */
  for: Partial<Record<Way, number>>;
  /** Why, as the end of the sentence "Because ...". Shown when the answer speaks for the way that won. */
  because: string;
}

/** The first answer of each question is chosen at the start. */
const QUESTIONS: readonly { id: string; text: string; choices: readonly Choice[] }[] = [
  {
    id: 'lasting',
    text: 'Will this work still exist in a year?',
    choices: [
      { label: 'Yes', for: { direct: 2, hire: 2 }, because: 'the work is there to stay' },
      { label: 'No, it has an end', for: { contract: 4 }, because: 'the work has an end' },
      { label: 'Not sure yet', for: { hire: 2, contract: 1 }, because: 'you keep the choice open while the future of the work is uncertain' },
    ],
  },
  {
    id: 'described',
    text: 'Can you describe the job on one page?',
    choices: [
      { label: 'Yes', for: { direct: 1 }, because: 'you know exactly what the job is' },
      { label: 'It keeps changing', for: { hire: 1, contract: 1 }, because: 'the first months show what the role really is' },
    ],
  },
  {
    id: 'soon',
    text: 'How soon do you need somebody?',
    choices: [
      { label: 'As soon as possible', for: { hire: 1, contract: 1 }, because: 'people on contract can often start sooner' },
      { label: 'We can wait for the right person', for: { direct: 1 }, because: 'you have time for candidates who must give notice first' },
    ],
  },
  {
    id: 'knowledge',
    text: 'What happens to the knowledge?',
    choices: [
      { label: 'It has to stay with us', for: { direct: 1, hire: 1 }, because: 'the knowledge has to stay with you' },
      { label: 'A good handover is enough', for: { contract: 2 }, because: 'a good handover is enough' },
    ],
  },
];

/** When two ways fit equally well, the first of them here is recommended. */
const WAYS: readonly { id: Way; name: string; path: string; watch: string }[] = [
  { id: 'hire', name: 'Contract-to-hire', path: '/staffing/contract-to-hire', watch: 'Do not wait too long. When you know that you want somebody to stay, say so.' },
  { id: 'direct', name: 'Direct placement', path: '/staffing/direct-placement', watch: 'A wrong choice is expensive to correct, so let the future colleagues meet the candidates.' },
  { id: 'contract', name: 'Contract staffing', path: '/staffing/contract', watch: 'Plan the handover on the first day, not in the last week.' },
];

/** Four questions that lead to one of the three ways to hire. Nothing is stored or sent. */
@Component({
  selector: 'app-hiring-guide',
  imports: [RouterLink],
  template: `
    <div class="guide">
      <form (submit)="$event.preventDefault()">
        @for (question of questions; track question.id; let index = $index) {
          <fieldset>
            <legend>{{ question.text }}</legend>
            <div class="choices">
              @for (choice of question.choices; track choice.label; let option = $index) {
                <label><input type="radio" [name]="question.id" [checked]="answers()[index] === option" (change)="answer(index, option)"><span>{{ choice.label }}</span></label>
              }
            </div>
          </fieldset>
        }
      </form>
      <div class="panel dark guide-result" role="status">
        <p>What fits best</p>
        <h3>{{ result().way.name }}</h3>
        <p>Because {{ result().because }}.</p>
        <p><strong>Watch out:</strong> {{ result().way.watch }}</p>
        <div class="btns">
          <a class="btn primary" routerLink="/contact" [queryParams]="{ service: 'Staffing and Recruitment' }">Request people</a>
          <a class="btn ghost" [routerLink]="result().way.path">How it works</a>
        </div>
      </div>
    </div>
  `,
})
export class HiringGuide {
  protected readonly questions = QUESTIONS;
  protected readonly answers = signal<readonly number[]>(QUESTIONS.map(() => 0));

  protected readonly result = computed(() => {
    const chosen = this.answers().map((option, index) => QUESTIONS[index].choices[option]);
    const points = (way: Way) => chosen.reduce((sum, choice) => sum + (choice.for[way] ?? 0), 0);
    const way = WAYS.reduce((best, other) => (points(other.id) > points(best.id) ? other : best));
    const reasons = chosen.filter((choice) => choice.for[way.id]).map((choice) => choice.because);
    return { way, because: reasons.length > 1 ? `${reasons.slice(0, -1).join(', ')}, and ${reasons.at(-1)}` : reasons[0] };
  });

  protected answer(question: number, option: number): void {
    this.answers.update((answers) => answers.map((old, index) => (index === question ? option : old)));
  }
}
