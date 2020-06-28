import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FeedComponent } from './feed/components/feed/feed.component';
import { ChatComponent } from './chat/components/chat/chat.component';
import { UsersComponent } from './users/users.component';
import { ProfileComponent } from './profile/components/profile.component';
import { SettingsComponent } from './settings/settings.component';
import { SignOutComponent } from './sign-out/sign-out.component';
import { DashboardComponent } from './dashboard/dashboard-container-component/dashboard.component';
import { AuthenticationGuard } from '../auth/guards/authentication.guard';
import { NotFoundComponent } from '../shared/components/not-found/not-found.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'feed',
    component: FeedComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'chat/:id',
    component: ChatComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'people',
    component: UsersComponent,
    canActivate: [AuthenticationGuard],
  },
  { path: 'profile', component: ProfileComponent },
  { path: 'settings', component: SettingsComponent },
  { path: 'sign-out', component: SignOutComponent },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CoreRoutingModule {}
