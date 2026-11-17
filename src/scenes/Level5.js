import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import { touchPowerup, handleSpaceDown, handleSpaceUp, hitBlock, touchSpikes, hitEnemy, shootFireBalls, fireHitsEnemy, isLeftPressed, isRightPressed, touchMovingPlatformsHorizontal } from './utilFunctions.js';
import { playLoopingMusic } from './utilFunctions.js';

// already imported the looping music and next I must change the playerDino initialization code, 
// change the controls code, change the update() code sections

export class Level5 extends Scene {
    constructor() {
        super('Level5');
    }

    create() {
        // print test statement - delete later
        console.log('Level5.create');

        // Play background music for this current scene 
        this.bgMusic = playLoopingMusic(this, 'level5_music', 1);
    
        // create tilemap and add tileset imgs to it
        const map5 = this.make.tilemap({ key: 'map5' });

        // Add the image layer from Tiled to the scene 
        let skyBG = this.add.image(0, 0, 'lvl5bg');
        
        // Adjust the position and size of the background img layer if needed 
        skyBG.setPosition(2560, 320);


        // in JS, objects are more like dictionaries/hash maps. 
        // in python and c++ they'd be instances of classes but here that is not the case

        // array of objects (tilesets in this case) used in the level
        // args are the name of the tileset in Tiled and then the img name is the name provided in the Preloader.js file
        const tilesets = [
            { name: 'SandTileSet1', img: 'desertTiles' },
            { name: 'PlatformBlock1tiny', img: 'platformtiny1' },
            { name: 'aircraftRunway', img: 'runwayTiles' }
        ];

        // add each tileset image of the array to the tilemap (which makes up the entirety of the level)
        tilesets.forEach(tileset => {
            map5.addTilesetImage(tileset.name, tileset.img);
        }
        );

        // args for create layer will be the layers name in TILED app followed by the tileset file name, x position, y position
        const desertFloorLayer = map5.createLayer('sandTiles', [map5.getTileset('SandTileSet1')], 0, 0);
        const aircraftRunwayLayer = map5.createLayer('aircraftRunwayRoad', [map5.getTileset('aircraftRunway')], 0, 0);
        const nonMovingPlatformsLayer = map5.createLayer('nonMovingPlatforms', [map5.getTileset('PlatformBlock1tiny')], 0, 0);

        desertFloorLayer.setCollisionByProperty({ collides: true });
        nonMovingPlatformsLayer.setCollisionByProperty({ collides: true });



        // // load in all animations for all spritesheets here (its important to place  these line before all spritesheet objects are loaded in)
        createAnimations(this.anims);

        const bunkerLayer = map5.getObjectLayer('aircraftBunkers').objects;
        bunkerLayer.forEach(obj => {
            let bunker;


            bunker = this.add.sprite(obj.x, obj.y, 'bunkerSprite');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            bunker.setOrigin(0.5);
        });

        const ufoLayer = map5.getObjectLayer('UFO').objects;
        // for each object, assign their sprite texture, set origin position, and play animation if it has one 
        ufoLayer.forEach(obj => {
            let ufo;



            if (obj.properties[0].value === 'UFOBottom') {
                ufo = this.add.sprite(obj.x, obj.y, 'UFOBottom');
                ufo.play('UFOglow', true);
            }
            else if (obj.properties[0].value === 'UFOlegs') {
                ufo = this.add.sprite(obj.x, obj.y, 'UFOLegs');
            }
            else if (obj.properties[0].value === 'UFO2') {
                ufo = this.add.sprite(obj.x, obj.y, 'UFO2');
                ufo.play('UFO2flash', true);
            }
            else if (obj.properties[0].value === 'UFO3') {
                ufo = this.add.sprite(obj.x, obj.y, 'UFO3');
                ufo.play('UFO3flash', true);
            }
            else if (obj.properties[0].value === 'UFO4') {
                ufo = this.add.sprite(obj.x, obj.y, 'UFO4');
                ufo.play('UFO4flash', true);

            }

            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            ufo.setOrigin(0.5);



        });

        const jetLayer = map5.getObjectLayer('jets').objects;
        jetLayer.forEach(obj => {
            let jet;


            jet = this.add.sprite(obj.x, obj.y, 'jetSprite');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            jet.setOrigin(0.5);
        });

        const fenceLayer = map5.getObjectLayer('fences').objects;
        fenceLayer.forEach(obj => {
            let fence;


            fence = this.add.sprite(obj.x, obj.y, 'fenceSprites');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            fence.setOrigin(0.5);
        });



        const postSigns = map5.getObjectLayer('postSigns').objects;
        postSigns.forEach(obj => {
            let signPosted;


            signPosted = this.add.sprite(obj.x, obj.y, 'signSprite');


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            signPosted.setOrigin(0.5);
        });


        // desertFloorLayer.renderDebug(this.add.graphics(), {
        //     tileColor: null,
        //     collidingTileColor: new Phaser.Display.Color(255, 0, 0, 100),
        //     faceColor: new Phaser.Display.Color(0, 255, 0, 255)
        // });
        
        // this object layer handles time sprite object layer
        // const timePortalLayer = map5.getObjectLayer('timePortal');
        // const timePortalObjs = timePortalLayer.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'portal'));
        // this.timePortals = this.physics.add.group({
        //     classType: Phaser.Physics.Arcade.Sprite
        // });


        // food powerup object layer from tiled
        const foodsLayer = map5.getObjectLayer('foodItems');
        this.foodsGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // container that has all the objects from the object layer FoodItems in the Tiled app
        foodsLayer.objects.forEach((obj) => {
            const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
            if (obj.properties){
                obj.properties.forEach(prop => {
                    customProperties[prop.name] = prop.value;
                    console.log(`${prop.name} --- ${prop.value}`);
                    // custom property 1 might be spriteName, customProperty 2 might be something else, etc. presented as a dict/hash map
                })
            }

            let foodObj; // represents the obj (A food pickup) from the Tiled app which will become a physics sprite

            // use the dictionary above to check if the keys in the key-val pairs match with the literal food names below
            switch (customProperties.spritename){
                case 'pizza':
                    console.log("sprite picked was the pizza food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup');
                    
                    // assign the two custom properties for the game object in phaser3
                    foodObj.isFirstPizza = customProperties.firstPizza;
                    foodObj.isSecondPizza = customProperties.secondPizza;

                    if(foodObj.isFirstPizza){
                        console.log("this food obj has boolean property firstPizza set to True");
                        console.log("this food obj is the first pizza in the level");
                    }

                    if (foodObj.isSecondPizza){
                        console.log("this food obj has boolean property secondPizza set to True");
                        console.log("this food obj is the second pizza in the level");
                    }
                    
                    break;
                case 'bean':
                    console.log("sprite picked was the bean food item");  
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup2');
                    break;
                case 'mintIceCream':
                    console.log("sprite picked was the mint ice cream food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup3');
                    break;
                case 'strwbIceCream':
                    console.log("sprite picked was the strawberry ice cream food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup4');
                    break;
                case 'ChVanillaIceCream':
                    console.log("sprite picked was the vanilla ice cream food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup5');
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

        // player dino fire breath (obj group) makes up each fire breath that emerges from the blue dino
        this.fireBreathGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        // actively moving platforms from Tiled
        const platformsObjLayer1= map5.getObjectLayer('platforms1').objects;

        // the physics group that all moving platforms (Type 1) will be added into
        this.platformsGroup1 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // pterosaur robot npc loop code that sets physics properties for each ptero.  
        platformsObjLayer1.forEach(platformObj => {
            // moving platform block
            const platBlock = this.platformsGroup1.create(platformObj.x, platformObj.y, 'upperblocktiles');
            platBlock.setCollideWorldBounds(true);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            platBlock.setSize(50, 50);

            // custom string property 'tiledName' for the platform object in tiled
            platBlock.tiledName = platformObj.properties[0].value;

            // the number id property (built in to every object in the object layer in Tiled)
            platBlock.tiledID = platformObj.id;

            //  note: you can use the platformObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
            // the spritename for the object in Tiled
            // enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            // enemy.tiledID = enemyObj.id; 
            
            /**
            This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
             */
            platBlock.body.allowGravity = false;
            platBlock.body.immovable = true;

            platBlock.customSpeed = 100;
            platBlock.setVelocityX(platBlock.customSpeed); // must set the x velocity for these moving platforms that will be moving left and right (not the x position) 

            // enemy.play('robotpterosright', true);
        });

        // actively moving platforms from Tiled
        const platformsObjLayer2 = map5.getObjectLayer('platforms2').objects;

        // the physics group that all moving platforms (Type 1) will be added into
        this.platformsGroup2 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // pterosaur robot npc loop code that sets physics properties for each ptero.  
        platformsObjLayer2.forEach(platformObj => {
            // moving platform block
            const platBlock = this.platformsGroup2.create(platformObj.x, platformObj.y, 'lowerblocktiles');
            platBlock.setCollideWorldBounds(true);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            platBlock.setSize(50, 50);

            // custom string property 'tiledName' for the platform object in tiled
            platBlock.tiledName = platformObj.properties[0].value;

            // the number id property (built in to every object in the object layer in Tiled)
            platBlock.tiledID = platformObj.id;

            //  note: you can use the platformObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
            // the spritename for the object in Tiled
            // enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            // enemy.tiledID = enemyObj.id; 

            /**
            This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
             */
            platBlock.body.allowGravity = false;
            platBlock.body.immovable = true;

            platBlock.customSpeed = 100;
            platBlock.setVelocityY(platBlock.customSpeed); // must set the x velocity for these moving platforms that will be moving left and right (not the x position) 

            // enemy.play('robotpterosright', true);
        });


        // spike object layer from tiled
        // import the three different type of spike platforms as objects in phaser3
        const spikesLayer = map5.getObjectLayer('spikeObstacles');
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
                spikeObj.name = "spikeSquares"; // giving a custom name to the sprite object will make it easier to retrieve for operations later

            }
            else if (obj.properties[0].value === 'spikeField2') {
                //console.log("sprite picked was the spike field (multiple spikes in a single row) !");
                spikeObj = this.add.sprite(obj.x, obj.y, 'spikes4');
                spikeObj.name = "groundSpikes"; // giving a custom name to the sprite object will make it easier to retrieve for operations later

            }
            else if (obj.properties[0].value === 'spikeField') {
                //console.log("sprite picked was the spike ceiling (multiple spikes upside down) !");
                spikeObj = this.add.sprite(obj.x, obj.y, 'spikes3');
                spikeObj.name = "ceilingSpikes"; // giving a custom name to the sprite object will make it easier to retrieve for operations later

            }

            // Adjust the sprite's origin to match the object's position 
            spikeObj.setOrigin(0);

            // enable physics for each spike obj
            this.physics.add.existing(spikeObj);

            // add each new spike obj to the physics group for collision purposes later!
            this.spikesGroup.add(spikeObj);

        });

        this.spikesGroup.getChildren().forEach((currSpike) => {
            // by enabling physics body for the spikes, they can be affected by collisions
            currSpike.body.enable = true;
            // check that the spikes on the ceiling have their collision boxes adjusted to a custom size
            if (currSpike.name === 'spikeSquares') {
                currSpike.body.setSize(64, 64);
            }
            else if (currSpike.name === 'groundSpikes') {
                currSpike.body.setSize(355, 64);
                currSpike.body.setOffset(0,20);
            }
            else if (currSpike.name === 'ceilingSpikes') {
                currSpike.body.setSize(432, 93);
            }
        });

        const alienNpcObjLayer = map5.getObjectLayer('alienNPC');
        this.alienNPCGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        alienNpcObjLayer.objects.forEach((object) => {
            let alien;

            if (object.properties[0].value === 'alien') {
                alien = this.add.sprite(object.x, object.y, 'UFOAlien');
            }

            // Adjust the object's origin point to match the object's position 
            alien.setOrigin(0.5);

            // created two custom properties for the game object
            // custom property (identifying which specific human npc that the current object is)
            alien.spriteName = object.properties[0].value;

            console.log(`current sprite loading in is ${alien.spriteName}`); // delete these console log debug statements later

            // enable physics for each human item
            this.physics.add.existing(alien);

            // add each new human obj to the physics group for collision purposes later!
            this.alienNPCGroup.add(alien);
        });


        // speech bubble for george washington sprite has its own object layer here (in case there's a need for multiple bubbles or just one)
        const dialogueLayer = map5.getObjectLayer('DialogueClouds');
        // the dialogue speech bubble physics group exists too
        this.dialogueGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true,

        });

        // add the speech cloud object layer from tiled into phaser3 and activate physics properties for it
        dialogueLayer.objects.forEach((tiledCloudObj) => {
            let cloudSprite;
            if (tiledCloudObj.properties[0].value === 'cloud1') {
                cloudSprite = this.add.sprite(tiledCloudObj.x, tiledCloudObj.y, 'lowSpeechBubble');
                console.log("sprite picked was the cloud1 sprite");
            }

            // Adjust the sprite's origin to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center (decide based on which one looks better to you)
            cloudSprite.setOrigin(0.5);

            // created two custom properties for the game object
            // custom property (identifying which specific cloud bubble that the current object is)
            cloudSprite.spriteName = tiledCloudObj.properties[0].value;

            console.log(`CLOUD sprites: current sprite loading in is ${cloudSprite.spriteName}`); // delete these console log debug statements later

            // enable physics for each human item
            this.physics.add.existing(cloudSprite);

            // add each new dialogue cloud obj to the physics group
            this.dialogueGroup.add(cloudSprite);
        })

        // this object layer handles all the blocks that hide food inside them (the food is in a separate layer though)
        const foodBlocksLayer = map5.getObjectLayer('foodBlocks').objects;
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
        let playerStartXPos = 220;
        let playerStartYPos = 26;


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
        this.physics.world.setBounds(0, 0, map5.widthInPixels, map5.heightInPixels);

        //set the bounds of the main camera to the size of the tilemap's  width and height.
        this.cameras.main.setBounds(0, 0, map5.widthInPixels, map5.heightInPixels);

        // make camera follow player
        this.cameras.main.startFollow(this.playerDino);

        console.log(`The height of the player (internal height) ${this.playerDino.displayHeight}`);
        console.log(`The width of the player  (internal width) ${this.playerDino.displayWidth}`);
        console.log(`The x position of the player is ${this.playerDino.x}`);

        // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
        this.playerDino.setSize(28, 50); // original was 263,420 (width and height)

        // add collision between the player and the specific layers that were defined above
        // const layersCollidingToPlayer = [grasslayer,platformsLayer,htpflayer];
        const layersCollidingToPlayer = [desertFloorLayer, nonMovingPlatformsLayer];

        layersCollidingToPlayer.forEach(currentLayer => {
            this.physics.add.collider(this.playerDino, currentLayer);
        });

        // this object layer handles all the ROBOT TYRANOUSAURUS sprites.
        const trexObjectLayer = map5.getObjectLayer('RobotTyranoNPCs');
        // // this var holds an array of all objects in the object layer
        const roboTrexObjects = trexObjectLayer.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'trex'));
        // enemies is a group of physics sprites
        this.enemies = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // for each enemy in the array, spawn them in using the coordinates of each spawn point marker in the Tiled app
        // , then set properties such as collision, scale, and animation play.
        //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        // tyrano robot npc loop code
        roboTrexObjects.forEach(enemyObj => {
            const enemy = this.enemies.create(enemyObj.x, enemyObj.y, 'roboTyrano');
            enemy.setCollideWorldBounds(true);
            // custom scale (for the image)
            enemy.setScale(0.9, 0.9);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(50, 50);

            // the spritename for the object in Tiled
            enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            enemy.tiledID = enemyObj.id;
            this.physics.add.collider(enemy, desertFloorLayer);
            this.physics.add.collider(enemy, spikesLayer);

            enemy.direction = 1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            enemy.play('robotrexwalk', true);
        });



        // this object layer handles all the ROBOT TRICERATOPS sprites .
        const triceraObjectLayer = map5.getObjectLayer('RobotTriceraNPCs');
        const roboTriceraObjects = triceraObjectLayer.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'tcera'));
        this.enemies2 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });


        // triceratops robot npc loop code
        roboTriceraObjects.forEach(enemyObj => {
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
            this.physics.add.collider(enemy, desertFloorLayer);
            this.physics.add.collider(enemy, spikesLayer);
            enemy.direction = -1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            enemy.play('robotricerawalk', true);
        });


        // this object layer handles all the ROBOT TRICERATOPS sprites.
        const pterosaurObjectLayer = map5.getObjectLayer('RobotPterosNPCs');
        const roboPteroObjects = pterosaurObjectLayer.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'pteros'));
        this.enemies3 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite

        });


        // pterosaur robot npc loop code that sets physics properties for each ptero.  
        roboPteroObjects.forEach(enemyObj => {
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
            /**
            This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
             */
            enemy.body.allowGravity = false;
            enemy.play('robotpteroswalk', true);
        });


        // collider between the player dino and the FOOD block that will get hit to trigger an item to emerge
        this.powerUpBlockCollider = this.physics.add.collider(this.playerDino, this.blocksFoodGroup, (player, foodBlocksGroup) => {
            hitBlock(this, player, foodBlocksGroup);
        }, null, this);

        // Add a collider function to handle playerDino and tyrano robot collision
        this.physics.add.overlap(this.playerDino, this.enemies, (player, trex) => {
            hitEnemy(this, player, trex);
        }, null, this);

        // // collider between playerDino and triceratops robots
        this.physics.add.overlap(this.playerDino, this.enemies2, (player, tricera) => {
            hitEnemy(this, player, tricera);
        }, null, this);

        // // collider between playerDino and pterosaur robots
        this.physics.add.overlap(this.playerDino, this.enemies3, (player, ptero) => {
            hitEnemy(this, player, ptero);
        }, null, this);
        
        //collider between player and the spike objects group
        this.physics.add.overlap(this.playerDino, this.spikesGroup, (player, spikes) => {
            touchSpikes(this, player, spikes);
        }, null, this);

        // // collider between player and food powerups
        this.physics.add.overlap(this.playerDino, this.foodsGroup, (player, food) => {
            touchPowerup(this, player, food);
        }, null, this);
        
        // // collider between players FIRE BREATH and trex enemies
        this.physics.add.overlap(this.fireBreathGroup, this.enemies, (fireBreathGroup, trex) => {
            fireHitsEnemy(this, fireBreathGroup, trex);
        }, null, this);

        // // collider between players FIRE BREATH and tricera enemies
        this.physics.add.overlap(this.fireBreathGroup, this.enemies2, (fireBreathGroup, tricera) => {
            fireHitsEnemy(this, fireBreathGroup, tricera);
        }, null, this);

        // // collider between players FIRE BREATH and pterosaur enemies
        this.physics.add.overlap(this.fireBreathGroup, this.enemies3, (fireBreathGroup, pterosaur) => {
            fireHitsEnemy(this, fireBreathGroup, pterosaur);
        }, null, this);
        
        // collider between player and the 1st type of moving platforms 
        this.physics.add.collider(this.playerDino, this.platformsGroup1, (player, platforms) => {
            touchMovingPlatformsHorizontal(this, player, platforms);
        }, null, this);

        // collider between player and the 1st type of moving platforms 
        // don't need to add the callback function (touchMovingPlatforms) as a third arg, leave blank since its working without it.
        this.physics.add.collider(this.playerDino, this.platformsGroup2);
        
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
        this.touchInput = { left: false, right: false, shift: false, fire: false, talk: false };
                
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
                this.touchInput.talk = false;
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

            // Talk Button
            let talkBtn = this.add.text(this.scale.width - 140, this.scale.height - 200, '(TALK)', { fontSize: '40px', fill: '#ffffff' })
                .setInteractive(new Phaser.Geom.Rectangle(0, -10, 130, 60), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            talkBtn.on('pointerdown', () => { this.touchInput.talk = true; });
            talkBtn.on('pointerup', () => { this.touchInput.talk = false; });

            let debugGraphics6 = this.add.graphics().setScrollFactor(0).setDepth(101);
            debugGraphics6.lineStyle(2, 0x00ff00);
            debugGraphics6.strokeRect(talkBtn.x, talkBtn.y - 10, 130, 60);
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
        this.currentWorldCountText = this.add.text(760, 10, `Level 5`, {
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

        // flag var that activates when the player and george washington engage in a dialogue but if not talking then it will be set to inactive.
        this.activeConversation = false;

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

        // counter var that is incremented after the player finished a conversation with the current levels important NPC person.
        // (this is important so the portal doesn't work until this counter is at least 1 indicating the player talked to the NPC at least once to get the coordinates they need)
        this.talkedToImportantNPC = 0;

        // flag to control the movement of the ACTIVE moving platforms
        this.freezeMovingPlatforms = false;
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


        //  no conversations currently occurring between player or any NPC
        if (!this.activeConversation) {
            //console.log("not in active conversation right now.......");
            // I made a group (array) of dialogue speech clouds but in reality only one NPC will be talking (so only one speech cloud currently exists in dialogueGroup)
            // if I decide to add more speech clouds throughout the game then I will modify the group code to accomodate each dialogue cloud separately
            this.dialogueGroup.children.iterate(function (speechCloud) {
                // Start the idle speech (...) animation
                speechCloud.play('upsideDownSpeechIdle', true);


            });
        }


        /* detect if player has gotten within a certain distance of certain npcs (using their x coordinate val),
        when they're close enough then a button prompt will appear that will allow the player to trigger
        a conversation with the NPC. */
        let xPositionAlienNPC = this.alienNPCGroup.getChildren().at(0).x;

        // different branches, the first one is for when player is in the vicinity of the npc
        if ((this.playerDino.x > xPositionAlienNPC - 100) && (this.playerDino.x < xPositionAlienNPC + 100) && (this.playerDino.body.velocity.x === 0 && this.playerDino.body.velocity.y === 0)) {
            console.log("player is near the alien, ready to talk...");
        
            // detect the T key is being pressed down so the conversation between player and NPC can begin
            if (Phaser.Input.Keyboard.JustDown(this.keyT) || this.touchInput.talk) {
                console.log("player has pressed the T key, beginning conversation with the alien npc..");
                
                // freeze all moving platforms by using the flag here
                this.freezeMovingPlatforms = true;

                // stop all platform groups moving motion immediately
                this.platformsGroup1.children.iterate(p => p.setVelocity(0, 0));
                this.platformsGroup2.children.iterate(p => p.setVelocity(0, 0));

                // setting this flag to be active means the speech cloud won't show the small dots on screen anymore 
                this.activeConversation = true;

                // increase this unique counter (by making it 1 then the portal to the next level should work, otherwise while its 0 the portal will not teleport the player to the next level , the player HAS to talk to the important npc at least once to proceed)
                this.talkedToImportantNPC += 1;

                //  a conversation has started with the NPC and player
                console.log("yes you are in active conversation right now.......");

                // quick update: I WILL add more speech clouds so I will create separate code blocks to handle each dialogue cloud separately (depending which NPC the player is talking to)
                // I directly access the dialogue cloud that I want to manipulate (for the corresponding NPC george washington) and trigger the conversation to play
                // if player is talking to a different npc in the game then I willl check their x position and retrieve a different dialogue cloud to play its animation like I did below
                
                console.log(this.dialogueGroup.getChildren().at(0));

                // Start the npc speech dialog animation (when the current loading animation ends)
                this.dialogueGroup.getChildren().at(0).play('alienSpeechPlaying', true);

                // optional: disable player movement and keyboard access until the conversation is finished (to prevent the player from ditching the npc as they're talking)
                this.playerDino.body.moves = false;
                this.input.keyboard.enabled = false;

                // put time delay before resetting conversation
                this.time.delayedCall(20000, () => {
                    // reset the bool flag so the conversation can be triggered again later
                    this.activeConversation = false;

                    // freeze all moving platforms by using the flag here
                    this.freezeMovingPlatforms = false;

                    // restore both platform group's movement
                    this.platformsGroup1.children.iterate(p => {
                        if (p.customSpeed) p.setVelocityX(p.customSpeed);
                    });
                    this.platformsGroup2.children.iterate(p => {
                        if (p.customSpeed) p.setVelocityY(p.customSpeed);
                    });

                    //allow the player to move again, and enable full keyboard for player use again
                    this.playerDino.body.moves = true;
                    this.playerDino.setVelocityX(0);

                    this.input.keyboard.enabled = true;

                    // do a final check for determining whether the player should appear in their blue or green form at the start of the next level
                    // carry over this flag var val into the next level
                    if (this.isTransformed) {
                        this.registry.set('isTransformed', true);
                    }
                    else {
                        this.registry.set('isTransformed', false);
                    }

                    this.scene.start('Level6');
                }, [], this);
            }
        }


        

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
            // console.log("player .isTransformed is true so fireballs can be shot!");

            const now = this.time.now;

            // Check if E key is down OR touch fire button is being held down
            const isFirePressed = this.keyE.isDown || (this.touchInput && this.touchInput.fire);

            console.log("pressing E key or touch button to shoot fireball!");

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
                if (!this.isJumping) {
                    const idleAnim = this.isTransformed ? 'blueIdle' : 'idle';
                    this.playerDino.play(idleAnim, true);
                }
            }
        }    


        // update the enemy robot tyranos position (constantly)
        this.enemies.children.iterate(function (enemy) {
            // added this check to ensure that the enemy will stop moving when necessary
            // such as during collision with player
            if (!enemy.body.moves) {
                enemy.setVelocity(0); // bring velocity to 0, ensuring no more movement 
                return; // exit early
            }

            // initially each robo tyrano enemy will move in the right direction
            let numberOfSteps = 2; // could be set to 10,20,etc. to make the dinosaur move faster

            // x position will get updated in the correct direction each time
            enemy.x += numberOfSteps * enemy.direction;


            if (enemy.tiledID == 87) {
                // this block will handle the FIRST robot tyrano
                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 2990) {
                    enemy.direction = -1;
                    enemy.setFlipX(true);
                    enemy.play('robotrexwalk', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 2760) {
                    enemy.direction = 1;
                    enemy.setFlipX(false);
                    enemy.play('robotrexwalk', true);

                }
                // put Example movement logic here });
            }
        });


        // update the enemy robot triceratops position (constantly)
        this.enemies2.children.iterate(function (enemy) {
            if (!enemy.body.moves) {
                enemy.setVelocity(0); // bring velocity to 0, ensuring no more movement 
                return; // exit early
            }
            // initially each robo tricera enemy will move in the right direction
            let numberOfSteps = 2; // could be set to 10,20,etc. to make the dinosaur move faster

            // x position will get updated in the correct direction each time
            enemy.x += numberOfSteps * enemy.direction;

            if (enemy.tiledID == 86) {
                // this block will handle the FIRST robot triceratops 
                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 1880) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotricerawalk', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 1380) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotricerawalk', true);

                }
            }
        });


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
            if (enemy.tiledID == 82) {

                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 4450) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpteroswalk', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 4150) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpteroswalk', true);

                }
            }
            else if (enemy.tiledID == 83) {
                // this block will handle the SECOND robot pterosaur 
                if (enemy.x >= 4650) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpteroswalk', true);
                }
                else if (enemy.x <= 4400) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpteroswalk', true);
                }
            }
        });

        if (!this.freezeMovingPlatforms){
            // update the first group of platforms constantly (moving them in any given direction)
            this.platformsGroup1.children.iterate(function (platform) {
                // this block handles the first moving platform near the beginning of the level
                if (platform.tiledName == "1") {

                    // when the moving platform block reaches the right boundary then reverse its speed and direction  to the left
                    if (platform.x >= 800) {
                        platform.setVelocityX(-platform.customSpeed);
                    }
                    // when moving platform block reaches the left boundary then reverse its speed and direction to the right
                    else if (platform.x <= 600) {
                        platform.setVelocityX(platform.customSpeed);

                    }
                }
                else if (platform.tiledName == "2") {
                    // the SECOND moving platform block
                    if (platform.x >= 1050) {
                        platform.setVelocityX(-platform.customSpeed);
                    }
                    else if (platform.x <= 850) {
                        platform.setVelocityX(platform.customSpeed);
                    }
                }
                else if (platform.tiledName == "3") {
                    if (platform.x >= 2500) {
                        platform.setVelocityX(-platform.customSpeed);
                    }
                    else if (platform.x <= 2200) {
                        platform.setVelocityX(platform.customSpeed);
                    }
                }
                else if (platform.tiledName == "4") {
                    if (platform.x >= 3990) {
                        platform.setVelocityX(-platform.customSpeed);
                    }
                    else if (platform.x <= 3660) {
                        platform.setVelocityX(platform.customSpeed);
                    }
                }
            });

            // update the second group of platforms constantly (moving them in any given direction)
            this.platformsGroup2.children.iterate((platform) => {
                // this block handles the vertical moving block that goes up between 200 and 520 y coordinates (can be duplicate blocks or just one block)
                if (platform.tiledName == "1") {
                    // when the moving platform block reaches the bottom boundary then reverse its direction to go up
                    if (platform.y >= 520) {
                        platform.setVelocityY(-platform.customSpeed);
                    }
                    // when moving platform block reaches the top boundary then reverse its direction to go down
                    else if (platform.y <= 200) {
                        console.log("reached highest point...going down now");

                        // --- PROXIMITY CHECK ---
                        const playerBottom = this.playerDino.y + this.playerDino.body.height / 2;
                        const platformTop = platform.y - platform.body.height / 2;

                        // this custom algorithm will check the players proximity to the platform block.
                        // the flag is true when the player is directly on top of the block when its reached its highest Y position
                        // A smaller tolerance means the player must be almost perfectly aligned with the platform top.
                        // A larger tolerance gives a little wiggle room for tiny sub‑pixel offsets, rounding differences, or animation shifts
                        const tolerance = 6;
                        const isStandingOnPlatform =
                            Math.abs(playerBottom - platformTop) < tolerance &&
                            this.playerDino.x > platform.x - platform.body.width / 2 &&
                            this.playerDino.x < platform.x + platform.body.width / 2;

                        if (isStandingOnPlatform) {
                            console.log("currently standing on vertical platform at its highest point so STOP PLAYER FROM BOUNCING THIS MOMENT");
                            this.playerDino.body.velocity.y = platform.body.velocity.y;
                        }

                        platform.setVelocityY(platform.customSpeed);
                    }
                }
            });
        }
    

    }
}
