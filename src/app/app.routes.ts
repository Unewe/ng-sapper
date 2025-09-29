import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'rx-js',
    loadComponent: () =>
      import('./pages/rx-js/rx-js.component').then((m) => m.RxJsComponent),
  },
  {
    path: 'life-cycle',
    loadComponent: () =>
      import('./pages/life-cycle/life-cycle.component').then(
        (m) => m.LifeCycleComponent
      ),
  },
  {
    path: 'form-example',
    loadComponent: () =>
      import('./pages/form-example/form-example.component').then(
        (m) => m.FormExampleComponent
      ),
  },
  {
    path: 'pipe-example',
    loadComponent: () =>
      import('./pages/pipe-example/pipe-example.component').then(
        (m) => m.PipeExampleComponent
      ),
  },
  {
    path: 'dir-example',
    loadComponent: () =>
      import('./pages/dir-example/dir-example.component').then(
        (m) => m.DirExampleComponent
      ),
  },
];
