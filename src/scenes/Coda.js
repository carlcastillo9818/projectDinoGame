import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';

export class Coda extends Scene {
    constructor() {
        super('Coda');
    }

    create() {
        this.cameras.main.setBackgroundColor('#000000'); // set default background color to black for the epilogue scene

        // print test statement - delete later
        console.log('Level10 coda.create');
        // create tilemap and add tileset imgs to it
        this.map10 = this.make.tilemap({ key: 'map10' });

        // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);
        
        // the animated final scene is an object layer in Tiled 
        // the object layer names from tiled must be included as the first arg before .objects 
        const codaMovieObjLayer = this.map10.getObjectLayer('postCreditsMovie').objects.at(0); // get the first object in the object layer (there is only one object in this layer which is the animated background for the final epilogue scene)
        // for the single object, assign their sprite texture, set origin position, and play animation if it has one 
        if (codaMovieObjLayer) {
            const movieBG = this.add.sprite(codaMovieObjLayer.x, codaMovieObjLayer.y, 'codaPlayMovie');

                        
            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner.
            // using 0.5 will set the sprites position to its center.
            // Set origin to (0, 1) to match Tiled's coordinate system for objects.
            // This anchors the sprite at its bottom-left corner, ensuring it sits 
            // flush with the bottom of the screen (Y=640) and extends upward.
            movieBG.setOrigin(0, 1);
            movieBG.play('codaPlayMovie');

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

        // keeps the text UI fixed on the screen (object wont scroll with the camera)
        // this.gameSampleText.setScrollFactor(0);

        this.currentWorldCountText = this.add.text(this.cameras.main.centerX, this.cameras.main.centerY - 160, `THE END`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 80, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        }).setOrigin(0.5);

        this.listingCreditsText = this.add.text(this.cameras.main.centerX, this.cameras.main.centerY + 28, `CREDITS\nCarlos C. - Developer\nRania N. - Designer\nBenjamin B. - Game Tester\nNicole L. - Game Tester\nEmily T. - Game Tester\nCodeMan38 - Press Start2P Font Creator\nDeep Dive Game Studio - Animal Sprites Asset Pack\n\nRestart the game by refreshing the webpage!`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 20, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6, align: 'center', // <-- This centers the lines relative to each other
        }).setOrigin(0.5);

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

