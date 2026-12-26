import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { BodyComponent } from './body/body.component';
import { AboutComponent } from './about/about.component';
import { SkillComponent } from './skill/skill.component';
import { RecentWorkComponent } from './recent-work/recent-work.component';
import { ContactComponent } from './contact/contact.component';
import { NavigationBarComponent } from './navigation-bar/navigation-bar.component';
import { MobileViewComponent } from './about/mobile-view/mobile-view.component';
import { ProjectComponent } from './project/project.component';
import { CompanyComponent } from './company/company.component';
import { ModuleComponent } from './module/module.component';
import { ContactFormComponent } from './contact/contact-form/contact-form.component';
import { SkillsComponent } from './skills/skills.component';
import { EngineeringComponent } from './engineering/engineering.component';
import { RevealDirective } from './shared/reveal.directive';
import { CountUpDirective } from './shared/count-up.directive';
import { TiltDirective } from './shared/tilt.directive';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    BodyComponent,
    AboutComponent,
    SkillComponent,
    RecentWorkComponent,
    ContactComponent,
    NavigationBarComponent,
    MobileViewComponent,
    ProjectComponent,
    CompanyComponent,
    ModuleComponent,
    ContactFormComponent,
    SkillsComponent,
    EngineeringComponent,
    RevealDirective,
    CountUpDirective,
    TiltDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
