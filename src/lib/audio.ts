export class AudioManager {
  private static musicAudio: HTMLAudioElement | null = null;
  private static isInitialized = false;

  private static initMusic() {
    if (this.musicAudio) return;
    // Cyberpunk ambient loop from public archive source
    this.musicAudio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_2490ebf158.mp3?filename=cyberpunk-2099-10701.mp3');
    this.musicAudio.loop = true;
    this.musicAudio.volume = 0.15;
  }

  static toggleMusic(enabled: boolean) {
    if (!this.musicAudio) this.initMusic();
    
    if (enabled) {
      this.musicAudio?.play().catch(e => console.warn('Autoplay prevented:', e));
    } else {
      this.musicAudio?.pause();
    }
  }

  static playSound(type: 'click' | 'success' | 'error' | 'hover') {
    // Only play if global store allows it (handled in UI layer or via dependency injection)
    // For this direct class, we assume the caller checks `useStore.getState().soundEnabled`
    let url = '';
    
    switch (type) {
      case 'click':
        url = 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8b817bc7c.mp3?filename=ui-click-43196.mp3';
        break;
      case 'success':
        url = 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3?filename=success-1-6297.mp3';
        break;
      case 'error':
        url = 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c8c8a73467.mp3?filename=error-126627.mp3';
        break;
      case 'hover':
        url = 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_285ce2b4d2.mp3?filename=click-button-140881.mp3'; // micro blip
        break;
    }

    if (!url) return;

    const audio = new Audio(url);
    audio.volume = type === 'hover' ? 0.1 : 0.3;
    audio.play().catch(e => console.warn('Audio play prevented:', e));
  }
}
