// Global state
let currentPage = 'home';
let fanMessages = [];
let newsletterEmails = [];
let bookingRequests = [];
let musicPlayer = {
    isPlaying: false,
    currentTrack: 0,
    progress: 25,
    currentTime: '1:23',
    tracks: [
        {
            id: 1,
            title: "Dirt Road Dreams",
            artist: "Kentay Cowboy",
            duration: "3:45",
            cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
        }
    ]
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Load home page
    showPage('home');
    
    // Load sample data
    loadSampleData();
});

// Mobile menu functionality
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close mobile menu when clicking nav links
    const mobileNavLinks = mobileMenu.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Page navigation
function showPage(pageName) {
    currentPage = pageName;
    
    // Update active nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current page links
    document.querySelectorAll(`[onclick="showPage('${pageName}')"]`).forEach(link => {
        link.classList.add('active');
    });
    
    // Load page content
    const mainContent = document.getElementById('main-content');
    
    switch(pageName) {
        case 'home':
            mainContent.innerHTML = getHomePage();
            break;
        case 'about':
            mainContent.innerHTML = getAboutPage();
            break;
        case 'music':
            mainContent.innerHTML = getMusicPage();
            setupMusicPlayer();
            break;
        case 'videos':
            mainContent.innerHTML = getVideosPage();
            break;
        case 'tour':
            mainContent.innerHTML = getTourPage();
            break;
        case 'merch':
            mainContent.innerHTML = getMerchPage();
            break;
        case 'blog':
            mainContent.innerHTML = getBlogPage();
            setupBlogFunctionality();
            break;
        case 'booking':
            mainContent.innerHTML = getBookingPage();
            setupBookingForm();
            break;
    }
    
    // Reinitialize Lucide icons for new content
    lucide.createIcons();
}

// Toast notifications
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'error' : ''}`;
    
    const icon = type === 'error' ? 'x-circle' : 'check-circle';
    toast.innerHTML = `
        <div class="flex items-center space-x-3">
            <i data-lucide="${icon}" class="w-5 h-5 ${type === 'error' ? 'text-red-500' : 'text-green-500'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    lucide.createIcons();
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Video player function
function openVideo(videoId) {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
}

// Load sample data
function loadSampleData() {
    // Sample fan messages
    fanMessages = [
        {
            id: 1,
            name: "Sarah Johnson",
            city: "Nashville, TN",
            message: "Your music has been the soundtrack to my life! Can't wait to see you live again!",
            likes: 12,
            createdAt: new Date(Date.now() - 86400000) // 1 day ago
        },
        {
            id: 2,
            name: "Mike Rodriguez",
            city: "Austin, TX",
            message: "Dirt Road Dreams got me through some tough times. Thank you for the authenticity!",
            likes: 8,
            createdAt: new Date(Date.now() - 172800000) // 2 days ago
        },
        {
            id: 3,
            name: "Emma Williams",
            city: "Atlanta, GA",
            message: "Love how you blend country and rap! Keep making that unique sound!",
            likes: 15,
            createdAt: new Date(Date.now() - 259200000) // 3 days ago
        }
    ];
}

// Newsletter signup
function subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address.', 'error');
        return;
    }
    
    // Check if email already exists
    if (newsletterEmails.includes(email)) {
        showToast("You're already subscribed to our newsletter!", 'error');
        return;
    }
    
    newsletterEmails.push(email);
    showToast("You've been added to our mailing list. Welcome to the Jake Rivers family!");
    
    // Clear the form
    const form = document.getElementById('newsletter-form');
    if (form) form.reset();
}

// Music player functionality
function setupMusicPlayer() {
    const playBtn = document.getElementById('music-play-btn');
    const progressBar = document.getElementById('music-progress');
    
    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }
    
    if (progressBar) {
        progressBar.addEventListener('click', function(e) {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width * 100;
            updateProgress(percent);
        });
    }
}

function togglePlay() {
    musicPlayer.isPlaying = !musicPlayer.isPlaying;
    const playBtn = document.getElementById('music-play-btn');
    const icon = playBtn.querySelector('i');
    
    if (musicPlayer.isPlaying) {
        icon.setAttribute('data-lucide', 'pause');
    } else {
        icon.setAttribute('data-lucide', 'play');
    }
    
    lucide.createIcons();
}

function updateProgress(percent) {
    musicPlayer.progress = percent;
    const progressFill = document.getElementById('music-progress-fill');
    if (progressFill) {
        progressFill.style.width = percent + '%';
    }
}

// Blog functionality
function setupBlogFunctionality() {
    const form = document.getElementById('fan-message-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            submitFanMessage();
        });
    }
    
    renderFanMessages();
}

function submitFanMessage() {
    const name = document.getElementById('fan-name').value;
    const city = document.getElementById('fan-city').value;
    const message = document.getElementById('fan-message').value;
    
    if (!name || !message) {
        showToast('Please fill in your name and message.', 'error');
        return;
    }
    
    const newMessage = {
        id: fanMessages.length + 1,
        name: name,
        city: city || null,
        message: message,
        likes: 0,
        createdAt: new Date()
    };
    
    fanMessages.unshift(newMessage);
    showToast('Message sent! Thank you for reaching out. Kentay loves hearing from fans!');
    
    // Clear form
    document.getElementById('fan-message-form').reset();
    
    // Re-render messages
    renderFanMessages();
}

function renderFanMessages() {
    const container = document.getElementById('fan-messages-container');
    if (!container) return;
    
    if (fanMessages.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8">
                <p class="text-gray-600">No messages yet. Be the first to write to Kentay!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = fanMessages.map(message => `
        <div class="card p-6 hover:shadow-xl transition-shadow">
            <div class="flex items-start space-x-4">
                <div class="${getAvatarColor(message.name)} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
                    ${getInitials(message.name)}
                </div>
                <div class="flex-1">
                    <div class="flex items-center space-x-2 mb-2">
                        <h3 class="font-semibold text-country-brown-dark">${message.name}</h3>
                        ${message.city ? `
                            <span class="text-gray-500">•</span>
                            <span class="text-gray-500 text-sm">${message.city}</span>
                        ` : ''}
                        <span class="text-gray-500">•</span>
                        <span class="text-gray-500 text-sm">${getTimeAgo(message.createdAt)}</span>
                    </div>
                    <p class="text-gray-700 leading-relaxed mb-4">${message.message}</p>
                    <div class="flex items-center space-x-4">
                        <button 
                            onclick="likeFanMessage(${message.id})" 
                            class="btn-like text-country-orange hover:text-country-brown font-semibold flex items-center space-x-1"
                        >
                            <i data-lucide="heart" class="w-4 h-4"></i>
                            <span>Like (${message.likes})</span>
                        </button>
                        <button class="text-country-orange hover:text-country-brown font-semibold flex items-center space-x-1">
                            <i data-lucide="reply" class="w-4 h-4"></i>
                            <span>Reply</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

function likeFanMessage(messageId) {
    const message = fanMessages.find(m => m.id === messageId);
    if (message) {
        message.likes++;
        renderFanMessages();
    }
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function getAvatarColor(name) {
    const colors = ['bg-country-orange', 'bg-country-brown', 'bg-country-orange-light'];
    const index = name.length % colors.length;
    return colors[index];
}

function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
}

// Booking functionality
function setupBookingForm() {
    const form = document.getElementById('booking-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            submitBookingRequest();
        });
    }
}

function submitBookingRequest() {
    const formData = new FormData(document.getElementById('booking-form'));
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.contactName || !data.email || !data.phone || !data.eventType || !data.eventDate || !data.location) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }
    
    if (!data.agreed) {
        showToast('You must agree to the terms and conditions.', 'error');
        return;
    }
    
    const booking = {
        id: bookingRequests.length + 1,
        ...data,
        createdAt: new Date()
    };
    
    bookingRequests.push(booking);
    showToast("Booking request submitted! Thank you for your interest. We'll get back to you within 48 hours.");
    
    // Clear form
    document.getElementById('booking-form').reset();
}

// Page content functions
function getHomePage() {
    return `
        <!-- Hero Section -->
        <section class="relative h-screen flex items-center justify-center text-white">
            <div 
                class="absolute inset-0 bg-cover bg-center"
                style="background-image: url('jumbotron-bg.jpg');"
            ></div>
            <div class="absolute inset-0 bg-black bg-opacity-50"></div>
            
            <div class="relative z-10 text-center px-4">
                <h1 class="text-5xl md:text-7xl font-serif font-bold mb-4">Kentay Cowboy</h1>
                <p class="text-xl md:text-2xl font-marker text-country-orange-light mb-8">
                    This Cowboy comes with a kick
                </p>
                <div class="space-x-4">
                    <button class="btn btn-primary px-8 py-3">
                        <i data-lucide="play" class="w-5 h-5 mr-2"></i>
                        Listen Now
                    </button>
                    <button onclick="showPage('tour')" class="btn bg-transparent border-2 border-white text-white hover:bg-white hover:text-country-brown px-8 py-3">
                        <i data-lucide="calendar" class="w-5 h-5 mr-2"></i>
                        Tour Dates
                    </button>
                </div>
            </div>
        </section>

        <!-- Latest News Section -->
        <section class="py-16 bg-white">
            <div class="container mx-auto px-4">
                <h2 class="text-4xl font-serif text-center mb-12 text-country-brown-dark">Latest News</h2>
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                        <img 
                            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                            alt="New Album"
                            class="w-full h-48 object-cover"
                        />
                        <div class="p-6 bg-country-cream">
                            <h3 class="text-xl font-serif font-semibold mb-2 text-country-brown-dark">
                                New Album "Country Roads & City Beats" Coming Soon
                            </h3>
                            <p class="text-gray-600 mb-4">Get ready for my latest collection of country rap anthems...</p>
                            <span class="text-country-orange font-semibold">March 15, 2024</span>
                        </div>
                    </div>
                    <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                        <img 
                            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                            alt="Summer Tour"
                            class="w-full h-48 object-cover"
                        />
                        <div class="p-6 bg-country-cream">
                            <h3 class="text-xl font-serif font-semibold mb-2 text-country-brown-dark">
                                Summer Tour Announcement
                            </h3>
                            <p class="text-gray-600 mb-4">Hitting the road this summer with 25 shows across the country...</p>
                            <span class="text-country-orange font-semibold">February 28, 2024</span>
                        </div>
                    </div>
                    <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                        <img 
                            src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                            alt="Behind the Music"
                            class="w-full h-48 object-cover"
                        />
                        <div class="p-6 bg-country-cream">
                            <h3 class="text-xl font-serif font-semibold mb-2 text-country-brown-dark">
                                Behind the Music: "Dirt Road Dreams"
                            </h3>
                            <p class="text-gray-600 mb-4">The story behind my latest hit single and what it means to me...</p>
                            <span class="text-country-orange font-semibold">February 20, 2024</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Mailing List Signup -->
        <section class="py-16 bg-country-brown wood-pattern">
            <div class="container mx-auto px-4 text-center">
                <h2 class="text-4xl font-serif text-white mb-6">Stay Connected</h2>
                <p class="text-country-tan text-lg mb-8 max-w-2xl mx-auto">
                    Be the first to know about new music, tour dates, and exclusive content. Join the Kentay Cowboy family!
                </p>
                <form id="newsletter-form" class="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onsubmit="event.preventDefault(); subscribeNewsletter(this.email.value);">
                    <input 
                        type="email" 
                        name="email"
                        placeholder="Enter your email"
                        required
                        class="input flex-1"
                    />
                    <button type="submit" class="btn btn-primary px-8 py-3">
                        <i data-lucide="mail" class="w-4 h-4 mr-2"></i>
                        Sign Up
                    </button>
                </form>
            </div>
        </section>
    `;
}

function getAboutPage() {
    return `
        <div class="py-16 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto">
                    <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">About Kentay Cowboy</h1>
                    
                    <div class="grid md:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <img 
                                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000" 
                                alt="Kentay Cowboy with guitar" 
                                class="rounded-lg shadow-xl w-full"
                            />
                        </div>
                        <div>
                            <h2 class="text-3xl font-serif mb-6 text-country-brown-dark">From Small Town to Big Dreams</h2>
                            <p class="text-gray-700 text-lg leading-relaxed mb-6">
                                Born and raised in the heart of Tennessee, Kentay Cowboy brings an authentic blend of country soul and modern rap energy to the music scene. Growing up on a farm outside Nashville, Kentay's music tells the stories of rural America with a contemporary twist that resonates with audiences everywhere.
                            </p>
                            <p class="text-gray-700 text-lg leading-relaxed mb-6">
                                With influences ranging from Johnny Cash to Eminem, Kentay creates a unique sound that bridges generations and genres. His debut album "Backroads & Beats" topped the country rap charts and established him as a rising star in the music industry.
                            </p>
                            <div class="flex flex-wrap gap-4">
                                <span class="bg-country-orange text-white px-4 py-2 text-sm font-semibold rounded">Country Rap</span>
                                <span class="bg-country-brown text-white px-4 py-2 text-sm font-semibold rounded">Singer-Songwriter</span>
                                <span class="bg-country-orange-light text-white px-4 py-2 text-sm font-semibold rounded">Producer</span>
                            </div>
                        </div>
                    </div>

                    <div class="card bg-country-cream mb-16">
                        <div class="p-8">
                            <h3 class="text-2xl font-serif mb-6 text-country-brown-dark text-center">Musical Journey</h3>
                            <div class="grid md:grid-cols-3 gap-8">
                                <div class="text-center">
                                    <div class="bg-country-orange text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <i data-lucide="baby" class="w-8 h-8"></i>
                                    </div>
                                    <h4 class="font-serif text-lg mb-2 text-country-brown-dark">Early Years</h4>
                                    <p class="text-gray-600">Started playing guitar at age 8, writing songs about farm life and small-town dreams.</p>
                                </div>
                                <div class="text-center">
                                    <div class="bg-country-brown text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <i data-lucide="mic" class="w-8 h-8"></i>
                                    </div>
                                    <h4 class="font-serif text-lg mb-2 text-country-brown-dark">First Break</h4>
                                    <p class="text-gray-600">Discovered at local talent show, signed first record deal at 19.</p>
                                </div>
                                <div class="text-center">
                                    <div class="bg-country-orange-light text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <i data-lucide="star" class="w-8 h-8"></i>
                                    </div>
                                    <h4 class="font-serif text-lg mb-2 text-country-brown-dark">Rising Star</h4>
                                    <p class="text-gray-600">Multiple chart-topping hits and sold-out concerts across the nation.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="text-center">
                        <blockquote class="text-2xl font-serif italic text-country-brown-dark mb-4">
                            "Music is the language of the soul, and I speak in country rhythms with urban poetry."
                        </blockquote>
                        <cite class="text-country-orange font-semibold">- Jake Rivers</cite>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getMusicPage() {
    return `
        <div class="py-16 bg-gradient-to-b from-country-cream to-white">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">Music</h1>
                
                <!-- Featured Album -->
                <div class="max-w-4xl mx-auto mb-16">
                    <div class="card overflow-hidden shadow-xl">
                        <div class="md:flex">
                            <div class="md:w-1/2">
                                <img 
                                    src="https://images.unsplash.com/photo-1487180144351-b8472da7d491?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800" 
                                    alt="Album cover" 
                                    class="w-full h-full object-cover"
                                />
                            </div>
                            <div class="md:w-1/2 p-8">
                                <h2 class="text-3xl font-serif mb-4 text-country-brown-dark">Country Roads & City Beats</h2>
                                <p class="text-gray-600 mb-6">Latest album featuring 12 tracks that blend traditional country storytelling with modern rap rhythms.</p>
                                <div class="space-y-3 mb-6">
                                    <div class="flex justify-between items-center p-3 bg-country-cream rounded hover:bg-country-tan transition-colors cursor-pointer group">
                                        <span>1. Dirt Road Dreams</span>
                                        <div class="flex items-center space-x-2">
                                            <span class="text-sm text-gray-500">3:45</span>
                                            <i data-lucide="play" class="w-4 h-4 text-country-orange group-hover:text-country-brown transition-colors"></i>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-country-cream rounded hover:bg-country-tan transition-colors cursor-pointer group">
                                        <span>2. City Lights, Country Nights</span>
                                        <div class="flex items-center space-x-2">
                                            <span class="text-sm text-gray-500">4:12</span>
                                            <i data-lucide="play" class="w-4 h-4 text-country-orange group-hover:text-country-brown transition-colors"></i>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center p-3 bg-country-cream rounded hover:bg-country-tan transition-colors cursor-pointer group">
                                        <span>3. Backwood Hustle</span>
                                        <div class="flex items-center space-x-2">
                                            <span class="text-sm text-gray-500">3:28</span>
                                            <i data-lucide="play" class="w-4 h-4 text-country-orange group-hover:text-country-brown transition-colors"></i>
                                        </div>
                                    </div>
                                </div>
                                <button class="btn btn-primary">
                                    <i data-lucide="music" class="w-4 h-4 mr-2"></i>
                                    Listen on Spotify
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Music Player -->
                <div class="max-w-2xl mx-auto mb-16">
                    <div class="music-player">
                        <h3 class="text-xl font-serif mb-4 text-center">Now Playing</h3>
                        <div class="flex items-center space-x-4 mb-4">
                            <img 
                                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                                alt="Track cover" 
                                class="w-16 h-16 rounded object-cover"
                            />
                            <div class="flex-1">
                                <h4 class="font-semibold">Dirt Road Dreams</h4>
                                <p class="text-country-tan">Kentay Cowboy</p>
                            </div>
                        </div>
                        <div class="space-y-4">
                            <div class="flex items-center justify-center space-x-6">
                                <button class="text-white hover:text-country-orange-light hover:bg-country-brown-dark p-2 rounded">
                                    <i data-lucide="skip-back" class="h-6 w-6"></i>
                                </button>
                                <button id="music-play-btn" class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                    <i data-lucide="play" class="h-6 w-6 ml-1"></i>
                                </button>
                                <button class="text-white hover:text-country-orange-light hover:bg-country-brown-dark p-2 rounded">
                                    <i data-lucide="skip-forward" class="h-6 w-6"></i>
                                </button>
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="text-sm text-country-tan">1:23</span>
                                <div id="music-progress" class="flex-1 progress-bar cursor-pointer">
                                    <div id="music-progress-fill" class="progress-fill" style="width: 25%;"></div>
                                </div>
                                <span class="text-sm text-country-tan">3:45</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Discography -->
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-3xl font-serif text-center mb-8 text-country-brown-dark">Discography</h2>
                    <div class="grid md:grid-cols-3 gap-8">
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                            <img 
                                src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                                alt="Album cover" 
                                class="w-full h-64 object-cover"
                            />
                            <div class="p-6">
                                <h3 class="text-xl font-serif mb-2 text-country-brown-dark">Backroads & Beats</h3>
                                <p class="text-gray-600 mb-4">2023 • 10 tracks</p>
                                <button class="text-country-orange hover:text-country-brown font-semibold">Listen Now →</button>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                            <img 
                                src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                                alt="Album cover" 
                                class="w-full h-64 object-cover"
                            />
                            <div class="p-6">
                                <h3 class="text-xl font-serif mb-2 text-country-brown-dark">Southern Stories</h3>
                                <p class="text-gray-600 mb-4">2022 • 8 tracks</p>
                                <button class="text-country-orange hover:text-country-brown font-semibold">Listen Now →</button>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                            <img 
                                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                                alt="Album cover" 
                                class="w-full h-64 object-cover"
                            />
                            <div class="p-6">
                                <h3 class="text-xl font-serif mb-2 text-country-brown-dark">First Mile</h3>
                                <p class="text-gray-600 mb-4">2021 • 6 tracks</p>
                                <button class="text-country-orange hover:text-country-brown font-semibold">Listen Now →</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getVideosPage() {
    return `
        <div class="py-16 bg-white">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">Videos</h1>
                
                <!-- Featured Video -->
                <div class="max-w-4xl mx-auto mb-16">
                    <div class="card overflow-hidden shadow-xl">
                        <div class="relative aspect-video bg-black">
                            <iframe 
                                width="100%" 
                                height="100%" 
                                src="https://www.youtube.com/embed/_YwwuNvo5Ys"
                                title="Kentay Cowboy - Double Take"
                                frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                allowfullscreen
                                class="w-full h-full"
                            ></iframe>
                        </div>
                        <div class="p-6 bg-country-brown text-white">
                            <h2 class="text-2xl font-serif mb-2">Kentay Cowboy - Double Take</h2>
                            <p class="text-country-tan">The official music video for Kentay's latest hit single</p>
                        </div>
                    </div>
                </div>

                <!-- Video Grid -->
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-3xl font-serif text-center mb-8 text-country-brown-dark">Music Videos & Performances</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group" onclick="openVideo('P2dVYeJ1gQY')">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://img.youtube.com/vi/P2dVYeJ1gQY/maxresdefault.jpg" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Kentay Cowboy - 2 F's (On the Porch Performance)</h3>
                                <p class="text-gray-600 text-sm">Live Performance • New</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group" onclick="openVideo('xH4J1f3GxsY')">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://img.youtube.com/vi/xH4J1f3GxsY/maxresdefault.jpg" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Kentay Cowboy - Liquer Talks</h3>
                                <p class="text-gray-600 text-sm">Music Video • New</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">City Lights, Country Nights</h3>
                                <p class="text-gray-600 text-sm">Music Video • 3.2M views</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://images.unsplash.com/photo-1501612780327-45045538702b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Live at Red Rocks</h3>
                                <p class="text-gray-600 text-sm">Live Performance • 1.8M views</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Behind the Scenes: Studio Sessions</h3>
                                <p class="text-gray-600 text-sm">Documentary • 892K views</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Backwood Hustle (Acoustic)</h3>
                                <p class="text-gray-600 text-sm">Acoustic Version • 1.4M views</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Stagecoach Festival 2023</h3>
                                <p class="text-gray-600 text-sm">Festival Set • 2.1M views</p>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow group">
                            <div class="relative aspect-video">
                                <img 
                                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                                    alt="Music video thumbnail" 
                                    class="w-full h-full object-cover"
                                />
                                <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <button class="bg-country-orange hover:bg-country-orange-light w-12 h-12 rounded-full flex items-center justify-center">
                                        <i data-lucide="play" class="h-5 w-5 ml-1"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="p-4">
                                <h3 class="font-serif text-lg mb-1 text-country-brown-dark">Small Town Big Dreams (Lyric Video)</h3>
                                <p class="text-gray-600 text-sm">Lyric Video • 756K views</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getTourPage() {
    return `
        <div class="py-16 bg-gradient-to-b from-country-cream to-white">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">Tour Dates</h1>
                
                <div class="max-w-4xl mx-auto mb-16 text-center">
                    <div class="card bg-country-brown text-white p-8">
                        <h2 class="text-3xl font-serif mb-4">Summer 2024 Tour</h2>
                        <p class="text-country-tan text-lg mb-6">
                            Join Kentay Cowboy on his biggest tour yet! 25 cities across America featuring new songs from "Country Roads & City Beats"
                        </p>
                        <button class="btn btn-primary">Get VIP Packages</button>
                    </div>
                </div>

                <div class="max-w-4xl mx-auto">
                    <div class="space-y-4">
                        <div class="card hover:shadow-xl transition-shadow">
                            <div class="p-6">
                                <div class="flex flex-col md:flex-row md:items-center justify-between">
                                    <div class="mb-4 md:mb-0">
                                        <div class="flex items-center space-x-4">
                                            <div class="text-center">
                                                <div class="text-2xl font-bold text-country-orange">MAR</div>
                                                <div class="text-3xl font-serif text-country-brown-dark">15</div>
                                            </div>
                                            <div>
                                                <h3 class="text-xl font-serif text-country-brown-dark flex items-center">
                                                    <i data-lucide="map-pin" class="w-5 h-5 mr-2"></i>
                                                    Nashville, TN
                                                </h3>
                                                <p class="text-gray-600">Grand Ole Opry</p>
                                                <p class="text-sm text-gray-500 flex items-center">
                                                    <i data-lucide="clock" class="w-4 h-4 mr-1"></i>
                                                    8:00 PM
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex space-x-3">
                                        <button class="btn btn-primary">Buy Tickets</button>
                                        <button class="btn border-2 border-country-brown text-country-brown hover:bg-country-brown hover:text-white">VIP</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="card hover:shadow-xl transition-shadow">
                            <div class="p-6">
                                <div class="flex flex-col md:flex-row md:items-center justify-between">
                                    <div class="mb-4 md:mb-0">
                                        <div class="flex items-center space-x-4">
                                            <div class="text-center">
                                                <div class="text-2xl font-bold text-country-orange">APR</div>
                                                <div class="text-3xl font-serif text-country-brown-dark">18</div>
                                            </div>
                                            <div>
                                                <h3 class="text-xl font-serif text-country-brown-dark flex items-center">
                                                    <i data-lucide="map-pin" class="w-5 h-5 mr-2"></i>
                                                    Denver, CO
                                                </h3>
                                                <p class="text-gray-600">Red Rocks Amphitheatre</p>
                                                <p class="text-sm text-gray-500 flex items-center">
                                                    <i data-lucide="clock" class="w-4 h-4 mr-1"></i>
                                                    8:00 PM
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex space-x-3">
                                        <button class="btn btn-primary">Buy Tickets</button>
                                        <button class="btn border-2 border-country-brown text-country-brown hover:bg-country-brown hover:text-white">VIP</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getMerchPage() {
    return `
        <div class="py-16 bg-white">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">Official Merchandise</h1>
                
                <div class="max-w-6xl mx-auto">
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                            <img 
                                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                                alt="Limited Edition Tour T-Shirt" 
                                class="w-full h-64 object-cover"
                            />
                            <div class="p-6">
                                <h3 class="text-xl font-serif mb-2 text-country-brown-dark">Limited Edition Tour T-Shirt</h3>
                                <p class="text-gray-600 mb-4">Official 2024 Summer Tour merchandise</p>
                                <div class="flex justify-between items-center">
                                    <span class="text-lg font-bold text-country-orange">$29.99</span>
                                    <button class="btn btn-secondary">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                            <img 
                                src="https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                                alt="Vintage Baseball Cap" 
                                class="w-full h-64 object-cover"
                            />
                            <div class="p-6">
                                <h3 class="text-xl font-serif mb-2 text-country-brown-dark">Vintage Baseball Cap</h3>
                                <p class="text-gray-600 mb-4">Embroidered logo cap</p>
                                <div class="flex justify-between items-center">
                                    <span class="text-lg font-bold text-country-orange">$24.99</span>
                                    <button class="btn btn-secondary">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                        <div class="card overflow-hidden hover:shadow-xl transition-shadow">
                            <img 
                                src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                                alt="Comfort Hoodie" 
                                class="w-full h-64 object-cover"
                            />
                            <div class="p-6">
                                <h3 class="text-xl font-serif mb-2 text-country-brown-dark">Comfort Hoodie</h3>
                                <p class="text-gray-600 mb-4">Premium cotton blend hoodie</p>
                                <div class="flex justify-between items-center">
                                    <span class="text-lg font-bold text-country-orange">$49.99</span>
                                    <button class="btn btn-secondary">Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getBlogPage() {
    return `
        <div class="py-16 bg-gradient-to-b from-country-cream to-white">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">Fan Messages</h1>
                
                <div class="max-w-2xl mx-auto mb-16">
                    <div class="card p-8">
                        <h2 class="text-2xl font-serif mb-6 text-country-brown-dark">Write to Kentay</h2>
                        <form id="fan-message-form" class="space-y-4">
                            <div>
                                <label for="fan-name" class="block text-sm font-semibold mb-2 text-country-brown-dark">Your Name *</label>
                                <input type="text" id="fan-name" name="name" required class="input" placeholder="Enter your name">
                            </div>
                            <div>
                                <label for="fan-city" class="block text-sm font-semibold mb-2 text-country-brown-dark">City (Optional)</label>
                                <input type="text" id="fan-city" name="city" class="input" placeholder="Your city">
                            </div>
                            <div>
                                <label for="fan-message" class="block text-sm font-semibold mb-2 text-country-brown-dark">Your Message *</label>
                                <textarea id="fan-message" name="message" required rows="4" class="textarea" placeholder="Share your thoughts, experiences, or just say hello!"></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary w-full">
                                <i data-lucide="send" class="w-4 h-4 mr-2"></i>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                <div class="max-w-4xl mx-auto">
                    <h2 class="text-3xl font-serif text-center mb-8 text-country-brown-dark">Recent Messages</h2>
                    <div id="fan-messages-container" class="space-y-6">
                        <!-- Messages will be loaded here by JavaScript -->
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getBookingPage() {
    return `
        <div class="py-16 bg-white">
            <div class="container mx-auto px-4">
                <h1 class="text-5xl font-serif text-center mb-12 text-country-brown-dark">Book Kentay Cowboy</h1>
                
                <div class="max-w-4xl mx-auto mb-16">
                    <div class="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 class="text-3xl font-serif mb-6 text-country-brown-dark">Performance Bookings</h2>
                            <p class="text-gray-700 text-lg leading-relaxed mb-6">
                                Book Kentay Cowboy for your next event! Whether it's a festival, private party, corporate event, or venue show, Kentay brings high-energy country rap performances that audiences love.
                            </p>
                            <div class="space-y-4">
                                <div class="flex items-center space-x-3">
                                    <i data-lucide="check-circle" class="text-country-orange w-5 h-5"></i>
                                    <span>Corporate Events & Private Parties</span>
                                </div>
                                <div class="flex items-center space-x-3">
                                    <i data-lucide="check-circle" class="text-country-orange w-5 h-5"></i>
                                    <span>Music Festivals & Concerts</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <img 
                                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                                alt="Kentay Cowboy performing live" 
                                class="rounded-lg shadow-xl w-full"
                            />
                        </div>
                    </div>
                </div>

                <div class="max-w-3xl mx-auto">
                    <div class="card p-8">
                        <h2 class="text-2xl font-serif mb-6 text-country-brown-dark text-center">Request a Booking</h2>
                        <form id="booking-form" class="space-y-6">
                            <div class="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label for="contactName" class="block text-sm font-semibold mb-2 text-country-brown-dark">Contact Name *</label>
                                    <input type="text" id="contactName" name="contactName" required class="input">
                                </div>
                                <div>
                                    <label for="email" class="block text-sm font-semibold mb-2 text-country-brown-dark">Email *</label>
                                    <input type="email" id="email" name="email" required class="input">
                                </div>
                            </div>
                            <div class="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label for="phone" class="block text-sm font-semibold mb-2 text-country-brown-dark">Phone *</label>
                                    <input type="tel" id="phone" name="phone" required class="input">
                                </div>
                                <div>
                                    <label for="eventType" class="block text-sm font-semibold mb-2 text-country-brown-dark">Event Type *</label>
                                    <select id="eventType" name="eventType" required class="input">
                                        <option value="">Select Event Type</option>
                                        <option value="corporate">Corporate Event</option>
                                        <option value="private">Private Party</option>
                                        <option value="festival">Music Festival</option>
                                        <option value="venue">Venue Show</option>
                                    </select>
                                </div>
                            </div>
                            <div class="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label for="eventDate" class="block text-sm font-semibold mb-2 text-country-brown-dark">Event Date *</label>
                                    <input type="date" id="eventDate" name="eventDate" required class="input">
                                </div>
                                <div>
                                    <label for="location" class="block text-sm font-semibold mb-2 text-country-brown-dark">Event Location *</label>
                                    <input type="text" id="location" name="location" required class="input" placeholder="City, State">
                                </div>
                            </div>
                            <div>
                                <label for="details" class="block text-sm font-semibold mb-2 text-country-brown-dark">Event Details</label>
                                <textarea id="details" name="details" rows="4" class="textarea" placeholder="Tell us more about your event, expected attendance, venue details, etc."></textarea>
                            </div>
                            <div class="flex items-center space-x-2">
                                <input type="checkbox" id="agreed" name="agreed" required class="mr-2">
                                <label for="agreed" class="text-sm text-gray-600">
                                    I agree to the terms and conditions and understand that this is a booking inquiry only. *
                                </label>
                            </div>
                            <button type="submit" class="btn btn-primary w-full">
                                <i data-lucide="calendar" class="w-4 h-4 mr-2"></i>
                                Submit Booking Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;
}