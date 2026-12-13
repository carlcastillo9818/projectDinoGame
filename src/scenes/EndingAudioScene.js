// Ending Audio Scene for the game, responsible for playing the epilogue music loop (between the epilogue js and coda js scenes)
export class EndingAudioScene extends Phaser.Scene {
    constructor() {
        super({ key: 'EndingAudioScene' }); // Adding a second arg ', active: true' makes it run immediately, I excluded it for this case
    }

    create() {
        // Play the music once globally
        this.bgMusic = this.sound.add('epilogue_music', { 
            loop: true, 
            volume: 1 
        });
        this.bgMusic.play();

        // Stored the sound object in the registry because other scenes need to change volume/mute it later
        this.registry.set('bgMusic', this.bgMusic);
    }
}