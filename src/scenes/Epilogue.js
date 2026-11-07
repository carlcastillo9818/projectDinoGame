import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

export class Epilogue extends Scene {
    constructor() {
        super('Epilogue');
    }

    create() {
        this.cameras.main.setBackgroundColor('#000000'); // set default background color to black for the epilogue scene

        // launch the background music specifically made for this level and the next level (two final scenes)
        if (!this.scene.isActive('EndingAudioScene')) {
            // launch will keep the audio scene playing in the 'background' instead of overriding and hiding the level 9 (epilogue) or level 10 (coda) scenes
            this.scene.launch('EndingAudioScene');
        }

        // print test statement - delete later
        console.log('Level9 epilogue.create');

        // create tilemap and add tileset imgs to it
        this.map9 = this.make.tilemap({ key: 'map9' });

        // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);
        

        // Create standard, smooth animation (no complex per-frame duration math needed)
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
                    console.log(`Pausing on text frame ${frameNumber} for ${holdTime}ms`);

                    // Wait for the exact millisecond duration, then resume playback
                    this.time.delayedCall(holdTime, () => {
                        movieBG.anims.resume();
                    });
                }
            });

            // Play the animation spritesheet (epilogue movie)
            movieBG.play('epiloguePlayMovie');

            // Transition to the coda scene when finished
            movieBG.once('animationcomplete-epiloguePlayMovie', () => {
                this.scene.start('Coda');
            });
        }



        // Lock the camera bounds directly to your game screen size (using the map width pixels for perfect size fit, height remains at a fixed value but will be changed later in update method)
        // this.cameras.main.setBounds(0, 0, this.epilogueBG.widthInPixels, 640);

    
        // left and right LETTER keys (A and D)
        this.wasd = this.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        /**
         * This populates the cursors object with four properties: up, down, left, right, 
         * that are all instances of Key objects. Then all we need to do is poll these in 
         * our update loop.
         */
        this.cursors = this.input.keyboard.createCursorKeys();
        // check for custom keyboard keys (that arent arrow or shift or space by using the code below)

        // game project title being displayed on screen (TEMPLATE CODE, DELETE LATER)
        // this.gameSampleText = this.add.text(0, 580, 'project dino work in progress made by Cranatis', {
        //     fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
        //     stroke: '#000000', strokeThickness: 8,
        //     align: 'center'
        // });

        // this.gameSampleText.setScrollFactor(0);

        // // keep gamesample text and world count text scrolling as the player moves through the level (so it appears they follow the player)
        // this.currentWorldCountText = this.add.text(760, 10, `EPILOGUE SCENE`, {
        //     fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
        //     stroke: '#000000', strokeThickness: 6
        // });

        // keeps the text UI fixed on the screen (object wont scroll with the camera)
        // this.currentWorldCountText.setScrollFactor(0);

        // initialize the high score correctly (to prevent undefined from appearing)
        if (this.registry.get('highScore') == undefined){
            this.highScore = 0;
            this.registry.set('highScore', this.highScore);
        }
        else{
            // the high score integer counter (the number will be whatever the player finished with in level 2, this high score carries over between levels)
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

