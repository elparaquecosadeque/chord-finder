import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChordFinderComponent } from './chord-finder';

describe('ChordFinderComponent', () => {
  let component: ChordFinderComponent;
  let fixture: ComponentFixture<ChordFinderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChordFinderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChordFinderComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders Spanish content when requested', async () => {
    fixture.componentRef.setInput('language', 'es');
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Buscador de acordes');
  });

  it('hides the explain button unless explainable', async () => {
    expect(fixture.nativeElement.querySelector('.explain-toggle')).toBeNull();
  });

  it('emits the canonical chord name from the explain button', async () => {
    const emitted: string[] = [];
    component.explain.subscribe((name) => emitted.push(name));
    fixture.componentRef.setInput('explainable', true);
    component.query.set('Am7');
    await fixture.whenStable();

    fixture.nativeElement.querySelector('.explain-toggle').click();

    expect(emitted).toEqual(['Am7']);
  });
});
