import { Component, ViewEncapsulation } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { PanierService } from '../../services/panier.service';

@Component({
  selector: 'app-starter',
  imports: [MaterialModule],
  templateUrl: './starter.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class StarterComponent {
  produits = [
    { id: 1, nom: 'Casque Audio', prix: 75, image: '/assets/images/products/p1.jpg' },
    { id: 2, nom: 'Sac à Dos', prix: 45, image: '/assets/images/products/p2.jpg' },
    { id: 3, nom: 'Montre Connectée', prix: 120, image: '/assets/images/products/p3.jpg' },
    { id: 4, nom: 'Ours en Peluche', prix: 25, image: '/assets/images/products/p4.jpg' }
  ];

  constructor(public panier: PanierService) {}
}
