import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DirExampleComponent } from './dir-example.component';

describe('DirExampleComponent', () => {
  let component: DirExampleComponent;
  let fixture: ComponentFixture<DirExampleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirExampleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DirExampleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
