import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie';
import { Recommendation } from "../recommendation/recommendation";

@Component({
  selector: 'app-trendify',
  templateUrl: './trendify.html',
  styleUrls: ['./trendify.css'],
  imports: [Recommendation]
})
export class Trendify implements OnInit {
  trendingMovies: any[] = [];
  imgBaseUrl = 'https://image.tmdb.org/t/p/w500';

  constructor(private MovieService: MovieService) { }

  ngOnInit(): void {
    this.MovieService.getTrendingMovies().subscribe(data => {
      this.trendingMovies = data.results;
    });
  }
}
