import { ModuleWithProviders } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ChatComponent } from "./chat.component";

const routes: Routes = [
    { path: '', component: ChatComponent},
]
export const chatrouting: ModuleWithProviders = RouterModule.forChild(routes);