import { Scene } from 'phaser';

export class Epilogue extends Scene {
    constructor() {
        super('Epilogue');
    }

    create() {
        // print test statement - delete later
        console.log('Level9 epilogue.create');
        // create tilemap and add tileset imgs to it
        this.map9 = this.make.tilemap({ key: 'map9' });

        // Add the image layer from Tiled to the scene 
        let epilogueBG = this.add.image(0, 0, 'lvl9bg');
        
        // Change origin of the backgorund image to top-left so (0,0) aligns perfectly
        epilogueBG.setOrigin(0, 0);

        //the creation of a Physics Sprite and the creation of some animations that it can use.
        /* The sprite was created via the Physics Game Object Factory (this.physics.add) 
        which means it has a Dynamic Physics body by default. */
        // when creating a sprite that will be used in create() and other methods then use 'this' to attach it to scene instance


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

        // keep gamesample text and world count text scrolling as the player moves through the level (so it appears they follow the player)
        this.currentWorldCountText = this.add.text(760, 10, `EPILOGUE SCENE`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });

        // keeps the text UI fixed on the screen (object wont scroll with the camera)
        this.currentWorldCountText.setScrollFactor(0);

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


    update() {
    }
}

