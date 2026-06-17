import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import { touchPowerup, handleSpaceDown, handleSpaceUp, hitBlock, touchSpikes, hitEnemy, shootFireBalls, fireHitsEnemy, isLeftPressed, isRightPressed, touchMovingPlatformsHorizontal } from './utilFunctions.js';

export class Level8 extends Scene {
    constructor() {
        super('Level8');
    }

    create() {
        // print test statement - delete later
        console.log('Level8.create');
        // create tilemap and add tileset imgs to it
        const map8 = this.make.tilemap({ key: 'map8' });

        // Add the image layer from Tiled to the scene 
        let labBG = this.add.image(0, 0, 'lvl8bg');
        
        // Change origin of the backgorund image to top-left so (0,0) aligns perfectly
        labBG.setOrigin(0, 0);

        // Lock the camera bounds directly to your game screen size
        this.cameras.main.setBounds(0, 0, 1000, 640);

        // No zooms, no centerOn math, no Math.min/max needed!
        // The level will naturally fill the browser screen perfectly with crisp pixel art.

        // // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        // in JS, objects are more like dictionaries/hash maps. 
        // in python and c++ they'd be instances of classes but here that is not the case

        // the animated lava tiles are object layers in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const lavaBlocksObjLayer = map8.getObjectLayer('lavaBlocks').objects;
        // the physics group that all objects will be added into
        this.lavaGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        lavaBlocksObjLayer.forEach(obj => {
            let lavaBlock = this.lavaGroup.create(obj.x, obj.y, 'lavaTile');
            
            // If your lava is an object/sprite, set its origin to the bottom-left
            lavaBlock.setOrigin(0, 1);

            // Check if the object was flipped horizontally in Tiled
            if (obj.flippedHorizontal) {
                lavaBlock.setFlipX(true); // Flip the sprite in Phaser
            }

            // (Optional) If you ever flip them vertically (Y key) in Tiled:
            if (obj.flippedVertical) {
                lavaBlock.setFlipY(true);
            }

            lavaBlock.play('lavaFlow', true);
        });


        const bridgePlatformsObjLayer = map8.getObjectLayer('bridgePlatforms').objects;
        // the physics group that all objects will be added into
        this.bridgeGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        bridgePlatformsObjLayer.forEach(obj => {
            let bridgeBlock = this.bridgeGroup.create(obj.x, obj.y, 'blueStripePlatform');
            
            // If your bridge is an object/sprite, set its origin to the bottom-left
            bridgeBlock.setOrigin(0, 1);

        });



        // the animated lava tiles are object layers in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const cannonLaunchers = map8.getObjectLayer('cannons').objects;
        // the physics group that all objects will be added into
        this.cannonGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        cannonLaunchers.forEach(obj => {
            let cannonType; // the var that holds the string name of the cannon type to be used for the sprite img key.
            let cannonAngle; // the var that holds the angle of the cannon
            let cannonOffsetX;
            let cannonOffsetY;
            // assign the correct string values for the cannon vars using the Tiled objects custom property (properties[0].value) then based on that string, assign the correct angle num value
            switch (obj.properties[0].value){
                case 'leftCannon':
                    cannonType = "yellowCannon";
                    cannonAngle = -45;
                    cannonOffsetX = -80;
                    cannonOffsetY = 10;
                    break;
                case 'rightCannon':
                    cannonType = "greenCannon";
                    cannonAngle = 45;
                    cannonOffsetX = 90;
                    cannonOffsetY = 10;
                    break;
            }
            

            // apply the chosen cannon type and angles to the cannon sprite being created and added to the physics group cannonGroup
            let cannon = this.cannonGroup.create(obj.x, obj.y, cannonType);
            cannon.setAngle(cannonAngle);
            cannon.setImmovable(true); // make the cannon immovable so it doesn't get knocked back when shooting projectiles
            cannon.body.allowGravity = false; // make the cannon unaffected by gravity so it doesn't fall down
            cannon.body.setOffset(cannonOffsetX, cannonOffsetY); // adjust the position of the physics body away from the screen (to prevent the player from camping on top of the cannons and never getting hit)
            cannon.tiledName = obj.properties[0].value; // custom property from Tiled to identify the cannon (left or right) so that the cannon and projectiles are spawned in correct positions and angles
             
        });



        // moonFloorLayer.renderDebug(this.add.graphics(), {
        //     tileColor: null,
        //     collidingTileColor: new Phaser.Display.Color(255, 0, 0, 100),
        //     faceColor: new Phaser.Display.Color(0, 255, 0, 255)
        // });
        
        // food powerup object layer from tiled
        // const foodsLayer = map8.getObjectLayer('foodItems');
        // this.foodsGroup = this.physics.add.group({
        //     classType: Phaser.Physics.Arcade.Sprite,
        //     allowGravity: false,
        //     immovable: true
        // });

        // container that has all the objects from the object layer FoodItems in the Tiled app
        // foodsLayer.objects.forEach((obj) => {
        //     const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
        //     if (obj.properties){
        //         obj.properties.forEach(prop => {
        //             customProperties[prop.name] = prop.value;
        //             console.log(`${prop.name} --- ${prop.value}`);
        //             // custom property 1 might be spriteName, customProperty 2 might be something else, etc. presented as a dict/hash map
        //         })
        //     }

        //     let foodObj; // represents the obj (A food pickup) from the Tiled app which will become a physics sprite

        //     // use the dictionary above to check if the keys in the key-val pairs match with the literal food names below
        //     switch (customProperties.spritename){
        //         case 'pizza':
        //             console.log("sprite picked was the pizza food item");
        //             foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup');
                    
        //             // assign the two custom properties for the game object in phaser3
        //             foodObj.isFirstPizza = customProperties.firstPizza;
        //             foodObj.isSecondPizza = customProperties.secondPizza;

        //             if(foodObj.isFirstPizza){
        //                 console.log("this food obj has boolean property firstPizza set to True");
        //                 console.log("this food obj is the first pizza in the level");
        //             }

        //             if (foodObj.isSecondPizza){
        //                 console.log("this food obj has boolean property secondPizza set to True");
        //                 console.log("this food obj is the second pizza in the level");
        //             }
                    
        //             break;
        //         case 'bean':
        //             console.log("sprite picked was the bean food item");  
        //             foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup2');
        //             break;
        //         case 'mintIceCream':
        //             console.log("sprite picked was the mint ice cream food item");
        //             foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup3');
        //             break;
        //         case 'strwbIceCream':
        //             console.log("sprite picked was the strawberry ice cream food item");
        //             foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup4');
        //             break;
        //         case 'ChVanillaIceCream':
        //             console.log("sprite picked was the vanilla ice cream food item");
        //             foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup5');
        //             break;
        //         default:
        //             console.log(`UNKNOWN SPRITE NAME: ${customProperties.spriteName}`)
        //             return;
        //     }

        //     // Adjust the sprite's origin to match the Tiled object's position 
        //     // using 0 as arg will set the sprites position to its top left corner
        //     // using 0.5 will set the sprites position to its center (more appropriate for the food bean but maybe change if using a different food)
        //     foodObj.setOrigin(0.5);

        //     // more custom properties for the game objects in phaser3
        //     // useful for identifying id number
        //     foodObj.tiledID = obj.id;
        //     // identifying which specific food that the current object is acting as
        //     foodObj.spriteName = customProperties.spritename;

        //     // enable physics for each food item
        //     this.physics.add.existing(foodObj);

        //     // add each new food obj to the physics group for collision purposes later!
        //     this.foodsGroup.add(foodObj);
        // });



        // this.foodsGroup.getChildren().forEach((currFood) => {
        //     // by enabling physics body for the foods, they can be affected by collisions
        //     currFood.body.enable = true;
        //     currFood.body.setSize(100, 100); // adjust collision area of each food
        //     currFood.setScale(0.18, 0.18); // change this value around, maybe 0.20 or 0.25, see which one works best for all foods
        // });

        // player dino fire breath (obj group) makes up each fire breath that emerges from the blue dino
        this.fireBreathGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // actively moving platforms from Tiled (HORIZONTAL DIRECTION ONLY)
        // const platformsObjLayer1= map8.getObjectLayer('platforms1').objects;

        // the physics group that all moving platforms (Type 1) will be added into
        // this.platformsGroup1 = this.physics.add.group({
        //     classType: Phaser.Physics.Arcade.Sprite
        // });

        // loop code that sets physics properties for each platform in the first platform group  
        // platformsObjLayer1.forEach(platformObj => {
        //     // moving platform block
        //     const platBlock = this.platformsGroup1.create(platformObj.x, platformObj.y, 'upperblocktiles');
        //     platBlock.setCollideWorldBounds(true);
        //     // custom physics size (the internal size or the pink box you see in the debug mode)
        //     platBlock.setSize(50, 50);

        //     // custom string property 'tiledName' for the platform object in tiled
        //     platBlock.tiledName = platformObj.properties[0].value;

        //     // the number id property (built in to every object in the object layer in Tiled)
        //     platBlock.tiledID = platformObj.id;

        //     //  note: you can use the platformObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        //     // the spritename for the object in Tiled
        //     // enemy.tiledName = enemyObj.properties[0].value;
        //     // id number for the object in tiled
        //     // enemy.tiledID = enemyObj.id; 
            
        //     /**
        //     This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
        //      */
        //     platBlock.body.allowGravity = false;
        //     platBlock.body.immovable = true;

        //     platBlock.customSpeed = 100;
        //     platBlock.setVelocityX(platBlock.customSpeed); // must set the x velocity for these moving platforms that will be moving left and right (not the x position) 
        // });

        // actively moving platforms from Tiled
        // const platformsObjLayer2 = map8.getObjectLayer('platforms2').objects;

        // the physics group that all moving platforms (Type 2) will be added into
        // this.platformsGroup2 = this.physics.add.group({
        //     classType: Phaser.Physics.Arcade.Sprite
        // });

        // // loop code that sets physics properties for each platform in the second platform group  
        // platformsObjLayer2.forEach(platformObj => {
        //     // moving platform block
        //     const platBlock = this.platformsGroup2.create(platformObj.x, platformObj.y, 'lowerblocktiles');
        //     platBlock.setCollideWorldBounds(true);
        //     // custom physics size (the internal size or the pink box you see in the debug mode)
        //     platBlock.setSize(50, 50);

        //     // custom string property 'tiledName' for the platform object in tiled
        //     platBlock.tiledName = platformObj.properties[0].value;

        //     // the number id property (built in to every object in the object layer in Tiled)
        //     platBlock.tiledID = platformObj.id;

        //     //  note: you can use the platformObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        //     // the spritename for the object in Tiled
        //     // enemy.tiledName = enemyObj.properties[0].value;
        //     // id number for the object in tiled
        //     // enemy.tiledID = enemyObj.id; 

        //     /**
        //     This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
        //      */
        //     platBlock.body.allowGravity = false;
        //     platBlock.body.immovable = true;

        //     platBlock.customSpeed = 100;
        //     platBlock.setVelocityY(platBlock.customSpeed); // must set the x velocity for these moving platforms that will be moving left and right (not the x position) 

        // });

        // this object layer handles all the blocks that hide food inside them (the food is in a separate layer though)
        const foodBlocksLayer = map8.getObjectLayer('foodBlocks').objects;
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
            //console.log(`the blocks initial y position is at ${block.initialYPos}`);

            // add each new food BLOCK obj to the physics group for collision purposes later!
            this.blocksFoodGroup.add(block);
        });


        // for each enemy in the array, spawn them in using the coordinates of each spawn point marker in the Tiled app
        // , then set properties such as collision, scale, and animation play.
        //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)

                // this object layer handles all the ROBOT TYRANOUSAURUS sprites.
        const trexObjectLayer = map8.getObjectLayer('robotTyranoNPCs').objects;
        // // this var holds an array of all objects in the object layer
        // enemies is a group of physics sprites
        this.enemies = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // for each enemy in the array, spawn them in using the coordinates of each spawn point marker in the Tiled app
        // , then set properties such as collision, scale, and animation play.
        //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        // tyrano robot npc loop code
        trexObjectLayer.forEach(enemyObj => {
            const enemy = this.enemies.create(enemyObj.x, enemyObj.y, 'roboTyrano');
            enemy.setCollideWorldBounds(true);

            enemy.setScale(0.9, 0.9);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(50, 50);

            // the spritename for the object in Tiled
            enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            enemy.tiledID = enemyObj.id;

            enemy.direction = 1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            
            // This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
            enemy.body.allowGravity = false;

            enemy.play('robotrexright', true);
        });



        // this object layer handles all the ROBOT TRICERATOPS sprites .
        const triceraObjectLayer = map8.getObjectLayer('robotTriceraNPCs').objects;
        this.enemies2 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });


        // triceratops robot npc loop code
        triceraObjectLayer.forEach(enemyObj => {
            const enemy = this.enemies2.create(enemyObj.x, enemyObj.y, 'roboTricera');
            enemy.setCollideWorldBounds(true);

            // custom scale (for the image)
            enemy.setScale(0.5, 0.5);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(100, 100);

            //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
            // the spritename for the object in Tiled
            enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            enemy.tiledID = enemyObj.id;
            enemy.direction = -1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            // This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
            enemy.body.allowGravity = false;
            enemy.play('robotriceraleft', true);
        });


        // this object layer handles all the ROBOT PTEROSAUR sprites.
        const pterosaurObjectLayer = map8.getObjectLayer('robotPterosNPCs').objects;
        this.enemies3 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite

        });

        // pterosaur robot npc loop code that sets physics properties for each ptero.  
        pterosaurObjectLayer.forEach(enemyObj => {
            const enemy = this.enemies3.create(enemyObj.x, enemyObj.y, 'roboPteras');
            enemy.setCollideWorldBounds(true);
            //enemy.setScale(0.24, 0.24);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(50, 50);
            // offset to fix the position of the collision box for this enemy type
            enemy.setOffset(50, 50);

            //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
            // the spritename for the object in Tiled
            enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            enemy.tiledID = enemyObj.id;
            enemy.direction = -1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            // This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
            enemy.body.allowGravity = false;
            enemy.play('robotpterosright', true);
        });

        
        //the creation of a Physics Sprite and the creation of some animations that it can use.
        /* The sprite was created via the Physics Game Object Factory (this.physics.add) 
        which means it has a Dynamic Physics body by default. */
        // 130 (x pos) puts you at beginning of level
        // when creating a sprite that will be used in create() and other methods then use 'this' to attach it to scene instance

        this.isTransformed = this.registry.get('isTransformed'); // check if the player dino is already transformed from the previous level

        // Players starting coordinates
        // 220 - beginning of level
        // 3295 - middle of level
        // 4500 - end of evel
        let playerStartXPos = 500;
        let playerStartYPos = 100;

        // keep the blue form for the player dino from the end of the previous level (and keep its physics size intact)
        if (this.isTransformed) {
            this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoBlueWalk');
            this.playerDino.setSize(50, 70); // original was 263,420 (width and height), I adjusted the physics size to account for the bigger dino size
        }
        else {
            // initialize player dino in the second level as its green form
            this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoWalk');
            // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
            this.playerDino.setSize(28, 50); // original was 263,420 (width and height)
        }

        /* The sprite is then set to collide with the world bounds. The bounds, by default, are on the outside of the game dimensions.
        As we set the game to be 1000 x 600 then the player won't be able to run outside of this area. 
        It will stop the player from being able to run off the edges of the screen or jump through the top.*/
        this.playerDino.setCollideWorldBounds(true);

        // Make world gravity like the moon gravity - remember to reset this to 1000 (earth default) for the final level (lava level)
        this.physics.world.gravity.y = 1000;
        this.playerDino.body.setGravity(0, 0);

        this.playerDino.body.moves = true; // Ensure player movement is enabled when level starts or when level restarts

        this.playerDino.isDead = false; // flag set to false initially, this will become true when the player is hit by enemy or projectiles

        this.playerDino.isReverting = false; // flag set to false, this will become true  when the player is going from blue form to green form after colliding with enemy projectile

        //Set World Bounds: Define the boundaries of the game world (using the tilemap's width and height).
        this.physics.world.setBounds(0, 0, map8.widthInPixels, map8.heightInPixels);
        
        

        console.log(`The height of the player (internal height) ${this.playerDino.displayHeight}`);
        console.log(`The width of the player  (internal width) ${this.playerDino.displayWidth}`);
        console.log(`The x position of the player is ${this.playerDino.x}`);

        //setScale - Sets the scale of this Game Object (Vertical and horizontal) 
        // -- this is like changing the actual sprite size!
        //this.playerDino.setScale(0.5, 0.5);

        // add collision between the player and the specific layers that were defined above
        // const layersCollidingToPlayer = [grasslayer,platformsLayer,htpflayer];
        // const layersCollidingToPlayer = [moonFloorLayer, nonMovingPlatformsLayer];
        // const layersCollidingToPlayer = [moonFloorLayer];
        const layersCollidingToPlayer = [this.bridgeGroup, this.cannonGroup];

        layersCollidingToPlayer.forEach(currentLayer => {
            this.physics.add.collider(this.playerDino, currentLayer);
        });


        // // collider between the player dino and the FOOD block that will get hit to trigger an item to emerge
        // this.powerUpBlockCollider = this.physics.add.collider(this.playerDino, this.blocksFoodGroup, (player, foodBlocksGroup) => {
        //     hitBlock(this, player, foodBlocksGroup);
        // }, null, this);

        // // // collider between playerDino and pterosaur robots
        // this.physics.add.overlap(this.playerDino, this.enemies3, (player, ptero) => {
        //     hitEnemy(this, player, ptero);
        // }, null, this);
        
        // //collider between player and the spike objects group
        // this.physics.add.overlap(this.playerDino, this.spikesGroup, (player, spikes) => {
        //     touchSpikes(this, player, spikes);
        // }, null, this);

        // // // collider between player and food powerups
        // this.physics.add.overlap(this.playerDino, this.foodsGroup, (player, food) => {
        //     touchPowerup(this, player, food);
        // }, null, this);
        

        // // // // collider between players FIRE BREATH and pterosaur enemies
        // this.physics.add.overlap(this.fireBreathGroup, this.enemies3, (fireBreathGroup, pterosaur) => {
        //     fireHitsEnemy(this, fireBreathGroup, pterosaur);
        // }, null, this);
        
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

        // essential flag vars that handle different conditions relating to jumping, transformation of the player dino,  key input duration, text dialogue
        this.spaceDownTime = 0; // To track spacebar press duration 
        this.isJumping = false; // To check if the player is currently jumping
        this.maxJumpDuration = 500; // Maximum jump duration in milliseconds
        this.isTransformed = false; // check if the player dino rex is in its blue form (transformed form)
        this.invincibleDinoState = false; // becomes true (active) when player dino gets hit by an enemy while the player dino is in their blue form, it will allow for the player to be invincible against any sort of damage from enemies (for a limited amount of time then resets to false). 

        // used to track if the player rex dino is in the middle of their 'evolveDino' transform animation 
        this.isEvolving = false;

        // game project title being displayed on screen (TEMPLATE CODE, DELETE LATER)
        // this.gameSampleText = this.add.text(0, 580, 'project dino work in progress made by Cranatis', {
        //     fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
        //     stroke: '#000000', strokeThickness: 8,
        //     align: 'center'
        // });

        // this.gameSampleText.setScrollFactor(0);

        // keep gamesample text and world count text scrolling as the player moves through the level (so it appears they follow the player)
        this.currentWorldCountText = this.add.text(760, 10, `Level 8`, {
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

        // flag var that activates when the player and the NPC engage in a dialogue but if not talking then it will be set to inactive.
        this.activeConversation = false;

        // flag var that activates when player has hit the first special block containing food powerup var 
        this.firstBlockHit = false;
        // flag var that activates when player has hit the second special block in the level
        this.secondBlockHit = false;

        // flag var that activates when the player reaches end portal (is in the vicinity of the portal)
        this.playerReachedPortal = false;

        // fireball related vars, these act as a cooldown timer so the player cannot SPAM fireballs
        this.fireCooldown = 1000; // milliseconds between shots
        this.lastFireTime = 0;

        // counter var that is incremented after the player finished a conversation with the current levels important NPC person.
        // (this is important so the portal doesn't work until this counter is at least 1 indicating the player talked to the NPC at least once to get the coordinates they need)
        this.talkedToImportantNPC = 0;

        // this.exitX = 4865;
        // this.exitY = 650;
        // this.exitWidth = 32;
        // this.exitHeight = 32;

        // //the portion of the level that will allow passage into the next level (after having talked to the NPC, the hole passageway is opened so the player jumps down a hole )
        // this.levelExitZone = this.add.zone(this.exitX, this.exitY, this.exitWidth, this.exitHeight);
        // this.physics.add.existing(this.levelExitZone);
        // this.levelExitZone.body.setAllowGravity(false);
        // this.levelExitZone.body.setImmovable(true);

        // // this overlap will detect when the player has reached the exit zone and start up the next level. 
        // this.physics.add.overlap(this.playerDino, this.levelExitZone, () => {
        //     console.log("Player reached the hole — next level!");
        //     this.scene.start('Level1');
        //     // Put LEVEL 9 here, but for now I'm just restarting level 1 to test the portal functionality works after talking to the NPC and destroying the moon blocks.
        // });


    }

    // this function allows for the sprites within the Moon Floor DIG group to play their destroy animation one after another and also delete the sprite after its animation is done, 
    // this is used for the moon blocks that get destroyed at the end of the level after talking to the NPC.
    playSequentialDestroy(group) {
        const sprites = group.getChildren(); // collect all the sprites from the object layer group into an array.
        let index = 0;

        // define the arrow function (no name function) will cycle through every sprite until the index reaches the end of the array. 
        const playNext = () => {
            if (index >= sprites.length) return;

            const sprite = sprites[index];
            index++;

            // play the current sprites dig animation
            sprite.play('digMoonFloor', true);

            // wait until the current animation is finished then repeat this event-driven recursion for the next sprite in the array.
            sprite.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
                playNext();
            });
        };

        // call the arrow function here to start the sequence of playing the destroy animation for each sprite in order, one after another.
        playNext();
    }

    update() {

        console.log(`Y value ${this.playerDino.y}`); // delete this later, this is just to check the player's y position for debugging purposes
        console.log(`X value ${this.playerDino.x}`); // delete this later, this is just to check the player's x position for debugging purposes


        if (this.isEvolving){
            console.log("player .isEvolving is true!");

            return; // causes any movement or animation logic to be skipped when the player is in the midde of evolving from green to blue dino form
        }

        // constantly check that the fireball has left the screen boundaries and destroy it
        // when fireball goes past the left border of the current scrolling camera screen then extinguish it 
        this.fireBreathGroup.getChildren().forEach((currFireBall) => {
            if (currFireBall.x < this.cameras.main.worldView.left) {
                currFireBall.destroy();
                console.log("FIRE WAS EXTINGUISHED BECAUSE IT WENT BEYOND THE LEFT BORDER OF THE SCREEN!");
            }

            if (currFireBall.x > this.cameras.main.worldView.right) {
                currFireBall.destroy();
                console.log("FIRE WAS EXTINGUISHED BECAUSE IT WENT BEYOND THE RIGHT BORDER OF THE SCREEN!");
            }
        });
        

        //UPDATE THIS BLOCK IN THE OTHER PREVIOUS LEVELS (MODIFIED ON 2/22/26)
        // check if the player is dead before checking for any other player  movements
        if (this.playerDino.isDead) {
            console.log("player .isDead is true!");
            this.playerDino.setVelocityX(0);

            return;
        }

        // check if the BLUE FORM of the dino is in the middle of reverting to its green dino form
        if (this.isReverting) {
            console.log("player isReverting is true!");
            // freeze horizontal movement only
            this.playerDino.setVelocityX(0);
            return;
        }

        // Ensure the player will stop moving when necessary, such as during collision with enemies or during teleporting portal animation
        if (!this.playerDino.body.moves) {
            console.log("player body.moves is false!");

            this.playerDino.setVelocity(0); // Bring velocity to 0, ensuring no more movement 
            return; // Exit early
        }


        // make sure player is transformed before checking their ability to use the fireball
        if (this.isTransformed) {
            console.log("player .isTransformed is true so fireballs can be shot!");

            const now = this.time.now;

            // when blue dino player presses down on a specific key, release fireballs 
            // cooldown timer is active for fireCooldown (miliseconds between fireball shots) 
            if (this.keyE.isDown && now - this.lastFireTime >= this.fireCooldown) {
                console.log("pressing E key on the keyboard to shoot fireball!");
                shootFireBalls(this);
                this.lastFireTime = now;
            }
        }

        // when the player is jumping, apply the correct jump physics
        if (this.isJumping) {
            console.log("player .isJumping is true so now applying correct jump physics!");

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

        // player pressing left ARROW or 'A' letter key
        if (isLeftPressed(this.cursors, this.wasd)) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'left';

            // moved the former inner branches of code that set the characters velocity  (when running or walking left) and horizontal flipped state
            this.playerDino.setFlipX(true);
            const isRunning = this.cursors.shift.isDown;
            const dinoSpeed = isRunning ? -300 : -200;
            this.playerDino.setVelocityX(dinoSpeed);

            // ensure player (in green or blue form) isnt in the middle of jumping before allowing for run or walks to the left.
            if (!this.isJumping && this.playerDino.body.onFloor()) {
                // blue dino moving left 
                if (this.isTransformed) {
                    // blue dino is hit by an enemy so revert to the green dino form
                    if (this.invincibleDinoState && !isRunning) {
                        console.log("walking left and hit by enemy...reverting to green form..");
                        this.playerDino.play('dinoRevertAnim', true);
                    }
                    else {
                        this.playerDino.play('blueLeft', true);

                    }
                }
                else {
                    // green dino moving left 
                    const dinoAnim = this.cursors.shift.isDown ? 'runLeftGreen' : 'walkLeftGreen';
                    this.playerDino.play(dinoAnim, true);
                }
            }

            // player pressing right ARROW key or 'D' letter key
        } else if (isRightPressed(this.cursors, this.wasd)) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'right';
            this.playerDino.setFlipX(false);

            const isRunning = this.cursors.shift.isDown;
            const dinoSpeed = isRunning ? 300 : 200;
            this.playerDino.setVelocityX(dinoSpeed);

            // dino isnt jumping and is currently touching a surface of a tile or some boundary (for example , a platform block)
            if (!this.isJumping && this.playerDino.body.onFloor()) {
                // blue dino moving right 
                if (this.isTransformed) {
                    // blue dino is hit by an enemy so revert to the green dino form
                    if (this.invincibleDinoState && !isRunning) {
                        console.log("walking right and hit by enemy...reverting to green form..");
                        this.playerDino.play('dinoRevertAnim', true);
                    }
                    else {
                        this.playerDino.play('blueRight', true);

                    }
                }
                else {
                    // green dino moving right 
                    const dinoAnim = this.cursors.shift.isDown ? 'runRightGreen' : 'walkRightGreen';
                    this.playerDino.play(dinoAnim, true);
                }
            }
        }
        // No horizontal dino movement input
        else {
            // On 2/1/26 I applied this updated version of the else block to levels 1,2 and all other levels up to this point

            // console.log("player body is NOT touching the floor yet....");

            // Always stop horizontal movement
            this.playerDino.setVelocityX(0);

            // Only run idle logic if ON THE GROUND
            if (this.playerDino.body.onFloor()) {
                // console.log("player body is touching the floor");

                if (this.playerReachedPortal) {
                    // console.log("player is at the time portal so play teleport anim");

                    const teleportAnim = this.isTransformed ? 'teleportDino2' : 'teleportDino1';
                    if (this.playerDino.anims.currentAnim?.key !== teleportAnim) {
                        this.playerDino.play(teleportAnim, true);

                    }
                } else if (!this.isJumping) {
                    // console.log("player is not at the time portal yet and they're not jumping either so play idle anim");
                    const idleAnim = this.isTransformed ? 'blueIdle' : 'idle';
                    this.playerDino.play(idleAnim, true);
                }
            }
        }


        // update the enemy robot pterosaur position (constantly)
        this.enemies3.children.iterate(function (enemy) {
            if (!enemy.body.moves) {
                enemy.setVelocity(0); // bring velocity to 0, ensuring no more movement 
                return; // exit early
            }

            // initially each robo pterosaur enemy will move in the right direction
            let numberOfSteps = 2; // could be set to 10,20,etc. to make the dinosaur move faster

            // x position will get updated in the correct direction each time
            enemy.x += numberOfSteps * enemy.direction;

            // this block handles the first pterosaur 
            if (enemy.tiledID == 27) {
                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 2200) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpterosleft', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 1800) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpterosright', true);

                }
            }
            else if (enemy.tiledID == 80 || enemy.tiledID == 81) {
                // this block will handle the SECOND and THIRD robot pterosaur (in this moon level they are both following same flight pattern)
                if (enemy.x >= 4264) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpterosleft', true);
                }
                else if (enemy.x <= 3800) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpterosright', true);
                }
            }
        });

    }
}
