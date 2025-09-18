import { Post, PostsState } from '@test/posts-data-access';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DataTableComponent } from '@test/shared-ui';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'lib-posts-list',
  standalone: true,
  imports: [CommonModule, RouterModule, DataTableComponent, MatIconModule],
  templateUrl: './posts-list.component.html'
})

export class PostsListComponent {
  postsState = inject(PostsState);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  state = this.postsState.state;

  onTableChanged(event: { pageIndex: number; pageSize: number; sortField: string; sortDirection: 'asc' | 'desc' | '' }) {
    this.postsState.setPage(event.pageIndex, event.pageSize);
    this.postsState.setSort(event.sortField, event.sortDirection);
  }

  onRowClick(event: Post) {
    this.postsState.selectPost(event);
    this.router.navigate([`../${event.id}/details`], { relativeTo: this.activatedRoute });
  }

}

