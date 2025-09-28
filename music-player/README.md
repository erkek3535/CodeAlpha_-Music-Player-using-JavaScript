# Music Player Web Application

A modern, responsive music player built with HTML, CSS, and JavaScript featuring popular international artists and comprehensive audio controls.

## Featured Artists & Songs

### Current Playlist
1. **The Weeknd** - Blinding Lights (3:20)
2. **Ed Sheeran** - Shape of You (3:53)
3. **Billie Eilish** - Bad Guy (3:14)
4. **Harry Styles** - Watermelon Sugar (2:54)
5. **Dua Lipa** - Levitating (3:23)

## Features

### Core Functionality
- **Play/Pause Controls**: Start and stop audio playback
- **Track Navigation**: Previous and next track buttons
- **Progress Bar**: Interactive progress tracking with click-to-seek
- **Volume Control**: Adjustable volume slider
- **Song Information Display**: Shows current song title, artist, and duration
- **Time Display**: Current time and total duration

### Advanced Features
- **Playlist Management**: View and select songs from playlist
- **Shuffle Mode**: Randomize track order
- **Repeat Modes**: None, repeat all, or repeat one track
- **Autoplay**: Automatically plays next track when current ends
- **Keyboard Shortcuts**: 
  - Spacebar: Play/Pause
  - Arrow Left/Right: Previous/Next track
  - Arrow Up/Down: Volume control

### Design Features
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Gradient backgrounds and smooth animations
- **Artist-Specific Album Art**: Custom album covers for each artist
- **Rotating Animation**: Album art rotates during playback
- **Error Handling**: User-friendly error notifications
- **Demo Mode**: Graceful handling when audio files are missing

## File Structure

```
music-player/
├── index.html          # Main HTML structure
├── style.css           # CSS styling and responsive design
├── script.js           # JavaScript functionality
├── assets/             # Album art images
│   ├── default-album.jpg
│   ├── the_weeknd.jpg
│   ├── ed_sheeran.jpg
│   ├── billie_eilish.jpg
│   ├── harry_styles.jpg
│   └── dua_lipa.jpg
├── audio/              # Audio files directory
│   ├── blinding_lights.mp3
│   ├── shape_of_you.mp3
│   ├── bad_guy.mp3
│   ├── watermelon_sugar.mp3
│   ├── levitating.mp3
│   └── README.txt
└── README.md           # This file
```

## Setup Instructions

1. **Download the Files**: Download all files maintaining the directory structure
2. **Add Audio Files**: Place your MP3 files in the `audio/` directory with exact names:
   - `blinding_lights.mp3` (The Weeknd - Blinding Lights)
   - `shape_of_you.mp3` (Ed Sheeran - Shape of You)
   - `bad_guy.mp3` (Billie Eilish - Bad Guy)
   - `watermelon_sugar.mp3` (Harry Styles - Watermelon Sugar)
   - `levitating.mp3` (Dua Lipa - Levitating)
3. **Open in Browser**: Open `index.html` in any modern web browser

## Customization

### Adding New Songs
Edit the `playlist` array in `script.js`:

```javascript
this.playlist = [
    {
        src: 'audio/your-song.mp3',
        title: 'Your Song Title',
        artist: 'Artist Name',
        duration: '3:45',
        image: 'assets/your-album-art.jpg'
    }
    // Add more songs...
];
```

### Styling Customization
- Modify colors in `style.css` by changing the gradient values
- Adjust sizing by modifying the `.music-player` max-width
- Change fonts by updating the `font-family` property

## Artist Album Art

Each artist has a custom-designed album cover that reflects their musical style:
- **The Weeknd**: Dark synthwave aesthetic with neon purple/blue city vibes
- **Ed Sheeran**: Warm acoustic folk style with guitar silhouette
- **Billie Eilish**: Dark alternative aesthetic with neon green elements
- **Harry Styles**: Colorful retro 70s-inspired pop art design
- **Dua Lipa**: Futuristic disco pop with holographic effects

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

- **Pure JavaScript**: No external dependencies
- **HTML5 Audio API**: Uses native browser audio capabilities
- **CSS3 Animations**: Smooth transitions and effects
- **Responsive Design**: Mobile-first approach with media queries
- **Error Handling**: Graceful degradation when audio files are missing

## Demo Mode

When audio files are not available, the player operates in demo mode:
- Shows demo indicator in top-left corner
- Displays error messages for missing files
- All UI controls remain functional for testing
- Playlist and navigation work without actual audio

## Legal Notice

This music player is designed for personal use with legally obtained music files. Users are responsible for ensuring they have proper rights to any audio content they use with this player.

## License

This project is open source and available under the MIT License.

## Credits

- Font Awesome icons for control buttons
- Modern CSS gradients and animations
- Responsive design principles
- Custom album artwork inspired by artist aesthetics

