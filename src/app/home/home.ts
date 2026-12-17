import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxButtonDirective, IgxRippleDirective } from '@infragistics/igniteui-angular/directives';
import { IgxDialogComponent } from '@infragistics/igniteui-angular/dialog';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxDialogComponent, IgxButtonDirective, IgxRippleDirective],
})
export class Home {
  protected onOpened(args: unknown) {
    console.log('ダイアログがオープンしました', args);
  }

  protected onClosed(args: unknown) {
    console.log('ダイアログがクローズしました', args);
  }
}
