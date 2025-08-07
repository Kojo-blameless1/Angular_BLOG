import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  standalone: true, // <-- this makes it a standalone component
  styleUrl: './app.css',
})
export class App {
  profile = {
    name: 'Enoch Donkor',
    role: 'Backend Developer',
    email: 'kojocodes@gmail.com',
    location: 'Kumasi, Ghana',
    phone: '+233540814829',

    about: `Backend Developer specializing in Node.js and Express, focused on building efficient, secure, and scalable server-side applications and APIs.`,

    education: {
      school: 'Kumasi Technical University',
      program: 'Degree in Computer Science',
      year: '2024',
    },

    skills: {
      languages: ['JAVA', 'PYTHON', 'JavaScript',],
      softSkills: ['Problem Solving', 'Teamwork','communication','Adaptability','Time management','Critical Thinker' ],
    },
  };
}
