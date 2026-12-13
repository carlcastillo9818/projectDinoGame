import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

// Epilogue scene for the game, responsible for displaying the final cinematic sequence before the coda beach scene.
export class Epilogue extends Scene {
    constructor() {
        super('Epilogue');
    }

    create() {
        this.cameras.main.setBackgroundColor('#000000'); // set default background color to black for the epilogue scene

        // launch the background music specifically made for this level and the next level (two final scenes)
        if (!this.scene.isActive('EndingAudioScene')) {
            // launch will keep the audio scene playing in the 'background' instead of overriding and hiding the final scenes
            this.scene.launch('EndingAudioScene');
        }

        // create tilemap var (from Tiled)
        this.map9 = this.make.tilemap({ key: 'map9' });

        // load in all animations for all spritesheets here (place this line before all spritesheet objects are loaded in)
        createAnimations(this.anims);
        
        // Set up the epilogue movie animation if it doesn't already exist
        if (!this.anims.exists('epiloguePlayMovie')) {
            this.anims.create({
                key: 'epiloguePlayMovie',
                frames: this.anims.generateFrameNumbers('epilogueEscapeMovie', { start: 0, end: 39 }),
                frameRate: 5, // 5 frames per second for normal movement
                repeat: 0,
                hideOnComplete: false
            });
        }

        // Grab  Tiled object layer and spawn the sprite
        const epilogueMovieObjLayer = this.map9.getObjectLayer('epilogueMovie').objects.at(0);
        if (epilogueMovieObjLayer) {
            const movieBG = this.add.sprite(epilogueMovieObjLayer.x, epilogueMovieObjLayer.y, 'epilogueEscapeMovie');
            movieBG.setOrigin(0, 1);

            // Define which frame numbers have text boxes and how long to pause them (in milliseconds)
            // Example: Frame 5 pauses for 40 seconds (40000ms)
            const textFramePauses = {
                9: 4000,
                15: 4000, 
                // Add other text frames here if needed, e.g., 18: 5000
            };

            // Listen for every time the animation moves to a new frame
            movieBG.on(Phaser.Animations.Events.ANIMATION_UPDATE, (anim, frame) => {
                // frame.frame.name gives the actual 0-39 frame number from your spritesheet
                const frameNumber = Number(frame.frame.name);

                // If this frame is marked as a text frame, pause the animation!
                if (textFramePauses[frameNumber] !== undefined) {
                    movieBG.anims.pause();

                    const holdTime = textFramePauses[frameNumber];
                    // console.log(`Pausing on text frame ${frameNumber} for ${holdTime}ms`);

                    // Wait for the exact millisecond duration, then resume playback
                    this.time.delayedCall(holdTime, () => {
                        movieBG.anims.resume();
                    });
                }
            });

            // Play the animation (an entire scene animation )
            movieBG.play('epiloguePlayMovie');

            // Transition to the coda scene when finished
            movieBG.once('animationcomplete-epiloguePlayMovie', () => {
                this.scene.start('Coda');
            });
        }

        // left and right LETTER keys (A and D)
        this.wasd = this.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        // Create cursor keys for arrow key input
        this.cursors = this.input.keyboard.createCursorKeys();

        // initialize the high score correctly (to prevent undefined from appearing)
        if (this.registry.get('highScore') == undefined){
            this.highScore = 0;
            this.registry.set('highScore', this.highScore);
        }
        else{
            // the high score integer counter (the number will be whatever the player finished with in previous lvl, this high score carries over between levels
            this.highScore = this.registry.get('highScore');
        }

        // high score text being displayed on screen
        this.HighScoreText = this.add.text(10, 10, `High Score\n${this.highScore}`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff', 
            stroke: '#000000', strokeThickness: 6});

        // keep score text fixed on the screen (ignoring camera movement), this means as the player moves through the level, 
        //the high score text will stay on the top right corner or wherever it was initially placed
        this.HighScoreText.setScrollFactor(0);

    }


}

