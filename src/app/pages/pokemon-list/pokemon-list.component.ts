import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PokeapiService } from '../../services/pokeapi.service';
import { PokemonCard } from '../../models/pokemon-list.interface';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.css'
})
export class PokemonListComponent implements OnInit {
  private readonly pokeapiService = inject(PokeapiService);
  private readonly router = inject(Router);

  protected readonly pokemon = signal<PokemonCard[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly currentPage = signal(1);
  protected readonly itemsPerPage = 20;
  protected readonly totalPages = 3; // Show at least 3 pages, we'll use 5

  ngOnInit(): void {
    this.loadPokemon();
  }

  protected loadPokemon(): void {
    this.loading.set(true);
    this.error.set(null);

    const offset = (this.currentPage() - 1) * this.itemsPerPage;

    this.pokeapiService.getPokemonList(offset, this.itemsPerPage).subscribe({
      next: (data) => {
        this.pokemon.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading Pokemon:', err);
        this.error.set('Failed to load Pokemon. Please try again.');
        this.loading.set(false);
      }
    });
  }

  protected goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage.set(page);
      this.loadPokemon();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  protected goToPreviousPage(): void {
    if (this.currentPage() > 1) {
      this.goToPage(this.currentPage() - 1);
    }
  }

  protected goToNextPage(): void {
    if (this.currentPage() < this.totalPages) {
      this.goToPage(this.currentPage() + 1);
    }
  }

  protected viewPokemonDetail(id: number): void {
    this.router.navigate(['/pokemon', id]);
  }

  protected retry(): void {
    this.loadPokemon();
  }

  protected getPokemonPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}
