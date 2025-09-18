import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { CommonModule } from '@angular/common';

import { MatTableModule } from '@angular/material/table';

import { MatPaginatorModule } from '@angular/material/paginator';

import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'lib-comment',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatChipsModule,
  ],
  templateUrl: './comment.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommentComponent {
  @Input() title = '';
  @Input() description = '';

  onReplyClick(){
    console.log('Not Impemented Yet !')
  }

  onDeleteClick(){
    console.log('Not Impemented Yet !')
  }
}
