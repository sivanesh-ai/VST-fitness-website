/**
 * VST Fitness World - Premium Gallery Script
 * Pure Vanilla JavaScript (No external libraries)
 */

(function () {
  'use strict';

  // 1. DATA OBJECT (One central array, easily editable)
  const GALLERY_DATA = [
    {
      id: '01',
      num: '01',
      file: 'assets/gallery/gallery-01.jpg',
      thumb: 'assets/gallery/gallery-01-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDjHOJMiLaMcUrTBl2lf1q/qu3euFAyvQCsoQqCDzWcdUaNW0JXw68xZwMZorU0sK9wd6KRt6YoqXJopQTP/9k=',
      alt: 'Dumbbell rack, 10 to 25',
      caption: 'Dumbbell rack, 10 to 25',
      zone: 'Free Weights Zone',
      zoneNum: '01',
      category: 'strength',
      floor: null,
      width: 1024,
      height: 576,
      objectPosition: 'center center'
    },
    {
      id: '02',
      num: '02',
      file: 'assets/gallery/gallery-02.jpg',
      thumb: 'assets/gallery/gallery-02-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDjjbwurEHDZ6UGyaPhVLDPpT4pcSqNoPNbsU7SAZAAzWbdkaJXZhrawqpkfGQelFJqTmFnC92NFNai2P/Z',
      alt: 'Main training floor',
      caption: 'Main training floor',
      zone: 'Main Floor',
      zoneNum: '02',
      category: 'strength',
      floor: null,
      width: 1024,
      height: 576,
      objectPosition: 'center center'
    },
    {
      id: '03',
      num: '03',
      file: 'assets/gallery/gallery-03.jpg',
      thumb: 'assets/gallery/gallery-03-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAALABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDPuH0yOHYUlCNziqVlLo6XztLEzJjjNWLhFzH8o71k3XyTDZxms9G7GmqVzo/7dsIYylsqoM4HFFc5OoNpGSBmirUSHI//2Q==',
      alt: 'Cardio area',
      caption: 'Cardio area',
      zone: 'Cardio Area',
      zoneNum: '03',
      category: 'cardio',
      floor: null,
      width: 1024,
      height: 492,
      objectPosition: 'center center'
    },
    {
      id: '04',
      num: '04',
      file: 'assets/gallery/gallery-04.jpg',
      thumb: 'assets/gallery/gallery-04-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAASABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDjBATLuZV61ZWCPcHcncPStiTT4NmwdexqjJZGJypY49ahIv1M6W1hkkJXcpHf1orSa3TyQxyG7GinqLQ0m/1oqK76UUUkNlaHlgD0zRRRVCP/2Q==',
      alt: 'Plate-loaded strength machines',
      caption: 'Plate-loaded strength machines',
      zone: 'Strength Machines',
      zoneNum: '04',
      category: 'strength',
      floor: null,
      width: 1024,
      height: 768,
      objectPosition: 'center center'
    },
    {
      id: '05',
      num: '05',
      file: 'assets/gallery/gallery-05.jpg',
      thumb: 'assets/gallery/gallery-05-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDjGjV4kCL8w9KRrN0beysM98Vr6XBGJRlc/WtCRw+8MoIA4rNvU0UTmljVV3KoJHrRVsv5j7SABu7UUWC5/9k=',
      alt: 'Cable station and adjustable benches',
      caption: 'Cable station and adjustable benches',
      zone: 'Cables & Benches',
      zoneNum: '05',
      category: 'strength',
      floor: null,
      width: 1024,
      height: 576,
      objectPosition: 'center center'
    },
    {
      id: '06',
      num: '06',
      file: 'assets/gallery/gallery-06.jpg',
      thumb: 'assets/gallery/gallery-06-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDlbyyi8sSqx3HrVRbQKwJfjFaRh3SFGYlV7VLcRJ5CjbiuZXa0Z0SWpSiigtUjlb5yx5A7UVRvHaOTCEiiq9mnqyOa2x//2Q==',
      alt: 'Power rack and leg zone',
      caption: 'Power rack and leg zone',
      zone: 'Power & Leg Zone',
      zoneNum: '06',
      category: 'strength',
      floor: null,
      width: 1024,
      height: 576,
      objectPosition: 'center center'
    },
    {
      id: '07',
      num: '07',
      file: 'assets/gallery/gallery-07.jpg',
      thumb: 'assets/gallery/gallery-07-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDmtRskF0WbINQ2du6ykhXxnjitjxAgF+6rwAahtNXuLeUxYRxtGMjpXLLrc7IuySH6LbKdZU4YHvmitvSL5ri7QSRpk/xAc0U6TUoiqxcXZn//2Q==',
      alt: 'Reception',
      caption: 'Reception',
      zone: 'Lobby & Reception',
      zoneNum: '07',
      category: 'lobby',
      floor: null,
      width: 1024,
      height: 575,
      objectPosition: 'center 35%'
    },
    {
      id: '08',
      num: '08',
      file: 'assets/gallery/gallery-08.jpg',
      thumb: 'assets/gallery/gallery-08-thumb.jpg',
      placeholder: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDl5pdOd8xo2D61Zgt9OaFcq+5jWZdIqyggdqcjHCDJ61ilY1ldmvNa6WtsTGJPM9+lFZksjfOM9BRVaMlXR//Z',
      alt: 'Spin and air bikes',
      caption: 'Spin and air bikes',
      zone: 'Bikes & HIIT',
      zoneNum: '08',
      category: 'cardio',
      floor: null,
      width: 1024,
      height: 576,
      objectPosition: 'center center'
    }
  ];

  window.GALLERY_DATA = GALLERY_DATA;

  // DOM Elements & State
  let currentIndex = 0;
  let isOpen = false;
  let isTour = false;
  let isTourPaused = false;
  let tourTimer = null;
  let tourStartTime = 0;
  let tourRemaining = 4000;
  const TOUR_DURATION = 4000;
  let zoomLevel = 1;
  let isDragging = false;
  let startX = 0, startY = 0;
  let currentTranslateX = 0, currentTranslateY = 0;
  let prevTranslateX = 0, prevTranslateY = 0;
  let lastFocusedElement = null;

  // Touch Swipe Variables
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;

  // Cache DOM
  let lightbox, lightboxImg, lightboxCounter, lightboxZone, lightboxCaption;
  let lightboxProgress, lightboxProgressBar, btnTourToggle, btnZoomToggle, btnClose;
  let btnPrev, btnNext, filmstrip, filmstripThumbs = [];
  let filterButtons, filterIndicator, bentoTiles;

  document.addEventListener('DOMContentLoaded', initGallery);

  function initGallery() {
    // 1. Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('open');
      });
    }

    // Set Copyright Year
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();

    // 2. Cache Elements
    lightbox = document.getElementById('galleryLightbox');
    lightboxImg = document.getElementById('lightboxImg');
    lightboxCounter = document.getElementById('lightboxCounter');
    lightboxZone = document.getElementById('lightboxZone');
    lightboxCaption = document.getElementById('lightboxCaption');
    lightboxProgress = document.getElementById('lightboxProgress');
    lightboxProgressBar = document.getElementById('lightboxProgressBar');
    btnTourToggle = document.getElementById('btnTourToggle');
    btnZoomToggle = document.getElementById('btnZoomToggle');
    btnClose = document.getElementById('lightboxClose');
    btnPrev = document.getElementById('lightboxPrev');
    btnNext = document.getElementById('lightboxNext');
    filmstrip = document.getElementById('lightboxFilmstrip');
    filterButtons = document.querySelectorAll('.filter-tab-btn');
    filterIndicator = document.getElementById('filterIndicator');
    bentoTiles = document.querySelectorAll('.bento-tile');

    // 3. Setup Blur-Up Images
    setupBlurUpImages();

    // 4. Setup Filters
    setupFilters();

    // 5. Setup Bento Tiles & Clicks
    setupBentoTiles();

    // 6. Setup Zone Chips
    setupZoneChips();

    // 7. Setup Lightbox Controls
    setupLightbox();

    // 8. Setup Hero Buttons
    const btnHeroPlayTour = document.getElementById('btnHeroPlayTour');
    if (btnHeroPlayTour) {
      btnHeroPlayTour.addEventListener('click', function () {
        openLightbox(0, true);
      });
    }

    // 9. Setup 3D Tilt on Desktop
    setup3DTilt();

    // 10. Setup Scroll Reveal
    setupScrollReveal();

    // 11. Check URL Parameters (for deep-linking & testing)
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam) {
      const targetBtn = document.querySelector(`.filter-tab-btn[data-filter="${filterParam}"]`);
      if (targetBtn) targetBtn.click();
    }
    const photoParam = urlParams.get('photo');
    if (photoParam !== null) {
      const pIdx = parseInt(photoParam, 10);
      if (!isNaN(pIdx) && pIdx >= 0 && pIdx < GALLERY_DATA.length) {
        openLightbox(pIdx, false);
      }
    }
    if (urlParams.get('tour') === '1' || urlParams.get('tour') === 'true') {
      openLightbox(0, true);
    }
  }

  // BLUR-UP IMAGES
  function setupBlurUpImages() {
    bentoTiles.forEach(tile => {
      const id = tile.getAttribute('data-id');
      const data = GALLERY_DATA.find(item => item.id === id);
      if (data && data.placeholder) {
        tile.style.backgroundImage = `url("${data.placeholder}")`;
      }

      const img = tile.querySelector('.bento-tile-img');
      if (img) {
        if (img.complete && img.naturalWidth > 0) {
          img.classList.add('loaded');
          tile.classList.add('img-loaded');
        } else {
          img.addEventListener('load', function () {
            img.classList.add('loaded');
            tile.classList.add('img-loaded');
          });
        }
      }
    });
  }

  // FILTER TABS
  function setupFilters() {
    if (!filterButtons.length || !filterIndicator) return;

    function moveIndicator(btn) {
      if (!btn) return;
      filterIndicator.style.width = btn.offsetWidth + 'px';
      filterIndicator.style.transform = `translateX(${btn.offsetLeft}px)`;
    }

    // Initial position on active button
    const initialActive = document.querySelector('.filter-tab-btn.active') || filterButtons[0];
    moveIndicator(initialActive);

    window.addEventListener('resize', () => {
      const current = document.querySelector('.filter-tab-btn.active');
      moveIndicator(current);
    });

    filterButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        moveIndicator(this);
        applyFilter(filter);
      });
    });
  }

  function applyFilter(category) {
    const grid = document.getElementById('bentoGrid');
    if (!grid) return;

    if (category === 'all') {
      grid.classList.remove('bento-filtered');
    } else {
      grid.classList.add('bento-filtered');
    }

    bentoTiles.forEach(tile => {
      const tileCat = tile.getAttribute('data-category');
      const matches = (category === 'all' || tileCat === category);

      if (matches) {
        tile.classList.remove('filter-hidden');
        tile.style.display = '';
        requestAnimationFrame(() => {
          tile.style.opacity = '1';
          tile.style.transform = 'scale(1)';
        });
      } else {
        tile.style.opacity = '0';
        tile.style.transform = 'scale(0.94)';
        setTimeout(() => {
          if (tile.style.opacity === '0') {
            tile.classList.add('filter-hidden');
            tile.style.display = 'none';
          }
        }, 220);
      }
    });
  }

  // BENTO TILES
  function setupBentoTiles() {
    bentoTiles.forEach((tile, index) => {
      tile.addEventListener('click', function () {
        lastFocusedElement = tile;
        openLightbox(index, false);
      });

      tile.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          lastFocusedElement = tile;
          openLightbox(index, false);
        }
      });
    });
  }

  // ZONE CHIPS
  function setupZoneChips() {
    const chips = document.querySelectorAll('.zone-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target-id');
        const targetIndex = GALLERY_DATA.findIndex(item => item.id === targetId);
        if (targetIndex !== -1) {
          lastFocusedElement = chip;
          openLightbox(targetIndex, false);
        }
      });

      chip.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const targetId = this.getAttribute('data-target-id');
          const targetIndex = GALLERY_DATA.findIndex(item => item.id === targetId);
          if (targetIndex !== -1) {
            lastFocusedElement = chip;
            openLightbox(targetIndex, false);
          }
        }
      });
    });
  }

  // 3D TILT ON HOVER (DESKTOP ONLY)
  function setup3DTilt() {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isFinePointer || prefersReducedMotion) return;

    bentoTiles.forEach(tile => {
      tile.addEventListener('mousemove', function (e) {
        const rect = tile.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -2.8; // max ~2.8 deg
        const rotateY = ((x - centerX) / centerX) * 2.8;  // max ~2.8 deg

        tile.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      tile.addEventListener('mouseleave', function () {
        tile.style.transform = '';
      });
    });
  }

  // SCROLL REVEAL (INTERSECTION OBSERVER)
  function setupScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      bentoTiles.forEach(t => t.classList.add('revealed'));
      return;
    }

    document.body.classList.add('js-scroll-reveal');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const tile = entry.target;
          const order = parseInt(tile.getAttribute('data-order') || '0', 10);
          setTimeout(() => {
            tile.classList.add('revealed');
          }, Math.min(240, order * 45));
          obs.unobserve(tile);
        }
      });
    }, { threshold: 0.02, rootMargin: '120px 0px' });

    bentoTiles.forEach((t, i) => {
      t.setAttribute('data-order', i);
      observer.observe(t);
    });
  }

  // LIGHTBOX LOGIC
  function setupLightbox() {
    if (!lightbox) return;

    // Build Filmstrip Thumbs
    filmstrip.innerHTML = '';
    GALLERY_DATA.forEach((item, idx) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.className = 'filmstrip-thumb-btn';
      thumbBtn.setAttribute('type', 'button');
      thumbBtn.setAttribute('aria-label', `View photo ${idx + 1}: ${item.caption}`);
      thumbBtn.innerHTML = `<img src="${item.thumb}" alt="${item.alt}" loading="lazy">`;
      thumbBtn.addEventListener('click', () => {
        if (idx !== currentIndex) {
          showImage(idx);
          if (isTour) restartTourTimer();
        }
      });
      filmstrip.appendChild(thumbBtn);
      filmstripThumbs.push(thumbBtn);
    });

    // Close button & backdrop click
    btnClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.classList.contains('lightbox-backdrop')) {
        closeLightbox();
      }
    });

    // Prev / Next Buttons
    btnPrev.addEventListener('click', () => {
      prevImage();
      if (isTour) restartTourTimer();
    });
    btnNext.addEventListener('click', () => {
      nextImage();
      if (isTour) restartTourTimer();
    });

    // Tour Play/Pause Toggle
    btnTourToggle.addEventListener('click', toggleTour);

    // Zoom Toggle Button
    btnZoomToggle.addEventListener('click', toggleZoom);

    // Zoom on Image Click / Double-tap
    let lastTap = 0;
    lightboxImg.addEventListener('click', function () {
      const now = Date.now();
      if (now - lastTap < 300) {
        toggleZoom();
      }
      lastTap = now;
    });

    // Drag to Pan when zoomed
    const imgStage = document.getElementById('lightboxStage');
    imgStage.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('mouseup', endDrag);

    // Touch events for drag & swipe
    imgStage.addEventListener('touchstart', onTouchStart, { passive: true });
    imgStage.addEventListener('touchmove', onTouchMove, { passive: false });
    imgStage.addEventListener('touchend', onTouchEnd, { passive: true });

    // Hover to pause tour
    const container = document.querySelector('.lightbox-content');
    if (container) {
      container.addEventListener('mouseenter', () => {
        if (isTour) pauseTour();
      });
      container.addEventListener('mouseleave', () => {
        if (isTour) resumeTour();
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', onKeyDown);
  }

  function openLightbox(index, startTourMode) {
    isOpen = true;
    currentIndex = index;
    isTour = !!startTourMode;
    zoomLevel = 1;
    resetPan();

    document.body.classList.add('lightbox-locked');
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');

    showImage(currentIndex);

    if (isTour) {
      startTour();
    } else {
      stopTour();
    }

    // Trap focus inside lightbox
    setTimeout(() => {
      btnClose.focus();
    }, 50);
  }

  function closeLightbox() {
    if (!isOpen) return;
    isOpen = false;
    stopTour();
    resetZoom();

    document.body.classList.remove('lightbox-locked');
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');

    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  function showImage(index) {
    currentIndex = index;
    const data = GALLERY_DATA[index];
    if (!data) return;

    resetZoom();

    // Fade transition
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.97)';

    setTimeout(() => {
      lightboxImg.src = data.file;
      lightboxImg.alt = data.alt;
      lightboxCounter.textContent = `${data.num} / 08`;
      lightboxZone.textContent = data.zone.toUpperCase();
      lightboxCaption.textContent = data.caption;

      lightboxImg.onload = () => {
        lightboxImg.style.opacity = '1';
        lightboxImg.style.transform = 'scale(1)';
      };

      // In case cached
      if (lightboxImg.complete) {
        lightboxImg.style.opacity = '1';
        lightboxImg.style.transform = 'scale(1)';
      }
    }, 120);

    // Update active thumbnail in filmstrip
    filmstripThumbs.forEach((btn, idx) => {
      if (idx === index) {
        btn.classList.add('active');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('active');
      }
    });

    // Preload next and prev full image
    const nextIdx = (index + 1) % GALLERY_DATA.length;
    const prevIdx = (index - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
    const imgNext = new Image();
    imgNext.src = GALLERY_DATA[nextIdx].file;
    const imgPrev = new Image();
    imgPrev.src = GALLERY_DATA[prevIdx].file;
  }

  function nextImage() {
    const nextIdx = (currentIndex + 1) % GALLERY_DATA.length;
    showImage(nextIdx);
  }

  function prevImage() {
    const prevIdx = (currentIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
    showImage(prevIdx);
  }

  // TOUR MODE FUNCTIONS
  function startTour() {
    isTour = true;
    isTourPaused = false;
    lightbox.classList.add('tour-active');
    btnTourToggle.innerHTML = '<span class="tour-icon">⏸</span><span class="tour-label">Pause</span>';
    btnTourToggle.setAttribute('aria-label', 'Pause tour slideshow');
    restartTourTimer();
  }

  function stopTour() {
    isTour = false;
    isTourPaused = false;
    clearTimeout(tourTimer);
    lightbox.classList.remove('tour-active');
    btnTourToggle.innerHTML = '<span class="tour-icon">▶</span><span class="tour-label">Play Tour</span>';
    btnTourToggle.setAttribute('aria-label', 'Start tour slideshow');
    if (lightboxProgressBar) lightboxProgressBar.style.width = '0%';
  }

  function toggleTour() {
    if (isTour && !isTourPaused) {
      pauseTour();
    } else if (isTour && isTourPaused) {
      resumeTour();
    } else {
      startTour();
    }
  }

  function restartTourTimer() {
    clearTimeout(tourTimer);

    if (!isTour || isTourPaused) return;

    tourStartTime = Date.now();
    tourRemaining = TOUR_DURATION;

    if (lightboxProgressBar) {
      lightboxProgressBar.style.transition = 'none';
      lightboxProgressBar.style.width = '0%';
      requestAnimationFrame(() => {
        lightboxProgressBar.style.transition = `width ${TOUR_DURATION}ms linear`;
        lightboxProgressBar.style.width = '100%';
      });
    }

    tourTimer = setTimeout(() => {
      nextImage();
      restartTourTimer();
    }, TOUR_DURATION);
  }

  function pauseTour() {
    if (!isTour) return;
    isTourPaused = true;
    clearTimeout(tourTimer);

    const elapsed = Date.now() - tourStartTime;
    tourRemaining = Math.max(200, tourRemaining - elapsed);

    btnTourToggle.innerHTML = '<span class="tour-icon">▶</span><span class="tour-label">Resume</span>';
    btnTourToggle.setAttribute('aria-label', 'Resume tour slideshow');

    if (lightboxProgressBar) {
      const computedWidth = window.getComputedStyle(lightboxProgressBar).width;
      lightboxProgressBar.style.transition = 'none';
      lightboxProgressBar.style.width = computedWidth;
    }
  }

  function resumeTour() {
    if (!isTour) return;
    isTourPaused = false;
    tourStartTime = Date.now();

    btnTourToggle.innerHTML = '<span class="tour-icon">⏸</span><span class="tour-label">Pause</span>';
    btnTourToggle.setAttribute('aria-label', 'Pause tour slideshow');

    if (lightboxProgressBar) {
      lightboxProgressBar.style.transition = `width ${tourRemaining}ms linear`;
      lightboxProgressBar.style.width = '100%';
    }

    tourTimer = setTimeout(() => {
      nextImage();
      restartTourTimer();
    }, tourRemaining);
  }

  // ZOOM & PAN FUNCTIONS
  function toggleZoom() {
    if (zoomLevel === 1) {
      zoomLevel = 2;
      lightbox.classList.add('zoomed');
      btnZoomToggle.innerHTML = '<span class="zoom-icon">🔍−</span><span class="zoom-label">1x</span>';
      btnZoomToggle.setAttribute('aria-label', 'Reset zoom to 1x');
    } else {
      resetZoom();
    }
    applyTransform();
  }

  function resetZoom() {
    zoomLevel = 1;
    resetPan();
    if (lightbox) lightbox.classList.remove('zoomed');
    if (btnZoomToggle) {
      btnZoomToggle.innerHTML = '<span class="zoom-icon">🔍+</span><span class="zoom-label">2x</span>';
      btnZoomToggle.setAttribute('aria-label', 'Zoom image 2x');
    }
    applyTransform();
  }

  function resetPan() {
    currentTranslateX = 0;
    currentTranslateY = 0;
    prevTranslateX = 0;
    prevTranslateY = 0;
  }

  function applyTransform() {
    if (!lightboxImg) return;
    if (zoomLevel > 1) {
      lightboxImg.style.transform = `scale(${zoomLevel}) translate(${currentTranslateX / zoomLevel}px, ${currentTranslateY / zoomLevel}px)`;
      lightboxImg.style.cursor = isDragging ? 'grabbing' : 'grab';
    } else {
      lightboxImg.style.transform = 'scale(1) translate(0px, 0px)';
      lightboxImg.style.cursor = 'zoom-in';
    }
  }

  function startDrag(e) {
    if (zoomLevel <= 1) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    lightboxImg.style.cursor = 'grabbing';
    e.preventDefault();
  }

  function onDrag(e) {
    if (!isDragging || zoomLevel <= 1) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    // Clamp panning
    const maxPanX = window.innerWidth * 0.45;
    const maxPanY = window.innerHeight * 0.45;

    currentTranslateX = Math.max(-maxPanX, Math.min(maxPanX, prevTranslateX + dx));
    currentTranslateY = Math.max(-maxPanY, Math.min(maxPanY, prevTranslateY + dy));

    applyTransform();
  }

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    prevTranslateX = currentTranslateX;
    prevTranslateY = currentTranslateY;
    if (lightboxImg) lightboxImg.style.cursor = 'grab';
  }

  // TOUCH SWIPE & PAN
  function onTouchStart(e) {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;

      if (zoomLevel > 1) {
        isDragging = true;
        startX = touchStartX;
        startY = touchStartY;
      }
    }
  }

  function onTouchMove(e) {
    if (e.touches.length === 1) {
      touchEndX = e.touches[0].clientX;
      touchEndY = e.touches[0].clientY;

      if (zoomLevel > 1 && isDragging) {
        e.preventDefault();
        const dx = touchEndX - startX;
        const dy = touchEndY - startY;
        const maxPanX = window.innerWidth * 0.45;
        const maxPanY = window.innerHeight * 0.45;
        currentTranslateX = Math.max(-maxPanX, Math.min(maxPanX, prevTranslateX + dx));
        currentTranslateY = Math.max(-maxPanY, Math.min(maxPanY, prevTranslateY + dy));
        applyTransform();
      }
    }
  }

  function onTouchEnd() {
    if (zoomLevel > 1) {
      isDragging = false;
      prevTranslateX = currentTranslateX;
      prevTranslateY = currentTranslateY;
      return;
    }

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) && touchEndX !== 0) {
      if (deltaX < 0) {
        nextImage();
        if (isTour) restartTourTimer();
      } else {
        prevImage();
        if (isTour) restartTourTimer();
      }
    }
    touchStartX = 0;
    touchEndX = 0;
  }

  // KEYBOARD NAVIGATION
  function onKeyDown(e) {
    if (!isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextImage();
      if (isTour) restartTourTimer();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevImage();
      if (isTour) restartTourTimer();
    } else if (e.key === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      toggleTour();
    } else if (e.key === 'Tab') {
      // Focus Trap
      const focusableElements = lightbox.querySelectorAll('button:not([disabled]), [tabindex="0"]');
      const firstEl = focusableElements[0];
      const lastEl = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }
  }

})();
