import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import { touchPowerup, handleSpaceDown, handleSpaceUp, hitBlock, shootFireBalls, isLeftPressed, isRightPressed,
    shootSkeletonMagicOrbs, projectilesHitPlayer
} from './utilFunctions.js';
import { playLoopingMusic } from './utilFunctions.js';


// import the looping music, change the playerDino initialization code, 
// change the controls code, change the update() code sections

export class Level4 extends Scene {
    constructor() {
        super('Level4');
    }

    // KEEP WORKING ON THE CODE THAT WILL GO INTO CREATE METHOD. USE OTHER LEVELS AS REFERENCES.
    
    create() {
        // print test statement - delete later
        console.log('Level4.create');

        // Play background music for this current scene 
        this.bgMusic = playLoopingMusic(this, 'level4_music', 0.6);

        // create tilemap and add tileset imgs to it
        const map4 = this.make.tilemap({ key: 'map4' });


        // in JS, objects are more like dictionaries/hash maps. 
        // in python and c++ they'd be instances of classes but here that is not the case

        // array of objects (tilesets in this case) used in the level
        // args are the name of the tileset in Tiled and then the img name provided in the Boot.js file
        const tilesets = [
            { name: 'RedCarpetTileSet2', img: 'redCarpetFloor' },
            { name: 'grayCastleBackground', img: 'castleGrayWalls'},
            { name: 'HumanKingPainting', img: 'oldPainting' },
            { name: 'CastleWalls', img: 'castleBorderWalls'},
            { name: 'GlassWindowArt', img: 'glassWindows' },
            { name: 'PlatformBlock1tiny', img: 'platformtiny1' }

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
        const paintingLayer = map4.createLayer('oldPainting', [map4.getTileset('HumanKingPainting')], 0, 0);
        const borderWallsLayer = map4.createLayer('castleWalls', [map4.getTileset('CastleWalls')], 0, 0);
        const borderCeilingLayer = map4.createLayer('castleCeiling', [map4.getTileset('CastleWalls')], 0, 0);
        const glassWindowsLayer = map4.createLayer('glassWindow', [map4.getTileset('GlassWindowArt')], 0, 0);
        const platformsLayer = map4.createLayer('platforms', [map4.getTileset('PlatformBlock1tiny')],0,0);

        // enable collision for these specific layers (so the player isnt going through everything like a ghost)
        floorLayer.setCollisionByProperty({ collides: true });
        borderWallsLayer.setCollisionByProperty({ collides: true});
        borderCeilingLayer.setCollisionByProperty({ collides: true });
        platformsLayer.setCollisionByProperty({ collides: true });

        // // load in all animations for all characters here (its important to place  these line before all the characters are created and loaded in)
        createAnimations(this.anims);

        // object layers below will be initialized differently from the tile layers above.
        // these layers contain objects which can be moved around in a different way compared to the tile layer objects which are fixed to certain positions in Tiled

        const kingThroneLayer = map4.getObjectLayer('kingThrone').objects;

        // for each chair object, set origin position 
        kingThroneLayer.forEach(obj => {
            let throne;

            throne = this.add.sprite(obj.x, obj.y, 'castleKingThrone');

            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            throne.setOrigin(0.5);

        });

        // this object layer handles time sprite object layer
        const timePortalLayer = map4.getObjectLayer('timePortal').objects;
        
        // create time portal obj array (although there will only be one time portal in this level)
        // adjust parameters such as collision and scale for the time portal until its just right 
        timePortalLayer.forEach(timePortalObj => {
            this.portal = this.physics.add.sprite(timePortalObj.x, timePortalObj.y, 'timePortal');
            this.portal.setCollideWorldBounds(true);
            this.physics.add.collider(this.portal, floorLayer);


            // to hide or make a sprite look like it's hidden or invisible, set the property visible to false
            this.portal.visible = false;
        });


        // this object layer handles the chairs within the castle level, sprite object layer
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

        // this object layer handles the tables within the castle level, sprite object layer
        const castleTableLayer = map4.getObjectLayer('castleTables').objects;

        // for each table object, set origin position 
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

            // dont have to place the table in a physics group (unless you want the player to be able to stand on the table instead of having it be a background object)
        });


        const torchLayer = map4.getObjectLayer('castleTorches').objects;

        // for each torch light object, set origin position 
        torchLayer.forEach(obj => {
            let torch;


            torch = this.add.sprite(obj.x, obj.y, 'castleTorch');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            torch.setOrigin(0.5);

            torch.play('torchFlameActive', true);

        });


        // emeralds, sapphires, rubies, and gold bar treasures all have their own separate object layers
        const emeraldsLayer = map4.getObjectLayer('emeralds').objects;
        emeraldsLayer.forEach(obj => {
            let emerald;


            emerald = this.add.sprite(obj.x, obj.y, 'emeralds');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            emerald.setOrigin(0.5);
        });

        const sapphiresLayer = map4.getObjectLayer('sapphires').objects;
        sapphiresLayer.forEach(obj => {
            let sapphire;


            sapphire = this.add.sprite(obj.x, obj.y, 'sapphires');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            sapphire.setOrigin(0.5);
        });

        const rubiesLayer = map4.getObjectLayer('rubies').objects;
        rubiesLayer.forEach(obj => {
            let ruby;


            ruby = this.add.sprite(obj.x, obj.y, 'rubies');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            ruby.setOrigin(0.5);
        });

        const goldLayer = map4.getObjectLayer('goldBars').objects;
        goldLayer.forEach(obj => {
            let gold;


            gold = this.add.sprite(obj.x, obj.y, 'goldBars');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            gold.setOrigin(0.5);
        });


        // this object layer handles all the SKELETON KING BOSS sprites
        const skeletonBossLayer = map4.getObjectLayer('skeletonKing').objects;

        // for each enemy in the array, spawn them in using the coordinates of each spawn point marker in the Tiled app
        // , then set properties such as collision, scale, and animation play.
        //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        // tyrano robot npc loop code
        skeletonBossLayer.forEach(enemyObj => {
            // no need for a physics GROUP because the skeleton king is only one enemy, this is different from the robo enemies that were encountered and initialized as groups
            this.skeletonBossEnemy = this.physics.add.sprite(enemyObj.x, enemyObj.y, 'skeletonKingIdle');
            this.skeletonBossEnemy.setCollideWorldBounds(true);
            // scale of the sprite object itself (size of the sprite image)
            //this.skeletonBossEnemy.setScale(0.9, 0.9);

            // custom physics size (the internal size or the pink box you see in the debug mode)
            this.skeletonBossEnemy.setSize(120, 120);

            // turn this off if you want the boss to actually move when hit by a blue fireball from the player 
            this.skeletonBossEnemy.setImmovable(true);
            
            // console.log(`${this.textures.get('skeletonKingRevealed').getSourceImage()}`);

            // the spritename for the object in Tiled
            this.skeletonBossEnemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            this.skeletonBossEnemy.tiledID = enemyObj.id;

            // make the boss able to collide with the platforms and the red floor in the castle level
            this.physics.add.collider(this.skeletonBossEnemy, floorLayer);
            this.physics.add.collider(this.skeletonBossEnemy, platformsLayer);

            // keep the skeleton from falling down by disabling gravity
            this.skeletonBossEnemy.body.allowGravity = false;

            // play first animation here
            this.skeletonBossEnemy.play('KingAppearState', true);

            // (after a certain amount of time has passed) the once event listener and animationcomplete will ensure the skeleton kings idle state plays directly after the king appear anim state has finished
            this.skeletonBossEnemy.once('animationcomplete-KingAppearState', () => {
                this.time.delayedCall(3000, () => {

                    // play the sound effect for when the boss appears for the first time, adjust volume if necessary
                    this.sound.play('boss1IntroSound', {volume: 0.8});

                    this.skeletonBossEnemy.play('KingIdleState', true);
                },[],this);
            });

        });

        // player dino fire breath (obj group) makes up each fire breath that emerges from the blue dino
        this.fireBreathGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // skeleton king attack orb projectiles (obj group) makes up each orb that emerges from the skeleton boss NPC
        this.evilOrbsGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });


        // food powerup object layer from tiled
        const foodsLayer = map4.getObjectLayer('foodItem');
        this.foodsGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // container that has all the objects from the object layer FoodItems in the Tiled app
        foodsLayer.objects.forEach((obj) => {
            const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
            if (obj.properties) {
                obj.properties.forEach(prop => {
                    customProperties[prop.name] = prop.value;
                    console.log(`${prop.name} --- ${prop.value}`);
                    // custom property 1 might be spriteName, customProperty 2 might be something else, etc. presented as a dict/hash map
                })
            }

            let foodObj; // represents the obj (A food pickup) from the Tiled app which will become a physics sprite

            // use the dictionary above to check if the keys in the key-val pairs match with the literal food names below
            switch (customProperties.spritename) {
                case 'pizza':
                    console.log("sprite picked was the pizza food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup');

                    // assign the two custom properties for the game object in phaser3
                    foodObj.isFirstPizza = customProperties.firstPizza;
                    foodObj.isSecondPizza = customProperties.secondPizza;

                    if (foodObj.isFirstPizza) {
                        console.log("this food obj has boolean property firstPizza set to True");
                        console.log("this food obj is the first pizza in the level");
                    }

                    if (foodObj.isSecondPizza) {
                        console.log("this food obj has boolean property secondPizza set to True");
                        console.log("this food obj is the second pizza in the level");
                    }
                    break;
                default:
                    console.log(`UNKNOWN SPRITE NAME: ${customProperties.spriteName}`)
                    return;
            }

            // Adjust the sprite's origin to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center (more appropriate for the food bean but maybe change if using a different food)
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
            currFood.setScale(0.18, 0.18); // change this value around, maybe 0.20 or 0.25, see which one works best for all foods


        });

        // this object layer handles all the blocks that hide food inside them (the food is in a separate layer though)
        const foodBlocksLayer = map4.getObjectLayer('powerupBlock').objects;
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



        const bossSkullIcons = map4.getObjectLayer('skeletonHeadIcon').objects;
        bossSkullIcons.forEach(obj => {
            let icon;
            // setting the scroll factor so that the sprite ignores camera movement (useful for UI icons or health bars)
            icon = this.add.sprite(obj.x, obj.y, 'bossIcon').setScrollFactor(0);
        });

        // group game object is different from a physics group object(physics would allow collision interaction, overlap checks, and other physics behaviors)
        this.hearts = this.add.group(); 
        const heartIcons = map4.getObjectLayer('heartIcons').objects;
        heartIcons.forEach(obj => {
            const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
            if (obj.properties) {
                obj.properties.forEach(prop => {
                    customProperties[prop.name] = prop.value;
                    console.log(`${prop.name} --- ${prop.value}`);
                    // custom property 1 might be spriteName, customProperty 2 might be something else, etc. presented as a dict/hash map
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
  
        // 130 (x pos) puts you at beginning of level
        // 4847 or 4100 (x pos) puts you at end of level
        // 2000 (x pos) right before the first set of spikes
        // 900 x pos puts you in center of screen horizontally
        // 520 y pos puts you in center of screen vertically

        // Players starting coordinates
        // 3295 - middle of level
        let playerStartXPos = 300;
        let playerStartYPos = 520;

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
        As we set the game to be 1000 x 640 then the player won't be able to run outside of this area. 
        It will stop the player from being able to run off the edges of the screen or jump through the top.*/
        this.playerDino.setCollideWorldBounds(true);

        // Set world gravity to 1000 (earth default) for the current level
        this.physics.world.gravity.y = 1000;

        this.playerDino.body.setGravity(0, 0);

        this.playerDino.body.moves = true; // Ensure player movement is enabled when level starts or when level restarts

        this.playerDino.isDead = false; // flag set to false initially, this will become true when the player is hit by enemy or projectiles

        this.isReverting = false; // flag set to false, this will become true  when the player is going from blue form to green form after colliding with enemy projectile

        //Set World Bounds: Define the boundaries of the game world (using the tilemap's width and height).
        this.physics.world.setBounds(0, 0, map4.widthInPixels,map4.heightInPixels);

        //set the bounds of the main camera to the size of the tilemap's  width and height.
        this.cameras.main.setBounds(0, 0, map4.widthInPixels, map4.heightInPixels);

        // make camera follow player
        this.cameras.main.startFollow(this.playerDino);

        console.log(`The height of the player (internal height) ${this.playerDino.displayHeight}`);
        console.log(`The width of the player  (internal width) ${this.playerDino.displayWidth}`);
        console.log(`The x position of the player is ${this.playerDino.x}`);

        // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
        this.playerDino.setSize(28, 50); // original was 263,420 (width and height)

        // add collision between the player and the specific layers that were defined above
        const layersCollidingToPlayer = [floorLayer,borderWallsLayer, borderCeilingLayer, platformsLayer];

        layersCollidingToPlayer.forEach(currentLayer => {
            this.physics.add.collider(this.playerDino, currentLayer);
        });


        // collider between skeleton KING boss MAGIC ORB PROJECTILES and the player t-rex
        // the parameters for the anonymous function must be in the same ORDER as the parameters that get passed into the orbsHitPlayer function.
        this.physics.add.overlap(this.playerDino, this.evilOrbsGroup, (player,orb) => {
            projectilesHitPlayer(this, player, orb);
        }, null, this);


        // collider between the player dino and the FOOD block that will get hit to trigger an item to emerge
        this.powerUpBlockCollider = this.physics.add.collider(this.playerDino, this.blocksFoodGroup, (player, foodBlocksGroup) => {
            hitBlock(this, player, foodBlocksGroup);
        }, null, this);

        // collider between player and food powerups
        this.physics.add.overlap(this.playerDino, this.foodsGroup, (player, food) => {
            touchPowerup(this, player, food);
        }, null, this);

        // collision between fireball and skeleton king
        this.physics.add.collider(this.skeletonBossEnemy, this.fireBreathGroup, this.fireHitsSkeleton,
        null, this);

        // collision between player dino sprite and boss sprite
        this.physics.add.overlap(this.playerDino, this.skeletonBossEnemy, () => {
            this.skeletonKingTouchPlayer();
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

        // for starting conversation with any NPCs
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
            let leftBtn = this.add.text(0, this.scale.height - 130, '(◀)', { fontSize: '80px', fill: '#ffffff' })
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 90), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            leftBtn.on('pointerdown', () => { this.touchInput.left = true; });
            leftBtn.on('pointerup', () => { this.touchInput.left = false; });

            let debugGraphics = this.add.graphics().setScrollFactor(0).setDepth(101);
            debugGraphics.lineStyle(2, 0x00ff00);
            debugGraphics.strokeRect(leftBtn.x, leftBtn.y - 10, 130, 90);

            // Right Button
            let rightBtn = this.add.text(150, this.scale.height - 130, '(▶)', { fontSize: '80px', fill: '#ffffff' })
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 90), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            rightBtn.on('pointerdown', () => { this.touchInput.right = true; });
            rightBtn.on('pointerup', () => { this.touchInput.right = false; });

            let debugGraphics2 = this.add.graphics().setScrollFactor(0).setDepth(101);
            debugGraphics2.lineStyle(2, 0x00ff00);
            debugGraphics2.strokeRect(rightBtn.x, rightBtn.y - 10, 130, 90);

            // Fireball / E Button
            let fireballBtn = this.add.text(this.scale.width - 320, this.scale.height - 200, '(FIRE)', { fontSize: '40px', fill: '#ffffff' })
                .setInteractive(new Phaser.Geom.Rectangle(0, -10, 140, 60), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            fireballBtn.on('pointerdown', () => { this.touchInput.fire = true; });
            fireballBtn.on('pointerup', () => { this.touchInput.fire = false; });

            let debugGraphics3 = this.add.graphics().setScrollFactor(0).setDepth(101);
            debugGraphics3.lineStyle(2, 0x00ff00);
            debugGraphics3.strokeRect(fireballBtn.x, fireballBtn.y - 10, 140, 60);

            // Shift Button
            let shiftBtn = this.add.text(this.scale.width - 320, this.scale.height - 120, '(SHIFT)', { fontSize: '40px', fill: '#ffffff' })
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 160, 70), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            shiftBtn.on('pointerdown', () => { this.touchInput.shift = true; });
            shiftBtn.on('pointerup', () => { this.touchInput.shift = false; });

            let debugGraphics4 = this.add.graphics().setScrollFactor(0).setDepth(101);
            debugGraphics4.lineStyle(2, 0x00ff00);
            debugGraphics4.strokeRect(shiftBtn.x, shiftBtn.y - 10, 160, 70);

            // Jump Button
            let jumpBtn = this.add.text(this.scale.width - 140, this.scale.height - 120, '(JUMP)', { fontSize: '40px', fill: '#ffffff' })
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 70), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            jumpBtn.on('pointerdown', () => handleSpaceDown(this));
            jumpBtn.on('pointerup', () => handleSpaceUp(this));

            let debugGraphics5 = this.add.graphics().setScrollFactor(0).setDepth(101);
            debugGraphics5.lineStyle(2, 0x00ff00);
            debugGraphics5.strokeRect(jumpBtn.x, jumpBtn.y - 10, 130, 70);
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
        this.currentWorldCountText = this.add.text(760, 10, `Level 4`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });

        // keeps the text UI fixed on the screen (object wont scroll with the camera)
        this.currentWorldCountText.setScrollFactor(0);

        // initialize the high score correctly (to prevent undefined from appearing)
        if (this.registry.get('highScore') == undefined) {
            this.highScore = 0;
            this.registry.set('highScore', this.highScore);
        }
        else {
            // the high score integer counter (the number will be whatever the player finished with in level 2, this high score carries over between levels)
            this.highScore = this.registry.get('highScore');
        }

        // high score text being displayed on screen
        this.HighScoreText = this.add.text(10, 10, `High Score\n${this.highScore}`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });

        // keep score text fixed on the screen (ignoring camera movement), this means as the player moves through the level, 
        //the high score text will stay on the top right corner or wherever it was initially placed
        this.HighScoreText.setScrollFactor(0);

        // // flag var that activates when the player and george washington engage in a dialogue but if not talking then it will be set to inactive.
        // this.activeConversation = false;

        // flag var that activates when player has hit the first special block containing food powerup var 
        this.firstBlockHit = false;

        // flag var that activates when player has hit the second special block in the level
        this.secondBlockHit = false;

        // flag var that activates when the player reaches end portal (is in the vicinity of the portal)
        this.playerReachedPortal = false;

        // becomes true when the boss heart meter has depleted
        this.deadBoss = false;

        // fireball related vars, these act as a cooldown timer so the player cannot SPAM fireballs
        this.fireCooldown = 1000; // milliseconds between shots
        this.lastFireTime = 0;

        /*
        after a certain amount of time has passed, continously update the boss enemy's x and y position
        so he can shoot his projectiles from various positions in the stage.
        
        Use time.addEvent to make a repeating/one-shot timed event that runs independent from the update() loop
        
        */
       this.teleportBossEvent = this.time.addEvent({
            delay:5000,
            callback: () => {
                // generate random number from an array to adjust the skeleton boss x and y position after the time above has passed
                // const randomX = Phaser.Math.Between(400, 1700); from a range (old code , delete later)
                const arrayXYPositions = [[400,145], [550,200], [720,300], [1360,300], [1620,180], [1800,120]];
                const randomPosition = Phaser.Utils.Array.GetRandom(arrayXYPositions);

                // console.log(`the value of randomPosition is ${randomPosition}`);

                /* Play disappear anim after 5 second wait then revert back to idle (or attack state) randomly after the disappear state is done
                 since appear and disappear animation states do not repeat (represented by value 0) then this logic works correctly.
                 the idle animation is always repeating (represented by val -1) so attempting to play the idle animation then wait for it to
                finish won't work.
                */
                this.skeletonBossEnemy.play('KingDisappearState', true);

                this.skeletonBossEnemy.once('animationcomplete-KingDisappearState', () =>{

                    this.skeletonBossEnemy.setPosition(randomPosition[0], randomPosition[1]);

                    // skeletons saved position (will change every certain amount of seconds)
                    let skeletonPosition = [this.skeletonBossEnemy.x, this.skeletonBossEnemy.y];

                    // console.log(`skeletons x y position is currently ${skeletonPosition}`);
                    // console.log(`array element 1 x y position is currently ${arrayXYPositions[0]}`);

                    // if skeleton spawns in one of the three LEFT spots then play right facing ATTACK anim
                    // use setFlipX(true or false) to achieve this
                    // if skeleton spawns in one of the three RIGHT spots then play left facing attack anim
                    // the helper function below accomplishes the algorithm above correctly.
                    this.compareSkeletonXYPositions(skeletonPosition, arrayXYPositions)

                
                    // Play attack state animation
                    // console.log("disappear animation finished, now switch to ATTACK anim for skeleton king");
                    shootSkeletonMagicOrbs(this);

                    
                });


            },
            callbackScope: this,
            loop:true
        });
    }


    /**
     * This method handles the collision between the skeleton king and the player.
     */
    skeletonKingTouchPlayer(){
        console.log("Skeleton king touched the player");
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


    /* this function handles comparing the boss character's X and Y position (the first and second elements of an array) to a list of fixed positions to determine
    which animation to play for the skeleton boss character.
    */
    compareSkeletonXYPositions(charCurrentPosition, arrayToCompareTo){
        // check if the skeleton king's current position equals any of the fixed positions on the left side of the boss stage
        // if any of these are false then the skeleton king should be attacking from the right side of the stage instead
        let isEqualLeft1 = charCurrentPosition[0] === arrayToCompareTo[0][0] && charCurrentPosition[1] === arrayToCompareTo[0][1];
        let isEqualLeft2 = charCurrentPosition[0] === arrayToCompareTo[1][0] && charCurrentPosition[1] === arrayToCompareTo[1][1];
        let isEqualLeft3 = charCurrentPosition[0] === arrayToCompareTo[2][0] && charCurrentPosition[1] === arrayToCompareTo[2][1];

        if (isEqualLeft1 || isEqualLeft2 || isEqualLeft3){
            //console.log("SKELETON IS ON THE LEFT SIDE OF THE STAGE SO PLAY KINGATTACKRIGHT STATE");
            this.skeletonBossEnemy.play('KingAttackRight', true);

        }
        else{
            //console.log("SKELETON IS ON THE RIGHT SIDE OF THE STAGE SO PLAY KINGATTACKLEFT STATE");
            this.skeletonBossEnemy.play('KingAttackLeft', true);

        }

    }

    /* This function handles what happens when the fireballs collide with the skeleton boss enemy
    the hearts live counter should go down each time */
    fireHitsSkeleton(skeletonKing, fireball){
        fireball.destroy();
        // reminder
        // phaser groups can only use .iterate() and .getChildren()
        // phaser PHYSICS groups can use .forEach() and .iterate()  and .getChildren()
        
        // play the sound effect for when the boss takes damage, adjust volume if necessary
        this.sound.play('boss1DamageSound', {volume: 0.8});

        // get the group of 'children' or items that form the hearts group 
        const currentHearts = this.hearts.getChildren();
        if (currentHearts.length > 0){
            // destroy whichever heart is currently the last one 
            const lastHeart = currentHearts[currentHearts.length - 1];
            lastHeart.destroy();
        }
 
    }

    update() {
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

        // change the flag var to be true upon the boss having no more heart points
        if (!this.deadBoss && this.hearts.getChildren().length === 0){
            // console.log("Boss is finally dead, flag is becoming true, play the death animation here");

            // stop the boss 'event' where it was teleporting throughout the level to indicate the battle is done
            this.teleportBossEvent.remove();
            this.teleportBossEvent = null;

            // stop the boss from moving any further
            this.skeletonBossEnemy.body.moves = false;

            // interupt the current anim by playing the death anim and when that finishes , 
            // then finally delete the boss sprite obj from the game world.
            this.skeletonBossEnemy.anims.play('KingDie', false);
            // when you're using .anims.play('KingDie', false) , by setting the second arg (ignoreIfPlaying) to true then dont restart the new animation if its already running
            // if its false then it will force the new animation to restart even if it's already playing.
            // the shorter way below will set ignoreIfPlaying to true by default
            // this.skeletonBossEnemy.play('KingDie');

            // after the death anim has finished playing once then trigger the skeleton boss sprite obj to be removed from the scene
            this.skeletonBossEnemy.once(
                Phaser.Animations.Events.ANIMATION_COMPLETE,
                (anim) => {
                    if (anim.key === 'KingDie'){
                        // destroy the boss enemy obj
                        this.skeletonBossEnemy.destroy();

                    }
                }
            );
        

            // show the portal now that the boss has been destroyed
            this.portal.visible = true;
            this.portal.play('portalSwirl', true);

            // change the flag to indicate the boss is defeated (so this if block doesnt run again)
            this.deadBoss = true;
        }

        // when the dead boss flag is true then allow for the portal to give the player to ability to teleport to the next level after 10 seconds and when they've been standing near it
        if (this.deadBoss){
            if ((this.playerDino.x < this.portal.x + 105 && this.playerDino.x > this.portal.x - 105) && (this.playerDino.y < this.portal.y + 300 && this.playerDino.y > this.portal.y - 5)){
                console.log("the player is within the boundaries of the portal!!!\nstarting countdown");

                this.playerReachedPortal = true;
            
                const woosh = this.sound.get('teleporterWooshSound') || this.sound.add('teleporterWooshSound');

                if (!woosh.isPlaying) {
                    woosh.play({ volume: 0.7 });
                }
                
                // after a small delay, send the player to the next level
                this.teleportPlayerNextLvl = this.time.addEvent({
                    delay: 4000,
                    callback: () => {
                        // do a final check for determining whether the player should appear in their blue or green form at the start of the next level
                        // carry over this flag var val into the next level
                        if (this.isTransformed) {
                            this.registry.set('isTransformed', true);
                        }
                        else {
                            this.registry.set('isTransformed', false);
                        }
                        this.scene.start('Level5');

                    },
                    callbackScope: this,
                    loop: false
                });
            }
            else{
                // when the player is not in the vicinity of the portal then reset the flag var
                this.playerReachedPortal = false;
            }
        }   


        //UPDATE THIS BLOCK IN THE OTHER PREVIOUS LEVELS (MODIFIED ON 10/20/26)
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
            // console.log("player .isTransformed is true so fireballs can be shot!");

            const now = this.time.now;

            // Check if E key is down OR touch fire button is being held down
            const isFirePressed = this.keyE.isDown || (this.touchInput && this.touchInput.fire);

            // when blue dino player presses down on a specific key/touch button, release fireballs 
            // cooldown timer is active for fireCooldown (miliseconds between fireball shots) 
            if (isFirePressed && now - this.lastFireTime >= this.fireCooldown) {
                console.log("pressing E key or touch button to shoot fireball!");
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
                        console.log("walking left and hit by enemy...reverting to green form..");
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
                        console.log("walking right and hit by enemy...reverting to green form..");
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


    }
}
