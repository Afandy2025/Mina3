/**
 * SET Semiconductor Manufacturing Presentation
 * Interactive Arabic RTL Presentation System
 */

class SETPresentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 15;
        this.isAnimating = false;
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.charts = {};
        this.isFullscreen = false;
        
        // Presentation data from the application_data_json
        this.data = {
            marketData: {
                globalMarket2025: 700.9,
                growthRate: 11.2,
                aiMarket2025: 82.7,
                aiGrowthRate: 29.3,
                foundryMarket: 102.4,
                egyptPotential: 985
            },
            project1Success: {
                name: "مصنع ست للألواح الإلكترونية",
                investment: 138.3,
                annualRevenue: 850,
                employees: 2500,
                roi: 185,
                successRate: "نجح بتجاوز التوقعات بنسبة 40%"
            },
            scenarios: [
                {
                    id: 1,
                    name: "السوق المحلي فقط",
                    description: "التركيز على السوق المصري مع حصة 15% من السوق المحلي",
                    investment: 3.2,
                    marketShare: "15% محلي",
                    technology: "28nm-22nm",
                    revenues: [0.42, 0.51, 0.62, 0.75, 0.91, 1.10, 1.33, 1.61, 1.95, 2.36],
                    profits: [0.02, 0.05, 0.09, 0.15, 0.23, 0.34, 0.47, 0.63, 0.82, 1.05],
                    totalProfit: 3.85,
                    roi: 20.3,
                    payback: 9.2
                },
                {
                    id: 2,
                    name: "المحلي + الشرق الأوسط وأفريقيا",
                    description: "التوسع الإقليمي مع 20% حصة محلية و8% في المنطقة",
                    investment: 5.8,
                    marketShare: "20% محلي، 8% إقليمي",
                    technology: "22nm-14nm",
                    revenues: [0.89, 1.18, 1.56, 2.06, 2.72, 3.59, 4.74, 6.26, 8.26, 10.91],
                    profits: [0.08, 0.18, 0.31, 0.49, 0.73, 1.05, 1.46, 1.98, 2.64, 3.48],
                    totalProfit: 12.40,
                    roi: 113.8,
                    payback: 4.9
                },
                {
                    id: 3,
                    name: "المحلي + العالمي",
                    description: "دخول السوق العالمي بقوة مع حصة 0.5% عالمياً",
                    investment: 12.5,
                    marketShare: "25% محلي، 0.5% عالمي",
                    technology: "14nm-5nm",
                    revenues: [1.85, 2.63, 3.74, 5.31, 7.55, 10.73, 15.26, 21.71, 30.85, 43.86],
                    profits: [0.15, 0.35, 0.67, 1.18, 1.96, 3.12, 4.83, 7.38, 11.15, 16.71],
                    totalProfit: 47.50,
                    roi: 280.0,
                    payback: 2.8
                },
                {
                    id: 4,
                    name: "العالمي + الشراكات",
                    description: "شراكات مع Samsung وIntel ومكافأة 20% على الإيرادات",
                    investment: 18.0,
                    marketShare: "30% محلي، 0.8% عالمي",
                    technology: "7nm-3nm",
                    revenues: [3.25, 4.88, 7.32, 10.98, 16.47, 24.71, 37.06, 55.59, 83.39, 125.08],
                    profits: [0.38, 0.79, 1.46, 2.52, 4.21, 6.93, 11.34, 18.35, 29.51, 47.31],
                    totalProfit: 122.80,
                    roi: 582.2,
                    payback: 1.9
                },
                {
                    id: 5,
                    name: "الحل الشامل + شرائح AI",
                    description: "إنتاج شرائح AI المتقدمة وشراكات مع Nvidia وApple",
                    investment: 25.0,
                    marketShare: "35% محلي، 1.2% عالمي AI",
                    technology: "5nm-3nm + AI",
                    revenues: [5.85, 9.98, 17.02, 29.04, 49.56, 84.58, 144.37, 246.46, 420.72, 718.23],
                    profits: [0.92, 2.19, 4.76, 9.68, 18.84, 35.12, 63.53, 112.41, 194.33, 332.64],
                    totalProfit: 774.42,
                    roi: 2997.7,
                    payback: 1.3
                }
            ]
        };
        
        this.init();
    }
    
    init() {
        console.log('🚀 تهيئة عرض مصنع ست للمعالجات والشرائح الإلكترونية المتقدمة...');
        
        // Show loading screen first
        this.showLoadingScreen();
        
        // Initialize after loading
        setTimeout(() => {
            this.setupEventListeners();
            this.updateUI();
            this.initializeSlideAnimations();
            this.hideLoadingScreen();
            console.log('✅ تم تحميل العرض بنجاح - 15 شريحة جاهزة');
        }, 2500);
    }
    
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const progressBar = document.getElementById('loading-progress');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            if (progressBar) {
                progressBar.style.width = `${progress}%`;
            }
        }, 150);
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }
    
    setupEventListeners() {
        // Navigation buttons - Fixed event handling
        const prevBtn = document.getElementById('prev-slide-btn');
        const nextBtn = document.getElementById('next-slide-btn');
        const fullscreenBtn = document.getElementById('fullscreen-toggle');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Previous button clicked - current slide:', this.currentSlide);
                this.previousSlide();
            });
            
            // Also add mousedown event as backup
            prevBtn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Next button clicked - current slide:', this.currentSlide);
                this.nextSlide();
            });
            
            // Also add mousedown event as backup
            nextBtn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        }
        
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleFullscreen();
            });
        }
        
        // CTA buttons - Fixed selectors
        const confirmInvestmentBtn = document.getElementById('confirm-investment');
        const scheduleMeetingBtn = document.getElementById('schedule-meeting');
        
        if (confirmInvestmentBtn) {
            confirmInvestmentBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Investment confirmation button clicked');
                this.handleInvestmentConfirmation();
            });
        }
        
        if (scheduleMeetingBtn) {
            scheduleMeetingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Schedule meeting button clicked');
                this.handleMeetingRequest();
            });
        }
        
        // Keyboard navigation - Fixed for RTL
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
        
        // Touch events for mobile
        this.setupTouchEvents();
        
        // Window events
        window.addEventListener('resize', () => {
            this.handleResize();
        });
        
        document.addEventListener('fullscreenchange', () => {
            this.handleFullscreenChange();
        });
        
        document.addEventListener('webkitfullscreenchange', () => {
            this.handleFullscreenChange();
        });
        
        document.addEventListener('mozfullscreenchange', () => {
            this.handleFullscreenChange();
        });
        
        console.log('🎮 تم إعداد مستمعي الأحداث بنجاح');
    }
    
    setupTouchEvents() {
        const presentationMain = document.querySelector('.presentation-main');
        if (!presentationMain) return;
        
        presentationMain.addEventListener('touchstart', (e) => {
            this.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        presentationMain.addEventListener('touchend', (e) => {
            this.touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
    }
    
    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide (RTL)
                this.nextSlide();
            } else {
                // Swipe right - previous slide (RTL)
                this.previousSlide();
            }
        }
    }
    
    handleKeyPress(e) {
        if (this.isAnimating) return;
        
        // Check if a modal is open
        const modal = document.querySelector('.custom-modal.show');
        if (modal) return; // Don't handle navigation when modal is open
        
        console.log('Key pressed:', e.key);
        
        switch(e.key) {
            case 'ArrowRight': // في RTL السهم الأيمن = السابق
                e.preventDefault();
                console.log('Arrow Right pressed - going to previous slide');
                this.previousSlide();
                break;
            case 'ArrowLeft': // في RTL السهم الأيسر = التالي
                e.preventDefault();
                console.log('Arrow Left pressed - going to next slide');
                this.nextSlide();
                break;
            case ' ':
            case 'PageDown':
                e.preventDefault();
                console.log('Space/PageDown pressed - going to next slide');
                this.nextSlide();
                break;
            case 'PageUp':
                e.preventDefault();
                console.log('PageUp pressed - going to previous slide');
                this.previousSlide();
                break;
            case 'Home':
                e.preventDefault();
                console.log('Home pressed - going to first slide');
                this.goToSlide(1);
                break;
            case 'End':
                e.preventDefault();
                console.log('End pressed - going to last slide');
                this.goToSlide(this.totalSlides);
                break;
            case 'Escape':
                if (this.isFullscreen) {
                    this.exitFullscreen();
                }
                break;
            case 'F11':
                e.preventDefault();
                this.toggleFullscreen();
                break;
        }
    }
    
    nextSlide() {
        console.log(`nextSlide called - current: ${this.currentSlide}, total: ${this.totalSlides}, isAnimating: ${this.isAnimating}`);
        
        if (this.isAnimating) {
            console.log('Animation in progress, skipping');
            return;
        }
        
        if (this.currentSlide >= this.totalSlides) {
            console.log('Already at last slide');
            return;
        }
        
        this.goToSlide(this.currentSlide + 1);
    }
    
    previousSlide() {
        console.log(`previousSlide called - current: ${this.currentSlide}, isAnimating: ${this.isAnimating}`);
        
        if (this.isAnimating) {
            console.log('Animation in progress, skipping');
            return;
        }
        
        if (this.currentSlide <= 1) {
            console.log('Already at first slide');
            return;
        }
        
        this.goToSlide(this.currentSlide - 1);
    }
    
    goToSlide(slideNumber) {
        console.log(`goToSlide called - target: ${slideNumber}, current: ${this.currentSlide}`);
        
        if (this.isAnimating) {
            console.log('Animation in progress, cannot change slide');
            return;
        }
        
        if (slideNumber === this.currentSlide) {
            console.log('Already on target slide');
            return;
        }
        
        if (slideNumber < 1 || slideNumber > this.totalSlides) {
            console.log('Invalid slide number');
            return;
        }
        
        console.log(`📍 الانتقال إلى الشريحة ${slideNumber} من ${this.currentSlide}`);
        
        this.isAnimating = true;
        
        const currentSlideEl = document.getElementById(`slide-${this.currentSlide}`);
        const targetSlideEl = document.getElementById(`slide-${slideNumber}`);
        
        if (!currentSlideEl || !targetSlideEl) {
            console.error('عناصر الشرائح غير موجودة');
            this.isAnimating = false;
            return;
        }
        
        // Remove active class from current slide
        currentSlideEl.classList.remove('active');
        
        // Add prev class for animation direction
        if (slideNumber < this.currentSlide) {
            targetSlideEl.classList.add('prev');
        }
        
        // Update current slide
        const previousSlide = this.currentSlide;
        this.currentSlide = slideNumber;
        
        // Activate new slide
        setTimeout(() => {
            targetSlideEl.classList.add('active');
            targetSlideEl.classList.remove('prev');
            
            // Update UI and initialize animations
            this.updateUI();
            this.initializeSlideAnimations();
            
            // Create charts if needed
            this.createChartsForCurrentSlide();
            
            console.log(`✅ Transitioned from slide ${previousSlide} to slide ${slideNumber}`);
            
            // Reset animation flag
            setTimeout(() => {
                this.isAnimating = false;
                console.log('Animation flag reset');
            }, 400);
            
        }, 50);
    }
    
    updateUI() {
        // Update slide counter
        const currentSlideEl = document.getElementById('current-slide-num');
        const totalSlidesEl = document.getElementById('total-slides-num');
        
        if (currentSlideEl) currentSlideEl.textContent = this.currentSlide;
        if (totalSlidesEl) totalSlidesEl.textContent = this.totalSlides;
        
        // Update navigation buttons
        const prevBtn = document.getElementById('prev-slide-btn');
        const nextBtn = document.getElementById('next-slide-btn');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 1;
            prevBtn.style.opacity = this.currentSlide === 1 ? '0.5' : '1';
        }
        
        if (nextBtn) {
            nextBtn.disabled = this.currentSlide === this.totalSlides;
            nextBtn.style.opacity = this.currentSlide === this.totalSlides ? '0.5' : '1';
        }
        
        // Update progress bar
        const progressBar = document.getElementById('slide-progress');
        if (progressBar) {
            const progress = (this.currentSlide / this.totalSlides) * 100;
            progressBar.style.width = `${progress}%`;
        }
        
        console.log(`UI updated - slide ${this.currentSlide}/${this.totalSlides}`);
    }
    
    initializeSlideAnimations() {
        const slideId = `slide-${this.currentSlide}`;
        
        switch(this.currentSlide) {
            case 1:
                this.animateWelcomeSlide();
                break;
            case 2:
                this.animateExecutiveSlide();
                break;
            case 3:
                this.animateSuccessStory();
                break;
            case 4:
                this.animateMarketSlide();
                break;
            case 5:
                this.animateTechnologySlide();
                break;
            case 6:
            case 7:
            case 8:
            case 9:
            case 10:
                this.animateScenarioSlide();
                break;
            case 11:
                this.animateComparisonSlide();
                break;
            case 15:
                this.animateFinalSlide();
                break;
        }
    }
    
    animateWelcomeSlide() {
        // Animate counter numbers
        const counters = document.querySelectorAll('#slide-1 .stat-number[data-target]');
        counters.forEach(counter => {
            this.animateCounter(counter);
        });
        
        // Stagger animation for stat cards
        const statCards = document.querySelectorAll('#slide-1 .stat-card');
        statCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'all 0.6s ease';
                
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            }, index * 200);
        });
    }
    
    animateCounter(element) {
        const target = parseFloat(element.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easedProgress = this.easeOutCubic(progress);
            const current = target * easedProgress;
            
            // Format number
            let displayValue;
            if (target >= 1000) {
                displayValue = Math.floor(current).toLocaleString('ar-EG');
            } else if (target >= 100) {
                displayValue = Math.floor(current);
            } else {
                displayValue = current.toFixed(1);
            }
            
            element.textContent = displayValue;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    animateExecutiveSlide() {
        const cards = document.querySelectorAll('#slide-2 .executive-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateX(50px)';
                card.style.transition = 'all 0.6s ease';
                
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateX(0)';
                });
            }, index * 150);
        });
    }
    
    animateSuccessStory() {
        const elements = [
            '#slide-3 .success-header',
            '#slide-3 .success-metrics',
            '#slide-3 .success-achievements',
            '#slide-3 .success-conclusion'
        ];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(30px)';
                    element.style.transition = 'all 0.8s ease';
                    
                    requestAnimationFrame(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    });
                }, index * 300);
            }
        });
    }
    
    animateMarketSlide() {
        const cards = document.querySelectorAll('#slide-4 .market-stat-card, #slide-4 .opportunity-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(20px)';
                card.style.transition = 'all 0.6s ease';
                
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1) translateY(0)';
                });
            }, index * 100);
        });
    }
    
    animateTechnologySlide() {
        const stages = document.querySelectorAll('#slide-5 .tech-stage');
        stages.forEach((stage, index) => {
            setTimeout(() => {
                stage.style.opacity = '0';
                stage.style.transform = 'translateY(40px)';
                stage.style.transition = 'all 0.8s ease';
                
                requestAnimationFrame(() => {
                    stage.style.opacity = '1';
                    stage.style.transform = 'translateY(0)';
                });
            }, index * 200);
        });
        
        const equipmentCards = document.querySelectorAll('#slide-5 .equipment-card');
        equipmentCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateX(-30px)';
                card.style.transition = 'all 0.6s ease';
                
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateX(0)';
                });
            }, 800 + index * 100);
        });
    }
    
    animateScenarioSlide() {
        const slideSelector = `#slide-${this.currentSlide}`;
        const elements = [
            `${slideSelector} .scenario-header`,
            `${slideSelector} .scenario-metrics`,
            `${slideSelector} .scenario-details`
        ];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(30px)';
                    element.style.transition = 'all 0.8s ease';
                    
                    requestAnimationFrame(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    });
                }, index * 200);
            }
        });
    }
    
    animateComparisonSlide() {
        const table = document.querySelector('#slide-11 .comparison-table-container');
        const chart = document.querySelector('#slide-11 .comparison-chart');
        const recommendation = document.querySelector('#slide-11 .recommendation-box');
        
        [table, chart, recommendation].forEach((element, index) => {
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '0';
                    element.style.transform = 'translateX(50px)';
                    element.style.transition = 'all 0.8s ease';
                    
                    requestAnimationFrame(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateX(0)';
                    });
                }, index * 300);
            }
        });
    }
    
    animateFinalSlide() {
        const elements = [
            '#slide-15 .key-highlights',
            '#slide-15 .final-recommendation',
            '#slide-15 .action-plan',
            '#slide-15 .final-call'
        ];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                setTimeout(() => {
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(40px)';
                    element.style.transition = 'all 0.8s ease';
                    
                    requestAnimationFrame(() => {
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    });
                }, index * 300);
            }
        });
    }
    
    createChartsForCurrentSlide() {
        // Load Chart.js if not loaded
        if (typeof Chart === 'undefined') {
            this.loadChartJS();
            return;
        }
        
        const scenarioIndex = this.currentSlide - 6; // Scenarios are slides 6-10
        
        if (scenarioIndex >= 0 && scenarioIndex < 5) {
            this.createScenarioChart(scenarioIndex);
        } else if (this.currentSlide === 11) {
            this.createComparisonChart();
        }
    }
    
    loadChartJS() {
        if (document.getElementById('chartjs-script')) return;
        
        const script = document.createElement('script');
        script.id = 'chartjs-script';
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js';
        script.onload = () => {
            console.log('📊 تم تحميل Chart.js');
            this.createChartsForCurrentSlide();
        };
        document.head.appendChild(script);
    }
    
    createScenarioChart(scenarioIndex) {
        const scenario = this.data.scenarios[scenarioIndex];
        const chartId = `scenario${scenarioIndex + 1}-chart`;
        const canvas = document.getElementById(chartId);
        
        if (!canvas || this.charts[chartId]) return;
        
        const ctx = canvas.getContext('2d');
        const years = Array.from({length: 10}, (_, i) => `السنة ${i + 1}`);
        
        this.charts[chartId] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: years,
                datasets: [
                    {
                        label: 'الإيرادات (مليار دولار)',
                        data: scenario.revenues,
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'الأرباح (مليار دولار)',
                        data: scenario.profits,
                        borderColor: '#d4af37',
                        backgroundColor: 'rgba(212, 175, 55, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: 'white',
                            font: {
                                family: 'Cairo, Arial, sans-serif'
                            }
                        }
                    },
                    title: {
                        display: true,
                        text: `${scenario.name} - النمو المالي`,
                        color: '#d4af37',
                        font: {
                            size: 16,
                            weight: 'bold',
                            family: 'Cairo, Arial, sans-serif'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: { 
                            color: 'white',
                            font: {
                                family: 'Cairo, Arial, sans-serif'
                            }
                        },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    },
                    y: {
                        ticks: { 
                            color: 'white',
                            font: {
                                family: 'Cairo, Arial, sans-serif'
                            }
                        },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });
        
        console.log(`📈 تم إنشاء الرسم البياني للسيناريو ${scenarioIndex + 1}`);
    }
    
    createComparisonChart() {
        const chartId = 'comparison-chart';
        const canvas = document.getElementById(chartId);
        
        if (!canvas || this.charts[chartId]) return;
        
        const ctx = canvas.getContext('2d');
        const scenarios = this.data.scenarios;
        
        this.charts[chartId] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: scenarios.map(s => s.name),
                datasets: [
                    {
                        label: 'الاستثمار (مليار دولار)',
                        data: scenarios.map(s => s.investment),
                        backgroundColor: '#B4413C',
                        borderColor: '#DB4545',
                        borderWidth: 2
                    },
                    {
                        label: 'العائد %',
                        data: scenarios.map(s => s.roi / 10), // تقسيم على 10 للتناسب مع المقياس
                        backgroundColor: '#1FB8CD',
                        borderColor: '#5D878F',
                        borderWidth: 2
                    },
                    {
                        label: 'إجمالي الأرباح (مليار دولار)',
                        data: scenarios.map(s => s.totalProfit),
                        backgroundColor: '#D2BA4C',
                        borderColor: '#964325',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: 'white',
                            font: {
                                family: 'Cairo, Arial, sans-serif'
                            }
                        }
                    },
                    title: {
                        display: true,
                        text: 'مقارنة شاملة للسيناريوهات الخمسة',
                        color: '#d4af37',
                        font: {
                            size: 18,
                            weight: 'bold',
                            family: 'Cairo, Arial, sans-serif'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: { 
                            color: 'white',
                            maxRotation: 45,
                            font: {
                                family: 'Cairo, Arial, sans-serif'
                            }
                        },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    },
                    y: {
                        ticks: { 
                            color: 'white',
                            font: {
                                family: 'Cairo, Arial, sans-serif'
                            }
                        },
                        grid: { color: 'rgba(255,255,255,0.1)' }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                }
            }
        });
        
        console.log('📊 تم إنشاء رسم المقارنة الشامل');
    }
    
    handleInvestmentConfirmation() {
        console.log('handleInvestmentConfirmation called');
        this.showModal(
            'تأكيد الاستثمار',
            `
            <div class="investment-confirmation">
                <div class="confirmation-icon">✨</div>
                <h3>شكراً لك على اختيار الاستثمار في مستقبل التكنولوجيا!</h3>
                <div class="selected-scenario">
                    <h4>السيناريو الموصى به:</h4>
                    <div class="scenario-highlight">
                        <div class="scenario-name">الحل الشامل + شرائح AI المتقدمة</div>
                        <div class="scenario-stats">
                            <span>25 مليار دولار استثمار</span>
                            <span>2997.7% عائد</span>
                            <span>774.42 مليار دولار أرباح</span>
                        </div>
                    </div>
                </div>
                <div class="next-steps">
                    <h4>الخطوات التالية:</h4>
                    <ol>
                        <li>سيتم التواصل معك خلال 24 ساعة</li>
                        <li>اجتماع تفصيلي لمناقشة الشروط والتفاصيل</li>
                        <li>توقيع الاتفاقيات الأولية</li>
                        <li>بدء التنفيذ خلال 3 أشهر</li>
                    </ol>
                </div>
                <div class="contact-info">
                    <p><strong>للاستفسارات العاجلة:</strong></p>
                    <p>📧 invest@setmanufacturing.eg</p>
                    <p>📞 +20 100 123 4567</p>
                </div>
            </div>
            `,
            [
                { text: 'ممتاز! أتطلع للبدء', action: () => this.sendInvestmentData(), primary: true },
                { text: 'أريد مناقشة التفاصيل أولاً', action: () => this.handleMeetingRequest() }
            ]
        );
    }
    
    handleMeetingRequest() {
        console.log('handleMeetingRequest called');
        this.showModal(
            'طلب اجتماع تفصيلي',
            `
            <div class="meeting-request">
                <div class="meeting-icon">🤝</div>
                <h3>احجز اجتماعك التفصيلي الآن</h3>
                <p>سيقوم فريقنا من الخبراء بشرح جميع التفاصيل والإجابة على استفساراتك</p>
                <form class="meeting-form" id="meeting-form">
                    <div class="form-group">
                        <label>اسم الشركة *</label>
                        <input type="text" name="company" required placeholder="اسم الشركة">
                    </div>
                    <div class="form-group">
                        <label>اسم المسؤول *</label>
                        <input type="text" name="name" required placeholder="اسم المسؤول">
                    </div>
                    <div class="form-group">
                        <label>البريد الإلكتروني *</label>
                        <input type="email" name="email" required placeholder="البريد الإلكتروني">
                    </div>
                    <div class="form-group">
                        <label>رقم الهاتف *</label>
                        <input type="tel" name="phone" required placeholder="رقم الهاتف">
                    </div>
                    <div class="form-group">
                        <label>التوقيت المفضل</label>
                        <select name="preferred-time">
                            <option value="morning">صباحاً (9:00 - 12:00)</option>
                            <option value="afternoon">بعد الظهر (12:00 - 17:00)</option>
                            <option value="evening">مساءً (17:00 - 20:00)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>ملاحظات إضافية</label>
                        <textarea name="notes" placeholder="أي ملاحظات أو استفسارات خاصة"></textarea>
                    </div>
                </form>
            </div>
            `,
            [
                { text: 'إرسال طلب الاجتماع', action: () => this.submitMeetingRequest(), primary: true },
                { text: 'إلغاء', action: () => {} }
            ]
        );
    }
    
    showModal(title, content, buttons = []) {
        // Remove existing modal
        const existingModal = document.querySelector('.custom-modal');
        if (existingModal) existingModal.remove();
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'custom-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-container">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="modal-close" aria-label="إغلاق">×</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                <div class="modal-footer">
                    ${buttons.map(btn => 
                        `<button class="btn ${btn.primary ? 'btn--primary' : 'btn--secondary'}" data-action="${buttons.indexOf(btn)}">${btn.text}</button>`
                    ).join('')}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add modal styles
        this.addModalStyles();
        
        // Setup event listeners
        modal.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const actionIndex = parseInt(e.target.getAttribute('data-action'));
                if (buttons[actionIndex] && buttons[actionIndex].action) {
                    buttons[actionIndex].action();
                }
                modal.remove();
            });
        });
        
        modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
        modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());
        
        // Show modal with animation
        requestAnimationFrame(() => {
            modal.classList.add('show');
        });
        
        // Handle escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }
    
    addModalStyles() {
        if (document.getElementById('modal-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .custom-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
                direction: rtl;
                text-align: right;
            }
            
            .custom-modal.show {
                opacity: 1;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(10px);
            }
            
            .modal-container {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, #1e3a8a, #0f172a);
                border: 3px solid #d4af37;
                border-radius: 20px;
                max-width: 600px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                color: white;
                font-family: 'Cairo', Arial, sans-serif;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 2rem;
                border-bottom: 2px solid rgba(212, 175, 55, 0.3);
            }
            
            .modal-header h2 {
                color: #d4af37;
                margin: 0;
                font-size: 1.5rem;
            }
            
            .modal-close {
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                padding: 0.5rem;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }
            
            .modal-close:hover {
                background: rgba(255, 255, 255, 0.1);
                transform: rotate(90deg);
            }
            
            .modal-body {
                padding: 2rem;
            }
            
            .modal-footer {
                padding: 2rem;
                border-top: 2px solid rgba(212, 175, 55, 0.3);
                display: flex;
                gap: 1rem;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .investment-confirmation {
                text-align: center;
            }
            
            .confirmation-icon {
                font-size: 4rem;
                margin-bottom: 1rem;
            }
            
            .selected-scenario {
                background: rgba(212, 175, 55, 0.1);
                padding: 2rem;
                border-radius: 15px;
                margin: 2rem 0;
            }
            
            .scenario-name {
                font-size: 1.3rem;
                font-weight: bold;
                color: #d4af37;
                margin-bottom: 1rem;
            }
            
            .scenario-stats {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }
            
            .scenario-stats span {
                background: rgba(255, 255, 255, 0.1);
                padding: 0.5rem;
                border-radius: 10px;
                font-size: 0.9rem;
            }
            
            .next-steps {
                text-align: right;
                margin: 2rem 0;
            }
            
            .next-steps h4 {
                color: #d4af37;
                margin-bottom: 1rem;
            }
            
            .next-steps ol {
                padding-right: 1.5rem;
            }
            
            .next-steps li {
                margin-bottom: 0.5rem;
                padding: 0.5rem;
                background: rgba(255, 255, 255, 0.05);
                border-radius: 8px;
            }
            
            .meeting-request {
                text-align: center;
            }
            
            .meeting-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }
            
            .meeting-form {
                text-align: right;
                margin-top: 2rem;
            }
            
            .form-group {
                margin-bottom: 1.5rem;
            }
            
            .form-group label {
                display: block;
                margin-bottom: 0.5rem;
                color: #d4af37;
                font-weight: 600;
            }
            
            .form-group input,
            .form-group select,
            .form-group textarea {
                width: 100%;
                padding: 1rem;
                border: 2px solid rgba(255, 255, 255, 0.2);
                border-radius: 10px;
                background: rgba(255, 255, 255, 0.1);
                color: white;
                font-family: 'Cairo', Arial, sans-serif;
                font-size: 1rem;
                transition: border-color 0.3s ease;
            }
            
            .form-group input:focus,
            .form-group select:focus,
            .form-group textarea:focus {
                outline: none;
                border-color: #d4af37;
                box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.2);
            }
            
            .form-group textarea {
                min-height: 100px;
                resize: vertical;
            }
            
            .form-group input::placeholder,
            .form-group textarea::placeholder {
                color: rgba(255, 255, 255, 0.6);
            }
            
            .contact-info {
                background: rgba(255, 255, 255, 0.05);
                padding: 1.5rem;
                border-radius: 15px;
                margin-top: 2rem;
                text-align: center;
            }
            
            .contact-info p {
                margin-bottom: 0.5rem;
            }
            
            @media (max-width: 768px) {
                .modal-container {
                    width: 95%;
                    max-height: 90vh;
                }
                
                .modal-header,
                .modal-body,
                .modal-footer {
                    padding: 1.5rem;
                }
                
                .scenario-stats {
                    align-items: center;
                }
                
                .modal-footer {
                    flex-direction: column;
                }
                
                .modal-footer .btn {
                    width: 100%;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    submitMeetingRequest() {
        const form = document.getElementById('meeting-form');
        if (!form) return;
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Basic validation
        if (!data.company || !data.name || !data.email || !data.phone) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('يرجى إدخال بريد إلكتروني صالح');
            return;
        }
        
        console.log('📅 تم إرسال طلب اجتماع:', data);
        
        this.showNotification('تم إرسال طلب الاجتماع بنجاح! سيتم التواصل معكم خلال 24 ساعة.', 'success');
    }
    
    sendInvestmentData() {
        const investmentData = {
            scenario: this.data.scenarios[4], // السيناريو الخامس
            timestamp: new Date().toISOString(),
            investor: 'أحمد أبو هشيمة'
        };
        
        console.log('💰 تم تأكيد الاستثمار:', investmentData);
        
        this.showNotification('تم تسجيل اهتمامكم بالاستثمار! سيتم التواصل معكم قريباً.', 'success');
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">${type === 'success' ? '✅' : 'ℹ️'}</div>
                <div class="notification-message">${message}</div>
            </div>
        `;
        
        // Add notification styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#1e3a8a'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10001;
            font-family: 'Cairo', Arial, sans-serif;
            max-width: 400px;
            border: 2px solid #d4af37;
            backdrop-filter: blur(10px);
            direction: rtl;
            text-align: right;
            animation: slideInRight 0.5s ease;
        `;
        
        // Add animation styles
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                
                .notification-icon {
                    font-size: 1.5rem;
                }
                
                .notification-message {
                    flex: 1;
                    font-weight: 500;
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideInRight 0.5s ease reverse';
                setTimeout(() => notification.remove(), 500);
            }
        }, 5000);
    }
    
    toggleFullscreen() {
        if (!this.isFullscreen) {
            this.enterFullscreen();
        } else {
            this.exitFullscreen();
        }
    }
    
    enterFullscreen() {
        const element = document.documentElement;
        
        if (element.requestFullscreen) {
            element.requestFullscreen();
        } else if (element.mozRequestFullScreen) {
            element.mozRequestFullScreen();
        } else if (element.webkitRequestFullscreen) {
            element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) {
            element.msRequestFullscreen();
        }
    }
    
    exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
    
    handleFullscreenChange() {
        this.isFullscreen = Boolean(
            document.fullscreenElement ||
            document.webkitFullscreenElement ||
            document.mozFullScreenElement ||
            document.msFullscreenElement
        );
        
        if (this.isFullscreen) {
            document.body.classList.add('fullscreen-mode');
        } else {
            document.body.classList.remove('fullscreen-mode');
        }
    }
    
    handleResize() {
        // Redraw charts on resize
        Object.values(this.charts).forEach(chart => {
            if (chart && typeof chart.resize === 'function') {
                chart.resize();
            }
        });
        
        // Close any open modals on mobile rotation
        const modals = document.querySelectorAll('.custom-modal');
        if (window.innerWidth <= 768) {
            modals.forEach(modal => modal.remove());
        }
    }
    
    // Public API methods
    jumpToSlide(slideNumber) {
        this.goToSlide(slideNumber);
    }
    
    getDataSummary() {
        return {
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            scenarios: this.data.scenarios.length,
            recommendedScenario: this.data.scenarios[4]
        };
    }
    
    exportPresentationData() {
        const exportData = {
            presentationTitle: 'مصنع ست للمعالجات والشرائح الإلكترونية المتقدمة',
            currentSlide: this.currentSlide,
            totalSlides: this.totalSlides,
            data: this.data,
            exportTimestamp: new Date().toISOString(),
            exportDate: new Date().toLocaleDateString('ar-EG'),
            recommendedScenario: this.data.scenarios[4]
        };
        
        const jsonString = JSON.stringify(exportData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'set-semiconductor-presentation-data.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        console.log('📄 تم تصدير بيانات العرض');
    }
}

// Initialize presentation when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌟 بدء تحميل عرض مصنع ست للمعالجات والشرائح الإلكترونية المتقدمة');
    
    const presentation = new SETPresentation();
    
    // Make presentation globally accessible
    window.setPresentation = presentation;
    
    // Add some helpful console commands
    console.log(`
🎯 أوامر مفيدة في وحدة التحكم:
- setPresentation.jumpToSlide(رقم_الشريحة)
- setPresentation.getDataSummary()
- setPresentation.exportPresentationData()

⌨️ اختصارات لوحة المفاتيح:
- السهم الأيسر: الشريحة التالية
- السهم الأيمن: الشريحة السابقة  
- مسطرة المسافة: الشريحة التالية
- Home/End: أول/آخر شريحة
- F11: ملء الشاشة
- Escape: الخروج من ملء الشاشة

📱 على الأجهزة المحمولة:
- اسحب يميناً/يساراً للتنقل بين الشرائح
- اضغط على أزرار التنقل في الأعلى

🖱️ أزرار التنقل:
- الأزرار الدائرية في أعلى اليسار
- أزرار الاستثمار في الشريحة الأخيرة
    `);
});