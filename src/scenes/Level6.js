import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import { touchPowerup, handleSpaceDown, handleSpaceUp, hitBlock, touchSpikes, hitEnemy, shootFireBalls, fireHitsEnemy, isLeftPressed, isRightPressed, touchMovingPlatformsHorizontal } from './utilFunctions.js';
import { playLoopingMusic } from './utilFunctions.js';

export class Level6 extends Scene {
    constructor() {
        super('Level6');
    }

    create() {
        // console.log('Level6.create');

        // Play background music for this current scene 
        this.bgMusic = playLoopingMusic(this, 'level6_music', 0.6);
    
        // create tilemap and add tileset imgs to it
        const map6 = this.make.tilemap({ key: 'map6' });

        const tilesets = [
            { name: 'UFOFloor2', img: 'UfoFloorTiles' },
            { name: 'PlatformBlock2tiny', img: 'platformtiny2' }
        ];

        // add each tileset image of the array to the tilemap (which makes up the entirety of the level)
        tilesets.forEach(tileset => {
            map6.addTilesetImage(tileset.name, tileset.img);
        }
        );
        
        // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        // the animated sky and the animated UFO background layers are object layers in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const skyAnimatedObjLayer = map6.getObjectLayer('animatedBlueSky').objects.at(0); // get the first object in the sky object layer (there is only one object in this layer which is the animated sky background for the boss fight)
        // for the single object, assign their sprite texture, set origin position, and play animation if it has one 
        if (skyAnimatedObjLayer){
            const skyBG = this.add.sprite(skyAnimatedObjLayer.x, skyAnimatedObjLayer.y, 'bossFightSkyBG');
            
            skyBG.play('UfoSkyloop', true);
            
            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner.
            // using 0.5 will set the sprites position to its center.
            // Set origin to (0, 1) to match Tiled's coordinate system for objects.
            // This anchors the sprite at its bottom-left corner, ensuring it sits 
            // flush with the bottom of the screen (Y=640) and extends upward.
            skyBG.setOrigin(0,1);
            
        }

        const ufoBGObjLayer = map6.getObjectLayer('animatedUFOBg').objects.at(0); // get the first object in the UFO background object layer (there is only one object in this layer which is the animated UFO background for the boss fight)
        // for the single object, assign their sprite texture, set origin position, and play animation if it has one 
        if (ufoBGObjLayer){
            const ufoBG = this.add.sprite(ufoBGObjLayer.x, ufoBGObjLayer.y, 'UfoExteriorBG');
            
            ufoBG.play('UfoExteriorBGloop', true);
            
            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            ufoBG.setOrigin(0,1);
        }


        // args for creating tile layer will be the layers name in TILED app followed by the tileset file name, x position, y position
        this.floorLayer = map6.createLayer('floor', 'UFOFloor2', 0, 0);
        this.floorLayer.setCollisionByProperty({ collides: true });

        // args for create layer will be the layers name in TILED app followed by the tileset file name, x position, y position
        this.platformsLayer = map6.createLayer('platforms-layer', 'PlatformBlock2tiny', 0, 0);
        this.platformsLayer.setCollisionByProperty({ collides: true });

        const doorObjLayer = map6.getObjectLayer('secretDoor').objects.at(0); // get the first object in the UFO secret door chute object layer (there is only one object in this layer)
        // for the single object, assign their sprite texture, set origin position, and play animation if it has one 
        if (doorObjLayer){
            this.secretDoor = this.physics.add.sprite(doorObjLayer.x, doorObjLayer.y, 'UfoDoor',0);

            // scale of the sprite object itself (size of the sprite image)
            this.secretDoor.setScale(1.2, 1.2);

            // set the custom physics size
            this.secretDoor.setSize(96,96); 

            // adjust the physics offset
            this.secretDoor.setOffset(0,0);
            
            this.secretDoor.setImmovable(true);
            

            // keep the door from falling down by disabling gravity
            this.secretDoor.body.allowGravity = false;

            this.secretDoor.visible = false; // hide the door until the boss is defeated and the door opens up


        }

        const roboBossObjLayer = map6.getObjectLayer('bigRoboBoss').objects.at(0); // get the first object in the Robo Boss object layer (there is only one object in this layer which is the animated Robo Boss for the boss fight)
        // for the single object, assign their sprite texture, set origin position, and play animation if it has one 
        if (roboBossObjLayer) {
            /*
             this is a string var that will keep track of the current state of the boss (for example, 
             whether the boss is in its intro sequence or if the boss is in its active attack phase where it can move around and do attacks)
            */
            this.currentBossState = "INTRO";

            // no need for a physics GROUP because the boss is only one enemy, this is different from the robo dino enemies that were encountered and initialized as groups
            this.roboBoss = this.physics.add.sprite(roboBossObjLayer.x, roboBossObjLayer.y, 'roboBossIdle');


            // scale of the sprite object itself (size of the sprite image)
            this.roboBoss.setScale(2,2);

            // set the custom physics size
            this.roboBoss.setSize(130, 200);

            // adjust the physics offset
            this.roboBoss.setOffset(70, 40);


            // turn this off if you want the boss to actually move when hit by a blue fireball from the player 
            this.roboBoss.setImmovable(true);

            // make the boss able to collide with the platform in the level. 
            // this.physics.add.collider(this.roboBoss, this.floorLayer);

            // keep the boss from falling down by disabling gravity
            this.roboBoss.body.allowGravity = false;

            // play the idle animation for the boss when the level starts
            this.roboBoss.play('roboBossIdle', true);


            // play the sound effect for when the boss takes damage, adjust volume if necessary
            this.sound.play('boss2IntroSound', {volume: 0.8});

            // this is the y position that the boss will always rise to after its finished stomping on the ground.
            this.bossFlyingY = roboBossObjLayer.y - 520;

            // after a delay of a few seconds, the boss will switch from idle to the JUMP anim while also applying a vertical velocity change.  
            // after an additional second, stop the boss position at the top of the screen and switch back to the boss' idle anim.
            this.time.delayedCall(650, () => {
                this.roboBoss.play('roboBossJump', true);
                // to ensure the robo boss will rise back to the same height after every stomp, I'm using a tween.  A tween allows for a smooth transition to the desired y position (in this case its bossFlyingY).
                this.tweens.add({
                    targets: this.roboBoss,
                    y: this.bossFlyingY,
                    duration: 1000,
                    ease: 'Power1',
                    onComplete: () => {
                        this.roboBoss.play('roboBossIdle', true);
                        this.currentBossState = "HUNT"; // Switch to hunting state after intro sequence is complete
                        // start the random shuffle-and-stomp behavior
                        this.chooseShuffleTarget();
                        this.scheduleRandomStomp();
                    }
                });

            }, [], this);
        }

        // food powerup object layer from tiled
        const foodsLayer = map6.getObjectLayer('foodItem');
        this.foodsGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // container that has all the objects from the object layer foodItem in the Tiled app
        foodsLayer.objects.forEach((obj) => {
            const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
            if (obj.properties) {
                obj.properties.forEach(prop => {
                    customProperties[prop.name] = prop.value;
                    // console.log(`${prop.name} --- ${prop.value}`);
                })
            }

            let foodObj; // represents the obj (A food pickup) from the Tiled app which will become a physics sprite

            // use the dictionary above to check if the keys in the key-val pairs match with the literal food names below
            switch (customProperties.spritename) {
                case 'pizza':
                    // console.log("sprite picked was the pizza food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup');

                    // assign the two custom properties for the game object in phaser3
                    foodObj.isFirstPizza = customProperties.firstPizza;
                    foodObj.isSecondPizza = customProperties.secondPizza;

                    break;
                default:
                    // console.log(`UNKNOWN SPRITE NAME: ${customProperties.spriteName}`)
                    return;
            }

            // Adjust the sprite's origin to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            foodObj.setOrigin(0.5);

            // more custom properties for the game objects in phaser3
            // useful for identifying id number
            foodObj.tiledID = obj.id;
            // identifying which specific food that the current object is acting as
            foodObj.spriteName = customProperties.spritename;

            // enable physics for each food item
            this.physics.add.existing(foodObj);

            // add each new food obj to the physics group for collision purposes later!
            this.foodsGroup.add(foodObj);
        });

        this.foodsGroup.getChildren().forEach((currFood) => {
            // by enabling physics body for the foods, they can be affected by collisions
            currFood.body.enable = true;
            currFood.body.setSize(100, 100); // adjust collision area of each food
            currFood.setScale(0.18, 0.18);


        });

        // this object layer handles all the blocks that hide food inside them (the food is in a separate layer though)
        const foodBlocksLayer = map6.getObjectLayer('powerupBlock').objects;
        this.blocksFoodGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // for each food block, enable physics for them, set origin position and add them into the physics group
        foodBlocksLayer.forEach(blockObj => {
            let block = this.physics.add.sprite(blockObj.x, blockObj.y, 'FoodBlockActive');
            // by enabling physics body for the block, they can be affected by collisions

            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            block.setOrigin(0.5);

            // created custom properties for the game object
            // first custom property to the sprite object (useful for identifying id number when there are many identical blocks)
            block.tiledID = blockObj.id;

            // original y -val position is useful for later when the food block needs to get reset to its original position
            block.initialYPos = block.y;

            // add each new food BLOCK obj to the physics group for collision purposes later!
            this.blocksFoodGroup.add(block);
        });

        // player dino fire breath (obj group) makes up each fire breath that emerges from the blue dino
        this.fireBreathGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });
        

        // spike object layer from tiled
        // import the three different type of spike platforms as objects in phaser3
        const spikesLayer = map6.getObjectLayer('spikeObstacles');
        // the physics group that all spikes will be added into
        this.spikesGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC spike objects in this group
            immovable: true
        });

        // define each spike object with different spike png sprite images
        spikesLayer.objects.forEach((obj) => {
            let spikeObj;
            if (obj.properties[0].value === 'spikeBlock') {
                //console.log("sprite picked was the spike block!");
                spikeObj = this.add.sprite(obj.x, obj.y, 'spikes1');
            }

            // Adjust the sprite's origin to match the object's position 
            spikeObj.setOrigin(0.5); // set the origin to the center of the spike object (0.5, 0.5) so that the spike's position is centered on its x and y coordinates

            // enable physics for each spike obj
            this.physics.add.existing(spikeObj);

            // add each new spike obj to the physics group for collision purposes later!
            this.spikesGroup.add(spikeObj);

        });

        this.spikesGroup.getChildren().forEach((currSpike) => {
            // by enabling physics body for the spikes, they can be affected by collisions
            currSpike.body.enable = true;
            // check that the spikes on the ceiling have their collision boxes adjusted to a custom size
            if (currSpike.name === 'ceilingSpikes') {
                currSpike.body.setSize(432, 93);

            }
        });


        const bossRoboIcons = map6.getObjectLayer('roboHeadIcon').objects;
        bossRoboIcons.forEach(obj => {
            let icon;
            // setting the scroll factor so that the sprite ignores camera movement (useful for UI icons or health bars)
            icon = this.add.sprite(obj.x, obj.y, 'bossIcon2').setScrollFactor(0);
        });

        // group game object is different from a physics group object(physics would allow collision interaction, overlap checks, and other physics behaviors)
        this.hearts = this.add.group();
        const heartIcons = map6.getObjectLayer('heartIcons').objects;
        heartIcons.forEach(obj => {
            const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
            if (obj.properties) {
                obj.properties.forEach(prop => {
                    customProperties[prop.name] = prop.value;
                    // console.log(`${prop.name} --- ${prop.value}`);
                })
            }

            let heart;
            heart = this.add.sprite(obj.x, obj.y, 'heartIcon').setScrollFactor(0);
            // assign the heart number property as the current unique num for the sprite obj 
            // this will allow each heart to have their own number which can be used to quickly remove them in order later
            heart.currentNum = customProperties.heartNum;

            // console.log(`hearts current num is ${heart.currentNum}`);

            this.hearts.add(heart);
        });


        this.isTransformed = this.registry.get('isTransformed'); // check if the player dino is already transformed from the previous level

        let playerStartXPos = 150;
        let playerStartYPos = 550;

        // keep the blue form for the player dino from the end of the previous level (and keep its physics size intact)
        if (this.isTransformed) {
            this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoBlueWalk');
            this.playerDino.setSize(50, 70); // original was 263,420 (width and height), I adjusted the physics size to account for the bigger dino size
        }
        else {
            // initialize player dino in the current level as its green form
            this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoWalk');
            // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
            this.playerDino.setSize(28, 50); // original was 263,420 (width and height)
        }

        // The display order position of the player sprite (Usually default 0, but let's be safe)
        this.playerDino.setDepth(10);

        /* The sprite is then set to collide with the world bounds. The bounds, by default, are on the outside of the game dimensions.
        As we set the game to be 1000 x 600 then the player won't be able to run outside of this area. 
        It will stop the player from being able to run off the edges of the screen or jump through the top.*/
        this.playerDino.setCollideWorldBounds(true);

        // Set world gravity to 1000 (earth default) for the current level
        this.physics.world.gravity.y = 1000;

        this.playerDino.body.setGravity(0, 0);

        this.playerDino.body.moves = true; // Ensure player movement is enabled when level starts or when level restarts

        this.playerDino.isDead = false; // flag set to false initially, this will become true when the player is hit by enemy or projectiles

        this.isReverting = false; // flag set to false, this will become true  when the player is going from blue form to green form after colliding with enemy projectile

        //Set World Bounds: Define the boundaries of the game world (using the tilemap's width and height).
        this.physics.world.setBounds(0, 0, map6.widthInPixels, map6.heightInPixels);

        //set the bounds of the main camera to the size of the tilemap's  width and height.
        this.cameras.main.setBounds(0, 0, map6.widthInPixels, map6.heightInPixels);

        // make camera follow player
        this.cameras.main.startFollow(this.playerDino);

        // console.log(`The height of the player (internal height) ${this.playerDino.displayHeight}`);
        // console.log(`The width of the player  (internal width) ${this.playerDino.displayWidth}`);
        // console.log(`The x position of the player is ${this.playerDino.x}`);

        // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
        this.playerDino.setSize(28, 50); // original was 263,420 (width and height)

        // add collision between the player and the specific layers that were defined above
        const layersCollidingToPlayer = [this.floorLayer, this.platformsLayer];

        layersCollidingToPlayer.forEach(currentLayer => {
            this.physics.add.collider(this.playerDino, currentLayer);
        });


        // ALL colliders go here (for example, colliders that involve the boss and the player or the boss and the floor)
        this.physics.add.overlap(this.playerDino, this.secretDoor, (player,door) => {
            this.hiddenDoorWarp(this, player, door);
        }, null, this);

        /*
        this specific collider will allow the robot boss to rise back after its finished its current stomp, the boss rises to the sky again then it will switch to its hunt state so it can start following the 
        player again. this will repeat until the boss has been defeated.
        */
        this.physics.add.collider(this.roboBoss, this.floorLayer, () => {
            if (this.currentBossState === "DEAD") {
                if (this.bossDeathAnimationStarted) return;

                this.bossDeathAnimationStarted = true;
                this.roboBoss.setVelocity(0);
                this.roboBoss.body.allowGravity = false;
                this.roboBoss.play('roboBossDeath', true);
                this.roboBoss.once('animationcomplete-roboBossDeath', () => {
                    this.roboBoss.destroy();
                    this.secretDoor.visible = true;
                    this.secretDoor.play('openDoor', true);
                    this.deadBoss = true;
                });
                return;
            }

            // Only trigger this if boss is currently in the STOMPING state
            if (this.currentBossState === "STOMPING") {
                this.sound.play('boss2StompSound', { volume: 1 }); // play the stomp sound effect when the boss stomps down
                this.currentBossState = "RECOVERING"; // Temporary state so the boss doesn't 're-stomp'
                // console.log("robo boss hit the ground with a stomp so now its switching to its recovery state");

                // player will shake if they're touching the ground floor layer when the boss stomps the ground.
                if (this.playerDino.body.blocked.down || this.playerDino.body.touching.down) {
                    this.tweens.add({
                        targets: this.playerDino,
                        x: { from: this.playerDino.x - 6, to: this.playerDino.x + 6 },
                        y: { from: this.playerDino.y - 4, to: this.playerDino.y + 4 },
                        duration: 30, 
                        repeat: 5,    
                        yoyo: true
                    });
                }
                // reset boss vertical velocity
                this.roboBoss.setVelocityY(0);
                this.roboBoss.body.allowGravity = false; // Defy gravity to rise again
                
                // Wait on the ground for 1 second (Recovery state still active)
                this.recoveryTimer = this.time.delayedCall(600, () => {
                    this.recoveryTimer = null;
                    if (this.currentBossState === "DEAD") return;

                    this.roboBoss.play('roboBossJump', true);
                    // to ensure the robo boss will rise back to the same height after every stomp, I'm using a tween.  A tween allows for a smooth transition to the desired y position (in this case its bossFlyingY).
                    this.recoveryTween = this.tweens.add({
                        targets: this.roboBoss,
                        y : this.bossFlyingY,
                        duration: 800,
                        ease: 'Power1',
                        onComplete: () => {
                            this.recoveryTween = null;
                            // CRITICAL CHECK: If the boss died during the flight up, stop here!
                            if (this.currentBossState === "DEAD") return;
                            this.roboBoss.play('roboBossIdle', true);
                            this.currentBossState = "HUNT"; // Switch back to hunting after recovery
                            // Restart the random shuffle-and-stomp cycle after recovery.
                            this.chooseShuffleTarget();
                            this.scheduleRandomStomp();
                        }
                    });
                }, [], this);
            }
        }, null, this);


        // collider between player and the spike objects group
        this.physics.add.overlap(this.playerDino, this.spikesGroup, (player, spikes) => {
            touchSpikes(this, player);
        }, null, this);

        // collider between the player dino and the FOOD block that will get hit to trigger an item to emerge
        this.powerUpBlockCollider = this.physics.add.collider(this.playerDino, this.blocksFoodGroup, (player, foodBlocksGroup) => {
            hitBlock(this, player, foodBlocksGroup);
        }, null, this);

        // collider between player and food powerups
        this.physics.add.overlap(this.playerDino, this.foodsGroup, (player, food) => {
            touchPowerup(this, player, food);
        }, null, this);

        // collision between fireball and boss enemy
        this.physics.add.collider(this.roboBoss, this.fireBreathGroup, this.fireHitsBoss,
        null, this);

        // collision between fireball and boss enemy
        this.physics.add.collider(this.roboBoss, this.fireBreathGroup, this.fireHitsBoss,
        null, this);

        // collision between player dino sprite and boss enemy sprite
        this.physics.add.overlap(this.playerDino, this.roboBoss, () => {
            this.roboBossTouchPlayer();
        }, null, this);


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

        // for starting conversation with george washington npc
        this.keyT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.T);

        // for the fireball projectile
        this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);

        //Detect spacebar press and release. Handle events with two custom methods.
        this.input.keyboard.on('keydown-SPACE', () => handleSpaceDown(this));
        this.input.keyboard.on('keyup-SPACE', () => handleSpaceUp(this));


        // --- NEW: TOUCH INPUT STATE & ON-SCREEN BUTTONS ---
        this.touchInput = { left: false, right: false, shift: false, fire: false };
        
        // Enable multi-touch support (pressing on left and shift at the same time or right and shift and fire at the same time)
        this.input.addPointer(4);
       
        // Global safety listener to catch fingers lifting off outside buttons
        this.input.on('pointerup', () => {
            if (!this.input.pointer1.isDown && !this.input.pointer2.isDown && 
                !this.input.pointer3.isDown && !this.input.pointer4.isDown) {
                this.touchInput.left = false;
                this.touchInput.right = false;
                this.touchInput.shift = false;
                this.touchInput.fire = false;
            }
        });


        // --- Check if the user is on a mobile / tablet device 
        // This detects touch devices cleanly without changing desktop (or laptop) gameplay
        const isMobile = this.sys.game.device.os.android || this.sys.game.device.os.iOS || this.sys.game.device.input.touch;

        if (isMobile) {
            // Left Button
            let leftBtn = this.add.text(0, this.scale.height - 130, '(◀)', { fontFamily: 'PressStart2P-Regular', fontSize: '50px', fill: '#ffffff', stroke:'#000000',strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 90), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            leftBtn.on('pointerdown', () => { this.touchInput.left = true; });
            leftBtn.on('pointerup', () => { this.touchInput.left = false; });

            // let debugGraphics = this.add.graphics().setScrollFactor(0).setDepth(101);
            // debugGraphics.lineStyle(2, 0x00ff00);
            // debugGraphics.strokeRect(leftBtn.x, leftBtn.y - 10, 130, 90);

            // Right Button
            let rightBtn = this.add.text(150, this.scale.height - 130, '(▶)', { fontFamily: 'PressStart2P-Regular', fontSize: '50px', fill: '#ffffff', stroke:'#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 90), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            rightBtn.on('pointerdown', () => { this.touchInput.right = true; });
            rightBtn.on('pointerup', () => { this.touchInput.right = false; });

            // let debugGraphics2 = this.add.graphics().setScrollFactor(0).setDepth(101);
            // debugGraphics2.lineStyle(2, 0x00ff00);
            // debugGraphics2.strokeRect(rightBtn.x, rightBtn.y - 10, 130, 90);

            // Fireball / E Button
            let fireballBtn = this.add.text(this.scale.width - 320, this.scale.height - 200, '(FIRE)', {fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, -10, 140, 60), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            fireballBtn.on('pointerdown', () => { this.touchInput.fire = true; });
            fireballBtn.on('pointerup', () => { this.touchInput.fire = false; });

            // let debugGraphics3 = this.add.graphics().setScrollFactor(0).setDepth(101);
            // debugGraphics3.lineStyle(2, 0x00ff00);
            // debugGraphics3.strokeRect(fireballBtn.x, fireballBtn.y - 10, 140, 60);

            // Shift Button
            let shiftBtn = this.add.text(this.scale.width - 320, this.scale.height - 120, '(SHIFT)', {fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 160, 70), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            shiftBtn.on('pointerdown', () => { this.touchInput.shift = true; });
            shiftBtn.on('pointerup', () => { this.touchInput.shift = false; });

            // let debugGraphics4 = this.add.graphics().setScrollFactor(0).setDepth(101);
            // debugGraphics4.lineStyle(2, 0x00ff00);
            // debugGraphics4.strokeRect(shiftBtn.x, shiftBtn.y - 10, 160, 70);

            // Jump Button
            let jumpBtn = this.add.text(this.scale.width - 140, this.scale.height - 120, '(JUMP)', {fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 70), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            jumpBtn.on('pointerdown', () => handleSpaceDown(this));
            jumpBtn.on('pointerup', () => handleSpaceUp(this));

            // let debugGraphics5 = this.add.graphics().setScrollFactor(0).setDepth(101);
            // debugGraphics5.lineStyle(2, 0x00ff00);
            // debugGraphics5.strokeRect(jumpBtn.x, jumpBtn.y - 10, 130, 70);
        }

        // essential flag vars that handle different conditions relating to jumping, transformation of the player dino,  key input duration, text dialogue
        this.spaceDownTime = 0; // To track spacebar press duration 
        this.isJumping = false; // To check if the player is currently jumping
        this.maxJumpDuration = 500; // Maximum jump duration in milliseconds
        this.invincibleDinoState = false; // becomes true (active) when player dino gets hit by an enemy while the player dino is in their blue form,
        // it will allow for the player to be invincible against any sort of damage from enemies (for a limited amount of time then resets to false). 

        // used to track if the player rex dino is in the middle of their 'evolveDino' transform animation 
        this.isEvolving = false;

        // keep gamesample text and world count text scrolling as the player moves through the level (so it appears they follow the player)
        this.currentWorldCountText = this.add.text(760, 10, `Level 6`, {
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

        // flag var that activates when player has hit the first special block containing food powerup var 
        this.firstBlockHit = false;

        // flag var that activates when player has hit the second special block in the level
        this.secondBlockHit = false;

        // flag var that activates when the player reaches the hidden door (is in the vicinity of the door)
        this.playerInHiddenDoor = false;

        // becomes true when the boss heart meter has depleted
        this.deadBoss = false;
        this.bossDeathStarted = false;
        this.bossDeathAnimationStarted = false;
        this.recoveryTimer = null;
        this.recoveryTween = null;
        this.stompTimer = null;

        // fireball related vars, these act as a cooldown timer so the player cannot SPAM fireballs
        this.fireCooldown = 1000; // milliseconds between shots
        this.lastFireTime = 0;

    }
    
    /**
     * This method handles the collision between the big robot boss and the player.
     */
    roboBossTouchPlayer(){
        // console.log("Robo boss touched the player");
        // this.playerDino.setTint(0xff0000); // flash the player red to indicate damage

        // for the blue dino, initiate the blue death animation, otherwise just play the green dino animation as normal
        if (this.isTransformed) {
            this.playerDino.isDead = true;
    
            // blues dino death anim plays below
            if (this.playerDino.anims.currentAnim && this.playerDino.anims.currentAnim.key != 'blueDie') {
                // Disable collision on every side of the players collision box within the world bounds 
                this.playerDino.setCollideWorldBounds(false);
                this.playerDino.body.checkCollision.up = false;
                this.playerDino.body.checkCollision.down = false;
                this.playerDino.body.checkCollision.left = false;
                this.playerDino.body.checkCollision.right = false;
    
                this.playerDino.anims.stop(); // stop the current animation
                this.playerDino.play('blueDie', true); // play death animation
    
                // make player rise up a little bit  then drop by using velocity and gravity during their death animation
                this.playerDino.setVelocityY(-275);
        
                //keyboard will not work during this time until game restarts   
                this.input.keyboard.enabled = false;
    
                // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
                this.cursors.left.isDown = false;
                this.cursors.right.isDown = false;
    
                this.time.delayedCall(2000, () => {
                    // during delay...the scene restarts, 
                    // and then the player can be moved once again with keyboard controls
                    this.playerDino.isDead = false;
    
                    this.scene.restart();
    
                    this.registry.set('isTransformed', false);
                    this.input.keyboard.enabled = true
                });
    
            }
        }
        else {
            // green dino death anim plays below
            if (this.playerDino.anims.currentAnim && this.playerDino.anims.currentAnim.key != 'die') {
                this.playerDino.isDead = true;
    
                // Disable collision on every side of the players collision box within the world bounds 
                this.playerDino.setCollideWorldBounds(false);
                this.playerDino.body.checkCollision.up = false;
                this.playerDino.body.checkCollision.down = false;
                this.playerDino.body.checkCollision.left = false;
                this.playerDino.body.checkCollision.right = false;
    
                this.playerDino.anims.stop(); // stop the current animation
                this.playerDino.play('die', true); // play death animation
    
    
                // make player rise up a little bit  then drop by using velocity and gravity during their death animation
                this.playerDino.setVelocityY(-100);
    
                //keyboard will not work during this time until game restarts   
                this.input.keyboard.enabled = false;
    
                // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
                this.cursors.left.isDown = false;
                this.cursors.right.isDown = false;
    
                this.time.delayedCall(2000, () => {
                    this.playerDino.isDead = false;
    
                    // during delay...the scene restarts, 
                    // and then the player can be moved once again with keyboard controls
                    this.scene.restart();
                    this.input.keyboard.enabled = true
                });
    
            }
        }
    }


    /* This function handles what happens when the fireballs collide with the boss 
    the hearts live counter should go down each time */
    fireHitsBoss(roboBoss, fireball){
        fireball.destroy();
        // phaser groups can only use .iterate() and .getChildren()
        // phaser PHYSICS groups can use .forEach() and .iterate()  and .getChildren()

        // play the sound effect for when the boss takes damage, adjust volume if necessary
        this.sound.play('boss2DamageSound', {volume: 0.8});

        // get the group of 'children' or items that form the hearts group 
        const currentHearts = this.hearts.getChildren();
        if (currentHearts.length > 0){
            // destroy whichever heart is currently the last one 
            const lastHeart = currentHearts[currentHearts.length - 1];
            lastHeart.destroy();
        }

        if (this.hearts.getChildren().length === 0) {
            this.beginBossDeath();
        }
 
    }

    /**
     * This function starts the final boss fall and cancels pending recovery or stomp behavior.
     */
    beginBossDeath() {
        if (this.bossDeathStarted) return;

        this.bossDeathStarted = true;
        this.currentBossState = "DEAD";

        this.roboBoss.body.moves = true;
        this.roboBoss.setVelocityX(0);

        if (this.recoveryTimer) {
            this.recoveryTimer.remove();
            this.recoveryTimer = null;
        }
        if (this.stompTimer) {
            this.stompTimer.remove();
            this.stompTimer = null;
        }
        // Cancel the random stomp scheduling and positioning tween on boss death.
        if (this.nextStompTimer) {
            this.nextStompTimer.remove();
            this.nextStompTimer = null;
        }
        if (this.positionTween) {
            this.positionTween.stop();
            this.positionTween = null;
        }

        this.tweens.killTweensOf(this.roboBoss);
        this.recoveryTween = null;
        this.roboBoss.body.allowGravity = true;
        this.roboBoss.setVelocityY(800);
    }

    /**
     * This method will allow the boss to stomp down the player wherever 
     * they might be within the level and the screen will shake once the boss strikes the ground.
     */
    executeStomp() {
        this.currentBossState = "STOMPING";
        // console.log("Stomp initiated...");

        this.roboBoss.setVelocityX(0); 

        // Small pause for anticipation before the drop
        this.stompTimer = this.time.delayedCall(100, () => {
            this.stompTimer = null;
            if (this.currentBossState === "DEAD") return;
            this.roboBoss.body.allowGravity = true;
            this.roboBoss.setVelocityY(800); 
        }, [], this);

        
    }

    // THis function randomly chooses a left/right shuffle target instead of targeting the player.
    chooseShuffleTarget() {
        const leftBound = 220;
        const rightBound = this.physics.world.bounds.width - 220;
        this.shuffleTargetX = Phaser.Math.Between(leftBound, rightBound);
    }

    // This function uses a random delay, random stomp position, and tweened positioning for suspenseful attacks.
    scheduleRandomStomp() {
        if (this.nextStompTimer) {
            this.nextStompTimer.remove();
        }

        const delay = Phaser.Math.Between(1600, 3000);
        this.nextStompTimer = this.time.delayedCall(delay, () => {
            this.nextStompTimer = null;
            if (this.currentBossState !== "HUNT") return;

            const leftBound = 220;
            const rightBound = this.physics.world.bounds.width - 220;
            const stompTargetX = Phaser.Math.Between(leftBound, rightBound);
            const travelDistance = Math.abs(stompTargetX - this.roboBoss.x);
            const travelDuration = Phaser.Math.Clamp(travelDistance * 2.2, 500, 1100);

            this.currentBossState = "POSITIONING";
            this.roboBoss.setVelocityX(0);
            this.positionTween = this.tweens.add({
                targets: this.roboBoss,
                x: stompTargetX,
                duration: travelDuration,
                ease: 'Sine.easeInOut',
                onComplete: () => {
                    this.positionTween = null;
                    if (this.currentBossState === "DEAD") return;
                    this.executeStomp();
                }
            });
        }, [], this);
    }

    /**
     * This method will handle the AI behaviors such as the boss chasing the player and also the boss attacking the player during the active phase of the boss fight (after the intro sequence is complete).
     */
    handleBossAI(){

         // this is a 'guard', if the state of the boss is still in its introduction then exit this function immediately, so the update() method will be 'waiting' pretty much.
        if (this.currentBossState === "INTRO" || this.currentBossState === "DEAD"){
            return;
        }

        // The boss switches to HUNT after its intro sequence and shuffles between random positions.
        if (this.currentBossState === "HUNT"){
            //  Boss shuffles without tracking the player.
            if (!this.shuffleTargetX) {
                this.chooseShuffleTarget();
            }

            const distanceToShuffleTarget = this.shuffleTargetX - this.roboBoss.x;
            if (Math.abs(distanceToShuffleTarget) < 40) {
                this.chooseShuffleTarget();
            }
            else {
                this.roboBoss.setVelocityX(distanceToShuffleTarget > 0 ? 700 : -700);
            }
        } 
    }

    /**
     *  This method handles the hidden door and how it will respond when the player collides with it.
     */
    hiddenDoorWarp(currScene, player, door){
        // console.log("player and door are colliding");
        // when the dead boss flag is true then allow for the portal to give the player to ability to teleport to the next level after 10 seconds and when they've been standing near it
        if (this.deadBoss) {
            if ((this.playerDino.x < this.secretDoor.x + 100 && this.playerDino.x > this.secretDoor.x - 100) && (this.playerDino.y < this.secretDoor.y + 300 && this.playerDino.y > this.secretDoor.y - 5)) {
                // console.log("the player is within the boundaries of the secret door!!!\nstarting countdown");

                this.playerInHiddenDoor = true;
                
                const teleportAnim = this.isTransformed ? 'teleportDino2' : 'teleportDino1';
                if (this.playerDino.anims.currentAnim?.key !== teleportAnim) {
                    this.playerDino.play(teleportAnim, true);

                }
                
                // optional: disable player movement and keyboard access until the conversation is finished (to prevent the player from ditching the npc as they're talking)
                this.playerDino.body.moves = false;
                this.input.keyboard.enabled = false;

                // after a small delay, send the player to the next level
                this.teleportPlayerNextLvl = this.time.addEvent({
                    delay: 6000, // 6 second delay before teleporting to the next level
                    callback: () => {
                        // do a final check for determining whether the player should appear in their blue or green form at the start of the next level
                        // carry over this flag var val into the next level
                        if (this.isTransformed) {
                            this.registry.set('isTransformed', true);
                        }
                        else {
                            this.registry.set('isTransformed', false);
                        }
                        this.scene.start('Level7');
                
                        //allow the player to move again, and enable full keyboard for player use again
                        // this.playerDino.body.moves = true;
                        // this.input.keyboard.enabled = true;

                        this.playerInHiddenDoor = false; // reset the flag so the player can trigger the door again (if level gets looped or restarted)

                    },
                    callbackScope: this,
                    loop: false
                });
            }
            else{
                // when the player is not in the vicinity of the portal then reset the flag var
                this.playerInHiddenDoor = false;
            }
        }   

    }

    update() {
        // change the flag var to be true upon the boss having no more heart points
        if (!this.deadBoss && this.hearts.getChildren().length === 0){
            this.beginBossDeath();
        }

        if (this.roboBoss){
            this.handleBossAI(); // call the method that handles the boss' behavior and attacks in the update loop so that the boss can move around and do attacks during the active phase of the boss fight
        }

        // constantly check that the fireball has left the screen boundaries and destroy it
        // when fireball goes past the left border of the current scrolling camera screen then extinguish it 
        this.fireBreathGroup.getChildren().forEach((currFireBall) => {
            if (currFireBall.x < this.cameras.main.worldView.left) {
                currFireBall.destroy();
                // console.log("FIRE WAS EXTINGUISHED BECAUSE IT WENT BEYOND THE LEFT BORDER OF THE SCREEN!");
            }

            if (currFireBall.x > this.cameras.main.worldView.right) {
                currFireBall.destroy();
                // console.log("FIRE WAS EXTINGUISHED BECAUSE IT WENT BEYOND THE RIGHT BORDER OF THE SCREEN!");
            }
        });

        // check if the player is dead before checking for any other player  movements
        if (this.playerDino.isDead) {
            // console.log("player .isDead is true!");
            this.playerDino.setVelocityX(0);

            return;
        }

        // check if the BLUE FORM of the dino is in the middle of reverting to its green dino form
        if (this.isReverting) {
            // console.log("player isReverting is true!");
            // freeze horizontal movement only
            this.playerDino.setVelocityX(0);
            return;
        }

        // Ensure the player will stop moving when necessary, such as during collision with enemies or during teleporting portal animation
        if (!this.playerDino.body.moves) {
            // console.log("player body.moves is false!");

            this.playerDino.setVelocity(0); // Bring velocity to 0, ensuring no more movement 
            return; // Exit early
        }


        // make sure player is transformed before checking their ability to use the fireball
        if (this.isTransformed) {
            // console.log("player .isTransformed is true so fireballs can be shot!");

            const now = this.time.now;

            // Check if E key is down OR touch fire button is being held down
            const isFirePressed = this.keyE.isDown || (this.touchInput && this.touchInput.fire);

            // when blue dino player presses down on a specific key/touch button, release fireballs 
            // cooldown timer is active for fireCooldown (miliseconds between fireball shots) 
            if (isFirePressed && now - this.lastFireTime >= this.fireCooldown) {
                // console.log("pressing E key or touch button to shoot fireball!");
                shootFireBalls(this);
                this.lastFireTime = now;
            }
        }

        // when the player is jumping, apply the correct jump physics
        if (this.isJumping) {
            // console.log("player .isJumping is true so now applying correct jump physics!");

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

        // player pressing left ARROW or 'A' letter key or pressing the left touch control on screen
        if (isLeftPressed(this.cursors, this.wasd, this.touchInput)) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'left';

            // moved the former inner branches of code that set the characters velocity  (when running or walking left) and horizontal flipped state
            this.playerDino.setFlipX(true);
            const isRunning = this.cursors.shift.isDown || this.touchInput.shift;
            const dinoSpeed = isRunning ? -330 : -200;
            this.playerDino.setVelocityX(dinoSpeed);

            // ensure player (in green or blue form) isnt in the middle of jumping before allowing for run or walks to the left.
            if (!this.isJumping && this.playerDino.body.onFloor()) {
                // blue dino moving left 
                if (this.isTransformed) {
                    // blue dino is hit by an enemy so revert to the green dino form
                    if (this.invincibleDinoState && !isRunning) {
                        // console.log("walking left and hit by enemy...reverting to green form..");
                        this.playerDino.play('dinoRevertAnim', true);
                    }
                    else {
                        this.playerDino.play('blueLeft', true);

                    }
                }
                else {
                    // green dino moving left 
                    const dinoAnim = (this.cursors.shift.isDown || this.touchInput.shift) ? 'runLeftGreen' : 'walkLeftGreen';

                    this.playerDino.play(dinoAnim, true);
                }
            }

            // player pressing right ARROW key or 'D' letter key or pressing the right touch control
        } else if (isRightPressed(this.cursors, this.wasd, this.touchInput)) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'right';
            this.playerDino.setFlipX(false);

            const isRunning = this.cursors.shift.isDown || this.touchInput.shift;
            const dinoSpeed = isRunning ? 330 : 200;
            this.playerDino.setVelocityX(dinoSpeed);

            // dino isnt jumping and is currently touching a surface of a tile or some boundary (for example , a platform block)
            if (!this.isJumping && this.playerDino.body.onFloor()) {
                // blue dino moving right 
                if (this.isTransformed) {
                    // blue dino is hit by an enemy so revert to the green dino form
                    if (this.invincibleDinoState && !isRunning) {
                        // console.log("walking right and hit by enemy...reverting to green form..");
                        this.playerDino.play('dinoRevertAnim', true);
                    }
                    else {
                        this.playerDino.play('blueRight', true);

                    }
                }
                else {
                    // green dino moving right 
                    const dinoAnim = (this.cursors.shift.isDown || this.touchInput.shift) ? 'runRightGreen' : 'walkRightGreen';
                    this.playerDino.play(dinoAnim, true);
                }
            }
        }
        // No horizontal dino movement input
        else {
            // console.log("player body is NOT touching the floor yet....");

            // Always stop horizontal movement
            this.playerDino.setVelocityX(0);

            // Only run idle logic if ON THE GROUND
            if (this.playerDino.body.onFloor()) {
                // console.log("player body is touching the floor");

                if (this.playerInHiddenDoor) {
                    // console.log("player is at the hidden door that has opened so play teleport anim");

                } else if (!this.isJumping) {
                    // console.log("player is not near the door yet and they're not jumping either so play idle anim");
                    const idleAnim = this.isTransformed ? 'blueIdle' : 'idle';
                    this.playerDino.play(idleAnim, true);
                }
            }
        }    
    

    }
}
