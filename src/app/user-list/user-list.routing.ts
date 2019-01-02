import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { UserListComponent } from './user-list.component';
import { NewUserComponent } from './new-user/new-user.component';

const routes: Routes = [
    { path: '', component: UserListComponent},
    { path: 'newuser', component: NewUserComponent},
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);

