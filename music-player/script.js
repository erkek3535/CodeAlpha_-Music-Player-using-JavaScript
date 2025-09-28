class MusicPlayer {
    constructor() {
        // Audio element
        this.audio = document.getElementById('audio-player');
        
        // Control elements
        this.playPauseBtn = document.getElementById('play-pause-btn');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.shuffleBtn = document.getElementById('shuffle-btn');
        this.repeatBtn = document.getElementById('repeat-btn');
        
        // Progress elements
        this.progressBar = document.querySelector('.progress-bar');
        this.progressFill = document.getElementById('progress');
        this.progressHandle = document.getElementById('progress-handle');
        this.currentTimeEl = document.getElementById('current-time');
        this.totalTimeEl = document.getElementById('total-time');
        
        // Volume elements
        this.volumeSlider = document.getElementById('volume-slider');
        
        // Song info elements
        this.songTitle = document.getElementById('song-title');
        this.artistName = document.getElementById('artist-name');
        this.albumImage = document.getElementById('album-image');
        
        // Playlist elements
        this.playlistBtn = document.getElementById('playlist-btn');
        this.playlistContainer = document.getElementById('playlist-container');
        this.closePlaylistBtn = document.getElementById('close-playlist');
        this.playlistItems = document.querySelectorAll('.playlist-item');
        
        // Player state
        this.isPlaying = false;
        this.currentSongIndex = 0;
        this.isShuffled = false;
        this.repeatMode = 'none'; // 'none', 'one', 'all'
        this.isDragging = false;
        
        // Playlist data
        this.playlist = [
            {
                src: 'audio/blinding_lights.mp3',
                title: 'Blinding Lights',
                artist: 'The Weeknd',
                duration: '3:20',
                image: 'assets/the_weeknd.jpg'
            },
            {
                src: 'audio/shape_of_you.mp3',
                title: 'Shape of You',
                artist: 'Ed Sheeran',
                duration: '3:53',
                image: 'assets/ed_sheeran.jpg'
            },
            {
                src: 'audio/bad_guy.mp3',
                title: 'Bad Guy',
                artist: 'Billie Eilish',
                duration: '3:14',
                image: 'assets/billie_eilish.jpg'
            },
            {
                src: 'audio/watermelon_sugar.mp3',
                title: 'Watermelon Sugar',
                artist: 'Harry Styles',
                duration: '2:54',
                image: 'assets/harry_styles.jpg'
            },
            {
                src: 'audio/levitating.mp3',
                title: 'Levitating',
                artist: 'Dua Lipa',
                duration: '3:23',
                image: 'assets/dua_lipa.jpg'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadSong(this.currentSongIndex);
        this.updatePlaylistUI();
    }
    
    setupEventListeners() {
        // Play/Pause button
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
        
        // Previous/Next buttons
        this.prevBtn.addEventListener('click', () => this.previousSong());
        this.nextBtn.addEventListener('click', () => this.nextSong());
        
        // Shuffle button
        this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        
        // Repeat button
        this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        
        // Volume slider
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Progress bar events
        this.progressBar.addEventListener('click', (e) => this.setProgress(e));
        this.progressBar.addEventListener('mousedown', () => this.isDragging = true);
        document.addEventListener('mouseup', () => this.isDragging = false);
        this.progressBar.addEventListener('mousemove', (e) => {
            if (this.isDragging) this.setProgress(e);
        });
        
        // Audio events
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.handleSongEnd());
        this.audio.addEventListener('loadstart', () => this.showLoading());
        this.audio.addEventListener('canplay', () => this.hideLoading());
        
        // Playlist events
        this.playlistBtn.addEventListener('click', () => this.togglePlaylist());
        this.closePlaylistBtn.addEventListener('click', () => this.togglePlaylist());
        this.playlistContainer.addEventListener('click', (e) => {
            if (e.target === this.playlistContainer) this.togglePlaylist();
        });
        
        // Playlist item events
        this.playlistItems.forEach((item, index) => {
            item.addEventListener('click', () => this.selectSong(index));
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            document.body.classList.add('playing');
        }).catch(error => {
            console.error('Error playing audio:', error);
            this.showError('Unable to play audio. Please check if the file exists.');
        });
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        document.body.classList.remove('playing');
    }
    
    previousSong() {
        if (this.isShuffled) {
            this.currentSongIndex = Math.floor(Math.random() * this.playlist.length);
        } else {
            this.currentSongIndex = this.currentSongIndex > 0 ? this.currentSongIndex - 1 : this.playlist.length - 1;
        }
        this.loadSong(this.currentSongIndex);
        if (this.isPlaying) this.play();
    }
    
    nextSong() {
        if (this.isShuffled) {
            this.currentSongIndex = Math.floor(Math.random() * this.playlist.length);
        } else {
            this.currentSongIndex = this.currentSongIndex < this.playlist.length - 1 ? this.currentSongIndex + 1 : 0;
        }
        this.loadSong(this.currentSongIndex);
        if (this.isPlaying) this.play();
    }
    
    loadSong(index) {
        const song = this.playlist[index];
        this.audio.src = song.src;
        this.songTitle.textContent = song.title;
        this.artistName.textContent = song.artist;
        this.albumImage.src = song.image || 'assets/default-album.jpg';
        this.albumImage.alt = `${song.title} - ${song.artist}`;
        
        this.currentSongIndex = index;
        this.updatePlaylistUI();
        
        // Reset progress
        this.progressFill.style.width = '0%';
        this.progressHandle.style.left = '0%';
        this.currentTimeEl.textContent = '0:00';
    }
    
    selectSong(index) {
        this.loadSong(index);
        this.play();
        this.togglePlaylist();
    }
    
    setVolume(value) {
        this.audio.volume = value / 100;
    }
    
    setProgress(e) {
        const rect = this.progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const time = percent * this.audio.duration;
        
        if (!isNaN(time)) {
            this.audio.currentTime = time;
        }
    }
    
    updateProgress() {
        if (!this.isDragging && this.audio.duration) {
            const percent = (this.audio.currentTime / this.audio.duration) * 100;
            this.progressFill.style.width = percent + '%';
            this.progressHandle.style.left = percent + '%';
            this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
        }
    }
    
    updateDuration() {
        if (this.audio.duration) {
            this.totalTimeEl.textContent = this.formatTime(this.audio.duration);
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    toggleShuffle() {
        this.isShuffled = !this.isShuffled;
        this.shuffleBtn.classList.toggle('active', this.isShuffled);
    }
    
    toggleRepeat() {
        const modes = ['none', 'all', 'one'];
        const currentIndex = modes.indexOf(this.repeatMode);
        this.repeatMode = modes[(currentIndex + 1) % modes.length];
        
        this.repeatBtn.classList.toggle('active', this.repeatMode !== 'none');
        
        if (this.repeatMode === 'one') {
            this.repeatBtn.innerHTML = '<i class="fas fa-redo-alt"></i>';
        } else {
            this.repeatBtn.innerHTML = '<i class="fas fa-redo"></i>';
        }
    }
    
    handleSongEnd() {
        if (this.repeatMode === 'one') {
            this.audio.currentTime = 0;
            this.play();
        } else if (this.repeatMode === 'all' || this.currentSongIndex < this.playlist.length - 1) {
            this.nextSong();
        } else {
            this.pause();
            this.audio.currentTime = 0;
        }
    }
    
    togglePlaylist() {
        this.playlistContainer.classList.toggle('hidden');
    }
    
    updatePlaylistUI() {
        this.playlistItems.forEach((item, index) => {
            item.classList.toggle('active', index === this.currentSongIndex);
        });
    }
    
    handleKeyboard(e) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                this.togglePlayPause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previousSong();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextSong();
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.setVolume(Math.min(100, this.volumeSlider.value * 1 + 10));
                this.volumeSlider.value = this.audio.volume * 100;
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.setVolume(Math.max(0, this.volumeSlider.value * 1 - 10));
                this.volumeSlider.value = this.audio.volume * 100;
                break;
        }
    }
    
    showLoading() {
        this.playPauseBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    }
    
    hideLoading() {
        if (this.isPlaying) {
            this.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            this.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }
    
    showError(message) {
        // Create a simple error notification
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff4757;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            document.body.removeChild(errorDiv);
        }, 5000);
    }
}

// Initialize the music player when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});

// Add some demo functionality for when audio files don't exist
document.addEventListener('DOMContentLoaded', () => {
    // Create demo audio context for testing without actual files
    const createDemoAudio = () => {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        
        return { oscillator, gainNode, audioContext };
    };
    
    // Add demo mode indicator
    const demoIndicator = document.createElement('div');
    demoIndicator.style.cssText = `
        position: fixed;
        top: 10px;
        left: 10px;
        background: rgba(102, 126, 234, 0.9);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        z-index: 1000;
    `;
    demoIndicator.textContent = 'Demo Mode - Add audio files to /audio folder';
    document.body.appendChild(demoIndicator);
});

