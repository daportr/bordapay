import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';


export type AppLanguage = { code: string; name: string; flag: string }; // flag = ISO-2 file name

type LangForm = FormGroup<{ lang: FormControl<string> }>;

@Component({
  selector: 'app-language-modal',
  standalone: true,
  templateUrl: './language-modal.component.html',
  styleUrls: ['./language-modal.component.scss'],
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],   // 👈 allow <swiper-container> & <swiper-slide>

})
export class LanguageModalComponent {
  @Input() selected!: AppLanguage;

  languages: AppLanguage[] = [
    { code: 'en', name: 'English', flag: 'ng' },  // 🇳🇬 as default showcase
    { code: 'fr', name: 'Français', flag: 'fr' },
    { code: 'rw', name: 'Kinyarwanda', flag: 'rw' },
    { code: 'sw', name: 'Kiswahili', flag: 'ke' },
    { code: 'pt', name: 'Português', flag: 'ao' },
  ];

  form: LangForm = new FormGroup({
    lang: new FormControl('en', { nonNullable: true }),
  });

  constructor(private modalCtrl: ModalController) {}

  ionViewWillEnter() {
    if (this.selected?.code) {
      this.form.controls.lang.setValue(this.selected.code);
    }
  }

  choose(l: AppLanguage) {
    this.form.controls.lang.setValue(l.code);
  }

  apply() {
    const code = this.form.controls.lang.value;
    const language = this.languages.find(l => l.code === code) ?? this.languages[0];
    this.modalCtrl.dismiss({ language }, 'apply');
  }

  close() {
    this.modalCtrl.dismiss();
  }
}
