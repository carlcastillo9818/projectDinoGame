export class EndingAudioScene extends Phaser.Scene {
    constructor() {
        super({ key: 'EndingAudioScene' }); // ', active: true' makes it run immediately
    }

    create() {
        // Play the music once globally
        this.bgMusic = this.sound.add('epilogue_music', { 
            loop: true, 
            volume: 1 
        });
        this.bgMusic.play();

        // (Optional) Store it in the registry ONLY if other scenes need to change volume/mute it later
        this.registry.set('bgMusic', this.bgMusic);
    }
}