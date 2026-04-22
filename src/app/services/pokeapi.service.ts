import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { PokemonListResponse, PokemonCard } from '../models/pokemon-list.interface';
import { PokemonDetail } from '../models/pokemon-detail.interface';

@Injectable({
  providedIn: 'root'
})
export class PokeapiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  getPokemonList(offset: number, limit: number): Observable<PokemonCard[]> {
    return this.http.get<PokemonListResponse>(`${this.baseUrl}/pokemon?offset=${offset}&limit=${limit}`).pipe(
      switchMap(response => {
        // Extract Pokemon details from each result
        const pokemonRequests = response.results.map(pokemon => {
          const id = this.extractIdFromUrl(pokemon.url);
          return this.http.get<PokemonDetail>(`${this.baseUrl}/pokemon/${id}`);
        });
        
        // Use forkJoin to wait for all Pokemon detail requests to complete
        return forkJoin(pokemonRequests);
      }),
      map(details => details.map(detail => ({
        id: detail.id,
        name: detail.name,
        sprite: detail.sprites.front_default
      })))
    );
  }

  getPokemonDetail(id: number): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.baseUrl}/pokemon/${id}`);
  }

  private extractIdFromUrl(url: string): number {
    const parts = url.split('/').filter(part => part);
    return parseInt(parts[parts.length - 1], 10);
  }
}
