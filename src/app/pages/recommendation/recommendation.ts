import { MovieService } from './../../services/movie';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-recommendation',
  standalone: true, // مهم جدًا لاستخدام @defer بسهولة
  imports: [CommonModule],
  templateUrl: './recommendation.html',
  styleUrls: ['./recommendation.css']
})
export class Recommendation implements OnInit {
  // مصفوفة لتخزين الأفلام الموصى بها
  recommendedMovies: any[] = [];
  imgBaseUrl = 'https://image.tmdb.org/t/p/w500';

  // حقن (Inject) السيرفيس لجلب البيانات
  constructor(private MovieService: MovieService) { }

  ngOnInit(): void {
    console.log('Recommendation component is loading now!'); // ستظهر هذه الرسالة في الكونسول عند التحميل
    this.MovieService.getTrendingMovies().subscribe(response => {
      // نتأكد أن البيانات موجودة وبداخلها مصفوفة results
      if (response && response.results) {
        // نأخذ أول 6 أفلام فقط من القائمة الكاملة
        this.recommendedMovies = response.results.slice(0, 6);
      }
    });
  }
}