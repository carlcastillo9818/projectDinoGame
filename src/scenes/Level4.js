import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
export class Level4 extends Scene {
    constructor() {
        super('Level4');
    }

    // KEEP WORKING ON THE CODE THAT WILL GO INTO CREATE METHOD. USE OTHER LEVELS AS REFERENCES.
    
    create() {
        // print test statement - delete later
        console.log('Level4.create');
        // create tilemap and add tileset imgs to it
        const map4 = this.make.tilemap({ key: 'map4' });


        // in JS, objects are more like dictionaries/hash maps. 
        // in python and c++ they'd be instances of classes but here that is not the case

        // array of objects (tilesets in this case) used in the level
        // args are the name of the tileset in Tiled and then the img name provided in the Boot.js file
        const tilesets = [
            { name: 'RedCarpetTileSet2', img: 'redCarpetFloor' },
            { name: 'grayCastleBackground', img: 'castleGrayWalls'},
            { name: 'KingThroneSeat', img:'kingThrone'},
            { name: 'HumanKingPainting', img: 'oldPainting' },
            { name: 'CastleWalls', img: 'castleBorderWalls'},
            { name: 'GlassWindowArt', img: 'glassWindows' },
            { name: 'PlatformBlock2tiny', img: 'platformtiny2' }

        ];
        // this.load.image('glassWindows', 'assets/backgrounds/Level4BGs/GlassWindowArt.png');

        // add each tileset image of the array to the tilemap (which makes up the entirety of the level)
        tilesets.forEach(tileset => {
            map4.addTilesetImage(tileset.name, tileset.img);
        }
        );

        // args for create layer will be the layers name in TILED app, 
        // the tileset var name, x position, y position
        const backgroundWallsLayer = map4.createLayer('castleBackGround', [map4.getTileset('grayCastleBackground')], 0, 0);
        const floorLayer = map4.createLayer('redFloor', [map4.getTileset('RedCarpetTileSet2')], 0, 0);
        const kingThroneLayer = map4.createLayer('kingThrone', [map4.getTileset('KingThroneSeat')], 0, 0);
        const paintingLayer = map4.createLayer('oldPainting', [map4.getTileset('HumanKingPainting')], 0, 0);
        const borderWallsLayer = map4.createLayer('castleWalls', [map4.getTileset('CastleWalls')], 0, 0);
        const borderCeilingLayer = map4.createLayer('castleCeiling', [map4.getTileset('CastleWalls')], 0, 0);
        const glassWindowsLayer = map4.createLayer('glassWindow', [map4.getTileset('GlassWindowArt')], 0, 0);
        const platformsLayer = map4.createLayer('platforms', [map4.getTileset('PlatformBlock2tiny')],0,0);

        // enable collision for these specific layers (so the player isnt going through everything like a ghost)
        floorLayer.setCollisionByProperty({ collides: true });
        borderWallsLayer.setCollisionByProperty({ collides: true});
        borderCeilingLayer.setCollisionByProperty({ collides: true });
        platformsLayer.setCollisionByProperty({ collides: true });

        // // load in all animations for all characters here (its important to place  these line before all the characters are created and loaded in)
        createAnimations(this.anims);

        // object layers below will be initialized differently from the tile layers above.
        // these layers contain objects which can be moved around in a different way compared to the tile layer objects which are fixed to certain positions in Tiled
        const castleChairsLayer = map4.getObjectLayer('castleChairs').objects;

        // for each chair object, set origin position 
        castleChairsLayer.forEach(obj => {
            let chair;
            

            if (obj.properties[0].value === 'leftChair') {
                chair = this.add.sprite(obj.x, obj.y, 'castleChairs', 1);
            }
            else if (obj.properties[0].value === 'rightChair') {
                chair = this.add.sprite(obj.x, obj.y, 'castleChairs', 0);
            }

            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            chair.setOrigin(0.5);

            // dont have to place the chair in a physics group (unlike other objects that may need to have physics to interact with the player)
        });


        const castleTableLayer = map4.getObjectLayer('castleTables').objects;

        // for each chair object, set origin position 
        castleTableLayer.forEach(obj => {
            let table;


            if (obj.properties[0].value === 'shortTable') {
                table = this.add.sprite(obj.x, obj.y, 'castleShortTable');
            }
            else if (obj.properties[0].value === 'longTable') {
                table = this.add.sprite(obj.x, obj.y, 'castleLongTable');
            }

            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            table.setOrigin(0.5);

            // dont have to place the table in a physics group (unless you want the player to be able to stand on the table instead of havinig it be a background object)
        });


        // this object layer handles all the SKELETON KING BOSS sprites
        const skeletonBossLayer = map4.getObjectLayer('skeletonKing').objects;

        // for each enemy in the array, spawn them in using the coordinates of each spawn point marker in the Tiled app
        // , then set properties such as collision, scale, and animation play.
        //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        // tyrano robot npc loop code
        skeletonBossLayer.forEach(enemyObj => {
            // no need for a physics GROUP because the skeleton king is only one enemy, this is different from the robo enemies that were encountered and initialized as groups
            const enemy = this.physics.add.sprite(enemyObj.x, enemyObj.y, 'skeletonKingIdle');
            enemy.setCollideWorldBounds(true);
            enemy.setScale(0.9, 0.9);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(50, 50);

            // the spritename for the object in Tiled
            enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            enemy.tiledID = enemyObj.id;

            // make the boss able to collide with the platforms and the red floor in the castle level
            this.physics.add.collider(enemy, floorLayer);
            this.physics.add.collider(enemy, platformsLayer);

            enemy.body.allowGravity = false;
            enemy.play('KingIdleState', true);
        });


        this.isTransformed = this.registry.get('isTransformed'); // check if the player dino is already transformed from the previous level

        //the creation of a Physics Sprite and the creation of some animations that it can use.
        /* The sprite was created via the Physics Game Object Factory (this.physics.add) 
        which means it has a Dynamic Physics body by default. */
        // 130 (x pos) puts you at beginning of level
        // 4847 or 4100 (x pos) puts you at end of level
        // 2000 (x pos) right before the first set of spikes
        // when creating a sprite that will be used in create() and other methods then use 'this' to attach it to scene instance
        this.playerDino = this.physics.add.sprite(130, 100, 'dinoWalk');

        /* The sprite is then set to collide with the world bounds. The bounds, by default, are on the outside of the game dimensions.
        As we set the game to be 1000 x 600 then the player won't be able to run outside of this area. 
        It will stop the player from being able to run off the edges of the screen or jump through the top.*/
        this.playerDino.setCollideWorldBounds(true);

        this.playerDino.body.moves = true; // Ensure player movement is enabled when level starts or when level restarts

        //Set World Bounds: Define the boundaries of the game world (using the tilemap's width and height).
        this.physics.world.setBounds(0, 0, map4.widthInPixels, map4.heightInPixels);

        //set the bounds of the main camera to the size of the tilemap's  width and height.
        this.cameras.main.setBounds(0, 0, map4.widthInPixels, map4.heightInPixels);

        // make camera follow player
        this.cameras.main.startFollow(this.playerDino);

        console.log(`The height of the player (internal height) ${this.playerDino.displayHeight}`);
        console.log(`The width of the player  (internal width) ${this.playerDino.displayWidth}`);
        console.log(`The x position of the player is ${this.playerDino.x}`);

        // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
        this.playerDino.setSize(28, 50); // original was 263,420 (width and height)


        //setScale - Sets the scale of this Game Object (Vertical and horizontal) 
        // -- this is like changing the actual sprite size!
        //this.playerDino.setScale(0.5, 0.5);

        // add collision between the player and the specific layers that were defined above
        const layersCollidingToPlayer = [floorLayer,borderWallsLayer, borderCeilingLayer, platformsLayer];

        layersCollidingToPlayer.forEach(currentLayer => {
            this.physics.add.collider(this.playerDino, currentLayer);
        });
        /**
         * This populates the cursors object with four properties: up, down, left, right, 
         * that are all instances of Key objects. Then all we need to do is poll these in 
         * our update loop.
         */
        this.cursors = this.input.keyboard.createCursorKeys();
        // check for custom keyboard keys (that arent arrow or shift or space by using the code below)

        // for starting conversation with any NPCs
        this.keyT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.T);

        // for the fireball projectile
        this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);

        // for fireball projectile too (flag var)
        this.fireBallIsFiring = false;

        //Detect spacebar press and release. Handle events with two custom methods.
        this.input.keyboard.on('keydown-SPACE', this.handleSpaceDown, this);
        this.input.keyboard.on('keyup-SPACE', this.handleSpaceUp, this);

        // essential flag vars that handle different conditions relating to jumping, transformation of the player dino,  key input duration, text dialogue
        this.spaceDownTime = 0; // To track spacebar press duration 
        this.isJumping = false; // To check if the player is currently jumping
        this.maxJumpDuration = 500; // Maximum jump duration in milliseconds
        this.isTransformed = false; // check if the player dino has grown into its blue form (transformed form)
        this.invincibleDinoState = false; // becomes true (active) when player dino gets hit by an enemy while the player dino is in their blue form,
        // it will allow for the player to be invincible against any sort of damage from enemies (for a limited amount of time then resets to false). 

        // game project title being displayed on screen (TEMPLATE CODE, DELETE LATER)
        this.add.text(0, 580, 'project dino work in progress made by Cranatis', {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        });


        // the high score integer counter (starts at zero then goes up when player collects foods)
        this.HighScore = 0;

        // high score text being displayed on screen
        this.HighScoreText = this.add.text(10, 10, `High Score \n ${this.HighScore}`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });

        // keep score text fixed on the screen (ignoring camera movement), this means as the player moves through the level, 
        //the high score text will stay on the top right corner or wherever it was initially placed
        this.HighScoreText.setScrollFactor(0);

        // flag var that activates when the player and george washington engage in a dialogue but if not talking then it will be set to inactive.
        this.activeConversation = false;

        // flag var that activates when player has hit the first special block containing food powerup var 
        this.firstBlockHit = false;
        // flag var that activates when player has hit the second special block in the level
        this.secondBlockHit = false;

        // flag var that activates when the player reaches end portal (is in the vicinity of the portal)
        this.playerReachedPortal = false;
    }

    // these two custom functions handle the player jump event
    // when the player presses down on the spacebar, records the start time and sets the jump state to be active
    handleSpaceDown() {
        if (this.playerDino.body.onFloor()) {
            this.spaceDownTime = this.time.now; // Record the time the spacebar is pressed 
            this.isJumping = true; // Player has started jumping
            this.playerDino.setVelocityY(-130); // Initial jump force 
            if (this.isTransformed) {
                // play jump animation for blue dino form
                this.playerDino.play('blueJump', true);
            }
            else {
                this.playerDino.play('jump', true); // play jump animation for green dino form
            }
        }
    }

    // when the player is done jumping and lets go of the spacebar bring them back down
    handleSpaceUp() {
        this.isJumping = false; // Reset the jumping state 
    }


    update() {
        //console.log(`The x position of the player is ${this.playerDino.x}`);
        //console.log(`The x position of the time portal is ${this.timePortals.getChildren().at(0).x}`);



        // Ensure the player will stop moving when necessary, such as during collision with enemies 
        if (!this.playerDino.body.moves) {
            this.playerDino.setVelocity(0); // Bring velocity to 0, ensuring no more movement 
            return; // Exit early
        }

        // make sure player is transformed before checking their ability to use the fireball
        if (this.isTransformed) {
            // when player presses down on a specific key, activate fireballs (only works when they are in their blue form)
            if (this.keyE.isDown && !this.fireBallIsFiring) {
                console.log("pressing E key on the keyboard");
                this.shootFireBalls();
                this.fireBallIsFiring = true;
            }

            // when the player lets go of the key above, then reset the flag that allows it to fire fireballs
            if (this.keyE.isUp) {
                this.fireBallIsFiring = false;
            }
        }

        // when the player is jumping, apply the correct jump physics
        if (this.isJumping) {
            const holdDuration = this.time.now - this.spaceDownTime;
            /**
             * Continuously calculates the holdDuration while the spacebar is held down and 
             * adjusts additionalForce accordingly. 
             * The Phaser.Math.Clamp function ensures the force doesn't exceed a certain maximum.
             * 
             */
            const additionalForce = Phaser.Math.Clamp(holdDuration * 2, 0, 134); // Adjust multiplier and max force as needed 

            // make sure the jump force doesnt keep increasing forever
            if (holdDuration < this.maxJumpDuration) {
                this.playerDino.setVelocityY(-130 - additionalForce); // Apply additional force 
            } else {
                this.isJumping = false; // stop applying extra jump force after reaching the max duration, 
                //the character wont jump anymore
            }

        }

        // player pressing left ARROW key
        if (this.cursors.left.isDown) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'left';
            // dino moving to the left (blue form)
            if (this.isTransformed) {
                // dino is running left
                if (this.cursors.shift.isDown) {
                    console.log("running left in blue form....shift and left arrow key is being pressed");

                    this.playerDino.setVelocityX(-300).setFlipX(true);
                    // the code line below allows for proper animations to play when dino is moving to the left AND touching a floor
                    this.playerDino.body.onFloor() && this.playerDino.play('blueLeft', true);
                }
                else {
                    // dino is walking left
                    console.log("walking left in blue form....left arrow key is being pressed");
                    this.playerDino.setVelocityX(-200).setFlipX(true);
                    this.playerDino.body.onFloor() && this.playerDino.play('blueLeft', true);
                }
            }
            else {
                // dino moving to the left (green form)
                // dino is running left
                if (this.cursors.shift.isDown) {
                    console.log("running left in green form....shift and left arrow key is being pressed");
                    this.playerDino.setVelocityX(-300).setFlipX(true);
                    // the code line below allows for proper animations to play when dino is moving to the left AND touching a floor
                    this.playerDino.body.onFloor() && this.playerDino.play('runLeftGreen', true);
                }
                else {
                    // dino is walking left
                    console.log("walking left in green form....left arrow key is being pressed");
                    this.playerDino.setVelocityX(-200).setFlipX(true);
                    this.playerDino.body.onFloor() && this.playerDino.play('walkLeftGreen', true);
                }
            }
            // player pressing right ARROW key
        } else if (this.cursors.right.isDown) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'right';
            // dino moving to the right (blue form)
            if (this.isTransformed) {
                // dino is running right
                if (this.cursors.shift.isDown) {
                    console.log("running right in blue form....shift and right arrow key is being pressed");
                    this.playerDino.setVelocityX(300).setFlipX(false);
                    // the code line below allows for proper animations to play when dino is moving to the right AND touching a floor
                    this.playerDino.body.onFloor() && this.playerDino.play('blueRight', true);
                }
                else {
                    // check if blue dino's invincible dino state is active, if so then during this temporary phase,
                    // play the revert animation while the dino is moving
                    if (this.invincibleDinoState) {
                        console.log("walking right and hit by enemy...reverting to green form..")
                        // dino is walking right (but play the revert animation as they move)           
                        this.playerDino.setVelocityX(200).setFlipX(false);
                        this.playerDino.body.onFloor() && this.playerDino.play('dinoRevertAnim', true);
                    }
                    else {
                        console.log("walking right in blue form....right arrow key is being pressed");
                        // dino is walking right            
                        this.playerDino.setVelocityX(200).setFlipX(false);
                        this.playerDino.body.onFloor() && this.playerDino.play('blueRight', true);
                    }

                }
            }
            else {
                // dino moving to the right (green form)
                // dino is running right
                if (this.cursors.shift.isDown) {
                    console.log("running right in green form....right arrow key is being pressed");
                    this.playerDino.setVelocityX(300).setFlipX(false);
                    // the code line below allows for proper animations to play when dino is moving to the right AND touching a floor
                    this.playerDino.body.onFloor() && this.playerDino.play('runRightGreen', true);
                }
                else {
                    console.log("walking right in green form....right arrow key is being pressed");
                    // dino is walking right            
                    this.playerDino.setVelocityX(200).setFlipX(false);
                    this.playerDino.body.onFloor() && this.playerDino.play('walkRightGreen', true);
                }
            }

        }
        else {
            // dino standing still
            this.playerDino.setVelocityX(0);

            //console.log("\n\n\nHEY THE DINOSAUR IS STANDING IDLE, SO IM GONNA TRY TO PLAY THE IDLE ANIMATION (WHETHER ITS TRANSFORMED OR NOT)");

            // when player dino is idle, if they are already at the end near the time portal then make sure their idle animation is the teleportation spritesheet anim
            if (this.playerReachedPortal) {
                this.playerDino.body.moves = false;// disable player movement temporarily
                this.playerDino.anims.stop();
                if (this.isTransformed) {
                    // play the teleport animation for the BLUE DINO to warp to the next level
                    this.playerDino.play('teleportDino2', true);

                } else {
                    // play the teleport animation for the GREEN DINO to warp to the next level
                    this.playerDino.play('teleportDino1', true);
                }
            }
            else {
                // player hasnt reached end portal yet so play their normal idle anims

                /* When the player dino is in their blue transformed form then change idle animation to blue idle animation*/
                if (this.isTransformed) {
                    //console.log("standing idle in blue form.");
                    // players animations will now be based on the blue dinosaur spritesheet
                    // start with idle animation here
                    this.playerDino.body.onFloor() && this.playerDino.play('blueIdle', true);
                }
                else {
                    //console.log("standing idle in green form.");
                    // else it hasnt transformed yet so keep playing the green dino idle animation instead
                    this.playerDino.body.onFloor() && this.playerDino.play('idle', true);
                }
            }


        }

    }
}
