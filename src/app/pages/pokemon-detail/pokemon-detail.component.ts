import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PokeapiService } from '../../services/pokeapi.service';
import { PokemonDetail } from '../../models/pokemon-detail.interface';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-detail.component.html',
  styleUrl: './pokemon-detail.component.css'
})
export class PokemonDetailComponent implements OnInit {
  private readonly pokeapiService = inject(PokeapiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly pokemon = signal<PokemonDetail | null>(null);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = parseInt(params['id'], 10);
      if (id) {
        this.loadPokemon(id);
      }
    });
  }

  protected loadPokemon(id: number): void {
    this.loading.set(true);
    this.error.set(null);

    this.pokeapiService.getPokemonDetail(id).subscribe({
      next: (data) => {
        this.pokemon.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading Pokemon details:', err);
        this.error.set('Failed to load Pokemon details. Please try again.');
        this.loading.set(false);
      }
    });
  }

  protected retry(): void {
    const id = this.pokemon()?.id || parseInt(this.route.snapshot.params['id'], 10);
    if (id) {
      this.loadPokemon(id);
    }
  }

  protected goBack(): void {
    this.router.navigate(['/']);
  }

  protected getTypeColor(type: string): string {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColors[type] || '#777';
  }
}
