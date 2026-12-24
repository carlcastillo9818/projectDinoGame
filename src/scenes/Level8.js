import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import { touchPowerup, handleSpaceDown, handleSpaceUp, hitBlock, touchSpikes, hitEnemy, shootFireBalls, fireHitsEnemy, isLeftPressed, isRightPressed, projectilesHitPlayer } from './utilFunctions.js';
import { playLoopingMusic } from './utilFunctions.js';

/*
path of final boss fight (code sequence) - keep this as a reference for the boss fight sequence and how it works in the Level8.js file.

startEonamusPhase() -> this.setBossState(INTRO) -> runBossPhaseSequence(clones) -> this.setBossState(CLONE_PHASE) -> spawnClones(extraData is cloneSpawns)  -> this.setBossState(HIDDEN) -> hideBossAndButtons(true) 
setUpColorSwitches() -> process key presses if boss fight phase state machine is set to 'hidden'  -> handleSwitchPress(button) ->  this.setBossState(VISIBLE) -> resetColorSwitches() 
-> this.showBossAndButtons(true) -> !this.correctButtonPressed : when the incorrect button is pressed by the player then setBossState(ELEMENTAL_ATTACK)
-> this.showBossAndButtons(true) -> this.correctButtonPressed : when the correct button is pressed by the player then setBossState(HIDDEN)

-> this.setBossState(ELEMENTAL_ATTACK) -> launchElementalAttackProjectiles() -> after attack duration is over -> this.setBossState(HIDDEN)
*/

export class Level8 extends Scene {
    constructor() {
        super('Level8');
    }

    create() {
        // console.log('Level8.create');

        // Play background music for this current scene 
        this.bgMusic = playLoopingMusic(this, 'level8_music', 0.3);
    
        // create tilemap and add tileset imgs to it
       this.map8 = this.make.tilemap({ key: 'map8' });

        // Add the image layer from Tiled to the scene 
        let labBG = this.add.image(0, 0, 'lvl8bg');
        
        // Change origin of the backgorund image to top-left so (0,0) aligns perfectly
        labBG.setOrigin(0, 0);

        // No zooms, no centerOn math, no Math.min/max needed!
        // The level will naturally fill the browser screen perfectly with crisp pixel art.

        // load in all animations for all spritesheets here
        createAnimations(this.anims);

        // the animated lava tiles are object layers in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const lavaBlocksObjLayer = this.map8.getObjectLayer('lavaBlocks').objects;
        const lavaBlocksObjLayer2 = this.map8.getObjectLayer('lavaBlocks2').objects;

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

            // CRITICAL: Update the physics body to match the (0, 1) visual origin
            // This ensures Phaser aligns the hitboxes and positions correctly
            // lavaBlock.body.updateFromGameObject();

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

        // The second lava blocks group that will be placed in the second half of the level (near the evil scientist npc)
        this.lavaGroup2 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        lavaBlocksObjLayer2.forEach(obj => {
            let lavaBlock = this.lavaGroup2.create(obj.x, obj.y, 'lavaTile');
            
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

        const bridgePlatformsObjLayer = this.map8.getObjectLayer('bridgePlatforms').objects;
        // the physics group that all objects will be added into
        this.bridgeGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        bridgePlatformsObjLayer.forEach(obj => {
            let bridgeBlock = this.bridgeGroup.create(obj.x, obj.y, 'blueStripePlatform');
           
            // check if the platform object has any custom properties in tiled to prevent errors. only one of  them will have a custom property because that is the middle block in the bottom row.
            if (obj.properties && obj.properties.length > 0) {
            
                // assign the correct string identifier for the middle block of the bridge
                // .name is the name of the custom property in Tiled
                // .value is the custom properties' value in Tiled
                switch (obj.properties[0].value) {
                    case 'middle':
                        // console.log(`${obj.id} is the middle block of the bridge platform`);
                        // create a custom property for the bridgeBlock sprite in phaser3 to identify it as the middle block of the bridge platform
                        bridgeBlock.middleBlock = true;
                        break;
                    default:
                        // console.log(`No recognized custom property for bridge block with ID ${obj.id}`);
                }
            }
            // If your bridge is an object/sprite, set its origin to the bottom-left
            bridgeBlock.setOrigin(0, 1);

            // turn off collision on bottom side of the platform so the player can jump up through the platform (think of the platforms in classic 2d mario games)
            bridgeBlock.body.checkCollision.down = false;
            bridgeBlock.body.checkCollision.left = false;
            bridgeBlock.body.checkCollision.right = false;
            bridgeBlock.body.checkCollision.up = true;

        });


        const bridgePlatforms2Layer = this.map8.getObjectLayer('bridgePlatforms2').objects;
        // the physics group that all objects will be added into
        this.bridgeGroup2 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        bridgePlatforms2Layer.forEach(obj => {
            let bridgeBlock = this.bridgeGroup2.create(obj.x, obj.y, 'greenStripePlatform');

            // // check if the platform object has any custom properties in tiled to prevent errors. only one of  them will have a custom property because that is the middle block in the bottom row.
            // if (obj.properties && obj.properties.length > 0) {

            //     // assign the correct string identifier for the middle block of the bridge
            //     // .name is the name of the custom property in Tiled
            //     // .value is the custom properties' value in Tiled
            //     switch (obj.properties[0].value) {
            //         case 'middle':
            //             console.log(`${obj.id} is the middle block of the bridge platform`);
            //             // create a custom property for the bridgeBlock sprite in phaser3 to identify it as the middle block of the bridge platform
            //             bridgeBlock.middleBlock = true;
            //             break;
            //     }
            // }
            // If your bridge is an object/sprite, set its origin to the bottom-left
            bridgeBlock.setOrigin(0, 1);
        });
        // the enemies that roam on the bridge platform within the level (these are the projectiles that will become roaming enemies upon landing on the bridge platform)
        this.robotArmyEnemies = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: true
        });

        // Cannon projectile sprites (robot enemies) to be 'shot out' of the cannons group sprites ---
        this.cannonProjectiles = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: true,
            collideWorldBounds: false
        });

        // the cannon sprites (left and right, two only)
        this.cannonGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        // the sprites are in an object layer in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const cannonLaunchers = this.map8.getObjectLayer('cannons').objects;

        // the fireEvents in the loop will be stored in this array so the cannons can be deactivated later in the updateTimer() function
        this.cannonFireEvents = [];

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
                    cannonAngle = -135;
                    cannonOffsetX = 90;
                    cannonOffsetY = 10;
                    break;
            }
            

            // apply the chosen cannon type and angles to the cannon sprite being created and added to the physics group cannonGroup
            let cannon = this.cannonGroup.create(obj.x, obj.y, cannonType);
            cannon.setDepth(20);   // cannon always in front (frontmost layer in phaser3)
            cannon.setAngle(cannonAngle);
            cannon.setImmovable(true); // make the cannon immovable so it doesn't get knocked back when shooting projectiles
            cannon.body.allowGravity = false; // make the cannon unaffected by gravity so it doesn't fall down
            cannon.body.setOffset(cannonOffsetX, cannonOffsetY); // adjust the position of the physics body away from the screen (to prevent the player from camping on top of the cannons and never getting hit)
            cannon.tiledName = obj.properties[0].value; // custom property from Tiled to identify the cannon (left or right) so that the cannon and projectiles are spawned in correct positions and angles
            cannon.fireDir = (cannon.tiledName === 'leftCannon') ? 1 : -1;
            
            cannon.fireEvent = this.time.addEvent({
                delay: 5000,
                callback: () => this.fireCannon(cannon),
                loop: true
            });


            // store the 'cannon firing' events so we can stop them later in the updateTimer method
            this.cannonFireEvents.push(cannon.fireEvent);
        });


        // --- Collider that handles the projectiles making contact with the bridge blocks ---
        this.physics.add.collider(
            this.cannonProjectiles,
            this.bridgeGroup,
            (proj, platform) => this.activateRoamingEnemy(proj, platform)
        );

        // allow roaming enemies to fall onto lower bridge rows.
        this.physics.add.collider(
            this.robotArmyEnemies,
            this.bridgeGroup,
            (enemy, platform) => this.landEnemyOnLowerRow(enemy, platform),
            (enemy, platform) => this.canEnemyLandOnPlatform(enemy, platform),
            this
        );

        // The lookup table which will be useful to indicate which direction the default spritesheets are facing (left -1 or right 1) 
        this.dinoDefaultFacing = {
            robotrexwalk: 1,
            robotpteroswalk: -1,
            robotricerawalk: -1
        };
        // food powerup object layer from tiled
        const foodsLayer = this.map8.getObjectLayer('foodItems');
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
                    // console.log(`${prop.name} --- ${prop.value}`);
                    // custom property 1 might be spriteName, customProperty 2 might be something else, etc. presented as a dict/hash map
                })
            }

            let foodObj; // represents the obj (A food pickup) from the Tiled app which will become a physics sprite

            // use the dictionary above to check if the keys in the key-val pairs match with the literal food names below
            switch (customProperties.spritename){
                case 'pizza':
                    // console.log("sprite picked was the pizza food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup');
                    
                    // assign the two custom properties for the game object in phaser3
                    foodObj.isFirstPizza = customProperties.firstPizza;
                    foodObj.isSecondPizza = customProperties.secondPizza;

                    if(foodObj.isFirstPizza){
                        // console.log("this food obj has boolean property firstPizza set to True");
                        // console.log("this food obj is the first pizza in the level");
                    }

                    if (foodObj.isSecondPizza){
                        // console.log("this food obj has boolean property secondPizza set to True");
                        // console.log("this food obj is the second pizza in the level");
                    }
                    
                    break;
                case 'bean':
                    // console.log("sprite picked was the bean food item");  
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup2');
                    break;
                case 'mintIceCream':
                    // console.log("sprite picked was the mint ice cream food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup3');
                    break;
                case 'strwbIceCream':
                    // console.log("sprite picked was the strawberry ice cream food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup4');
                    break;
                case 'ChVanillaIceCream':
                    // console.log("sprite picked was the vanilla ice cream food item");
                    foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup5');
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

        // player dino fire breath (obj group) makes up each fire breath that emerges from the blue dino
        this.fireBreathGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });


        // this object layer handles all the blocks that hide food inside them (the food is in a separate layer though)
        const foodBlocksLayer = this.map8.getObjectLayer('foodBlocks').objects;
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

        // the sprites are in an object layer in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const blackPipesObjects = this.map8.getObjectLayer('pipes').objects;

        // Create a regular display group (non-physics group) for black pipes
        this.blackPipes = this.add.group();

        blackPipesObjects.forEach(obj => {
            // Use this.add.sprite instead of a physics group
            let blackPipeSprite = this.add.sprite(obj.x, obj.y, 'blackPipe');

            // Set origin to match Tiled
            blackPipeSprite.setOrigin(0, 1);

            // Apply stretched width and height from Tiled if present
            if (obj.width) blackPipeSprite.displayWidth = obj.width;
            if (obj.height) blackPipeSprite.displayHeight = obj.height;
            
            // Set rotation (from Tiled)
            if (obj.rotation) {
                blackPipeSprite.setAngle(obj.rotation);
            }

            // Add to your regular group (useful for depth sorting, visibility, etc.)
            this.blackPipes.add(blackPipeSprite);
        });



        
        // the sprites are in an object layer in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const colorSwitches = this.map8.filterObjects('colorSwitches', obj => true);

        // the group of colorful buttons for the player to press.
        this.switchGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        colorSwitches.forEach(obj => {
            let buttonSwitchSprite; // the var that holds the sprite for the button switch
            let keyCode; // the var that contains the specific key on the keyboard that is tied to each color
            
            // assign the correct color val for the switch button var using the Tiled objects custom NAME property  
            switch (obj.name) {
                case 'red':
                    // apply the correct sprite and add each object to the physics group 
                    buttonSwitchSprite = this.switchGroup.create(obj.x, obj.y,'red');    
                    keyCode = Phaser.Input.Keyboard.KeyCodes.R; // red is mapped to the R key
                    break;
                case 'orange':
                    buttonSwitchSprite = this.switchGroup.create(obj.x, obj.y, 'orange');    
                    keyCode = Phaser.Input.Keyboard.KeyCodes.O; // orange is mapped to the O key
                    break;
                case 'purple':
                    buttonSwitchSprite = this.switchGroup.create(obj.x, obj.y, 'purple');    
                    keyCode = Phaser.Input.Keyboard.KeyCodes.P; // purple is mapped to the P key
                    break;
                case 'yellow':
                    buttonSwitchSprite = this.switchGroup.create(obj.x, obj.y, 'yellow');    
                    keyCode = Phaser.Input.Keyboard.KeyCodes.Y; // yellow is mapped to the Y key
                    break;
                default:
                    // console.log(`unrecognized object name ${obj.name} for color switch button in Tiled`);
                    return;
            }


            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            buttonSwitchSprite.setOrigin(0,1);

            // Store custom data on the sprite for easy identification later
            buttonSwitchSprite.setData('color', obj.name);
            buttonSwitchSprite.setData('isPressed', false);
            buttonSwitchSprite.setData('keyCode', keyCode); // Save the key code here

        });


        // flag var that indicates whether the boss is active or not, this will be used to determine if the boss is still alive or if the player has defeated the boss and can move on to the credits.
        this.currentBossState = "INACTIVE";

        this.correctButtonPressed = false; // flag var that indicates if the player pressed the correct button for the boss fight sequence

        // Define the X boundary ranges for each colored room
        this.roomBoundaries = [
            { color: 'red', minX: 32, maxX: 192 },
            { color: 'yellow', minX: 280, maxX: 450 },
            { color: 'purple', minX: 540, maxX: 710 },
            { color: 'orange', minX: 790, maxX: 970 }
        ];


        // Initialize button key listeners ONCE, now that switchGroup is populated:
        this.setUpColorSwitches();



        
        // the sprites are in an object layer in Tiled so import the objects contained within each object layer below.
        // the object layer names from tiled must be included as the first arg before .objects 
        const labRoomsObjectLayer = this.map8.getObjectLayer('labRooms').objects;

        // the group of colorful lab rooms
        this.labRooms = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC  objects in this group
            immovable: true
        });

        labRoomsObjectLayer.forEach(obj => {
            let roomColorType; // the var that holds the string name of the room color type to be used for the sprite img key.
            // assign the correct string values for the cannon vars using the Tiled objects custom property (properties[0].value) then based on that string, assign the correct angle num value
            switch (obj.properties[0].value) {
                case 'red':
                    roomColorType = "redRoom";
                    break;
                case 'orange':
                    roomColorType = "orangeRoom";
                    break;
                case 'purple':
                    roomColorType = "purpleRoom";
                    break;
                case 'yellow':
                    roomColorType = "yellowRoom";
                    break;
            }


            // apply the correct room color sprite and add each object to the physics group 
            let labRoomSprite = this.labRooms.create(obj.x, obj.y, roomColorType);
            // Adjust the sprite's origin POSITION to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center
            labRoomSprite.setOrigin(0,1);

            labRoomSprite.tiledName = obj.properties[0].value; // custom property from Tiled to identify the room effect (left or right) so that the room effect and projectiles are spawned in correct positions and angles

        });


        // The four elemental effects are projectiles for this level , stored as object layer in Tiled and being imported here
        const elementEffects = this.map8.getObjectLayer('elementEffects')?.objects || [];

        // Create dynamic physics group for projectiles (they will be moving around)
        this.bossProjectiles = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: false
        });

        // Extract and parse spawn point metadata from Tiled objects
        this.projectileSpawnPoints = elementEffects.map(obj => {
            let elementSpriteImg = 'poisonRoomEffect';
            let elementPlayAnim = 'poisonEffectPlay';

            // Safely look up Tiled custom property
            const typeProp = obj.properties?.find(p => p.name === 'element')
                || obj.properties?.[0];
            const elementType = typeProp ? typeProp.value : 'poison';

            switch (elementType) {
                case 'poison':
                    elementSpriteImg = 'poisonRoomEffect';
                    elementPlayAnim = 'poisonEffectPlay';
                    break;
                case 'ice':
                    elementSpriteImg = 'iceRoomEffect';
                    elementPlayAnim = 'iceEffectPlay';
                    break;
                case 'fire':
                    elementSpriteImg = 'fireRoomEffect';
                    elementPlayAnim = 'fireEffectPlay';
                    break;
                case 'electricity':
                    elementSpriteImg = 'electricityRoomEffect';
                    elementPlayAnim = 'electricEffectPlay';
                    break;
            }

            return {
                // returning each elemental effect's spawn point coordinates (x , y), the sprite image, animation, and what type of elemental effect.
                x: obj.x + (obj.width ? obj.width / 2 : 0),
                y: obj.y + (obj.height ? obj.height / 2 : 0),
                spriteImg: elementSpriteImg,
                animKey: elementPlayAnim,
                elementType: elementType
            };
        });


        // this group holds the boss  icon that represents the face of the boss next to the boss' health hearts.
        const bossSkullIcons = this.map8.getObjectLayer('eonHeadIcon').objects;
        bossSkullIcons.forEach(obj => {
            let icon;
            // setting the scroll factor so that the sprite ignores camera movement (useful for UI icons or health bars)
            icon = this.add.sprite(obj.x, obj.y, 'bossIcon3');
        });

        // group game object is different from a physics group object(physics would allow collision interaction, overlap checks, and other physics behaviors)
        this.hearts = this.add.group();
        const heartIcons = this.map8.getObjectLayer('heartIcons').objects;
        heartIcons.forEach(obj => {
            const customProperties = {} // dictionary (map) with key-values for the object properties to be accessed more clearly
            if (obj.properties) {
                obj.properties.forEach(prop => {
                    customProperties[prop.name] = prop.value;
                    // console.log(`${prop.name} --- ${prop.value}`);
                    // custom property 1 might be spriteName, customProperty 2 might be something else, etc. presented as a dict/hash map
                })
            }

            let heart;
            heart = this.add.sprite(obj.x, obj.y, 'heartIcon');
            heart.setScale(0.9,0.9);
            // assign the heart number property as the current unique num for the sprite obj 
            // this will allow each heart to have their own number which can be used to quickly remove them in order later
            heart.currentNum = customProperties.heartNum;

            // console.log(`hearts current num is ${heart.currentNum}`);

            this.hearts.add(heart);
        });

        
        //This group is the buttons (non player interactive) that the boss will be pressing to make it look like he's busy operating and controlling the type of elemental attacks that will launch at the player like projectiles.
        this.bossButtons = this.add.group();
        const bossButtonsGroup = this.map8.getObjectLayer('bossButtons').objects;
        bossButtonsGroup.forEach(obj => {
            // Extract the custom property from Tiled's properties array
            let buttonType;
            if (obj.properties) {
                const typeProp = obj.properties.find(p => p.name === 'buttonType');
                if (typeProp) {
                    buttonType = typeProp.value; // 'OrangeRed' or 'PurpleYellow'
                }
            }

            // Map the property value to your spritesheet frame indices
            let frameIndex = 0;
            if (buttonType === 'PurpleYellow') {
                frameIndex = 1; // Second frame in spritesheet
            } else if (buttonType === 'OrangeRed') {
                frameIndex = 0; // First frame in spritesheet
            }

            let wallButton;
            wallButton = this.add.sprite(obj.x, obj.y, 'wallButtons', frameIndex);

            // IMMEDIATELY set origin to Bottom-Left (0, 1) to match Tiled Tile Objects
            wallButton.setOrigin(0, 1);

            // Apply display dimensions if resized in Tiled
            if (obj.width) wallButton.displayWidth = obj.width;
            if (obj.height) wallButton.displayHeight = obj.height;
            
            // Apply rotation (if rotated in Tiled)
            if (obj.rotation) {
                wallButton.setAngle(obj.rotation);
            }

            // Save property for gameplay use
            wallButton.setData('buttonType', buttonType);
            this.bossButtons.add(wallButton);
        });


        // this object layer handles time sprite object layer
        const timePortalLayer = this.map8.getObjectLayer('timePortal').objects;

        // create time portal obj array (although there will only be one time portal in this level)
        // adjust parameters such as collision and scale for the time portal until its just right 
        timePortalLayer.forEach(timePortalObj => {
            this.portal = this.physics.add.sprite(timePortalObj.x, timePortalObj.y, 'timePortal');
            this.portal.setCollideWorldBounds(true);
            this.portal.setScale(0.75, 0.75);
            this.physics.add.collider(this.portal, this.bridgeGroup2);


            // to hide or make a sprite look like it's hidden or invisible, set the property visible to false
            this.portal.visible = false;
        });


        this.isTransformed = this.registry.get('isTransformed'); // check if the player dino is already transformed from the previous level

        // console.log("this.isTransformed is " + this.isTransformed);
        let playerStartXPos = 500;
        let playerStartYPos = 100;

        // keep the blue form for the player dino from the end of the previous level (and keep its physics size intact)
        if (this.isTransformed) {
            this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoBlueStandStill');
            this.playerDino.setSize(50, 70); // original was 263,420 (width and height), I adjusted the physics size to account for the bigger dino size
        }
        else {
            // initialize player dino in the current level as its green form
            this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoStandStill');
            // setSize - Sets the internal size of this Game Object, as used for frame or physics body creation. (not the sprite image size)
            this.playerDino.setSize(28, 50); // original was 263,420 (width and height)
        }

        // Lock the camera bounds directly to your game screen size (using the map width pixels for perfect size fit, height remains at a fixed value but will be changed later in update method)
        this.cameras.main.setBounds(0, 0, this.map8.widthInPixels, 640);

        // updated the camera to follow the player , this way the phase 1 and phase 2 of the final level can both take place in the same Tiled map file instead of having to make two separate level files again
        this.cameras.main.startFollow(this.playerDino);

        // flag var that indicates the camera is unlocked (when going from the top row of the level to the bottom row for phase 2)
        this.cameraUnlocked = false;

        /* The sprite is then set to collide with the world bounds. The bounds, by default, are on the outside of the game dimensions.
        As we set the game to be 1000 x 640 then the player won't be able to run outside of this area. 
        It will stop the player from being able to run off the edges of the screen or jump through the top.*/
        this.playerDino.setCollideWorldBounds(true);

        // Make world gravity like the moon gravity - remember to reset this to 1000 (earth default) for the final level (lava level)
        this.physics.world.gravity.y = 1000;

        this.playerDino.body.setGravity(0, 0);

        this.playerDino.body.moves = true; // Ensure player movement is enabled when level starts or when level restarts

        this.playerDino.isDead = false; // flag set to false initially, this will become true when the player is hit by enemy or projectiles

        this.isReverting = false; // flag set to false, this will become true  when the player is going from blue form to green form after colliding with enemy projectile

        //Set World Bounds: Define the boundaries of the game world (using the tilemap's width and height).
        this.physics.world.setBounds(0, 0, this.map8.widthInPixels, this.map8.heightInPixels);
        
        

        // console.log(`The height of the player (internal height) ${this.playerDino.displayHeight}`);
        // console.log(`The width of the player  (internal width) ${this.playerDino.displayWidth}`);
        // console.log(`The x position of the player is ${this.playerDino.x}`);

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


        // Projectile overlap setup (Ensure this happens AFTER this.playerDino is created!)
        this.physics.add.overlap(
            this.playerDino,
            this.bossProjectiles,
            (player, projectile) => projectilesHitPlayer(this, player, projectile),
            null,
            this
        );

        // collider between player and food powerups
        this.physics.add.overlap(this.playerDino, this.foodsGroup, (player, food) => {
            touchPowerup(this, player, food);
        }, null, this);
        
        
        // collider between players ATOMIC FIRE BREATH and  enemy robots
        this.physics.add.overlap(this.fireBreathGroup, this.robotArmyEnemies, (fireBreathGroup, robotEnemy) => {
            fireHitsEnemy(this, fireBreathGroup, robotEnemy);
        }, null, this);


        // collider to handle any player character with enemy robot collisions
        this.physics.add.overlap(this.playerDino, this.robotArmyEnemies, (player, robotEnemy) => {
            hitEnemy(this, player, robotEnemy);
        }, null, this);

        this.physics.add.overlap(this.playerDino, this.lavaGroup, () => {
            this.touchLava();
        }, null, this);

        this.physics.add.overlap(this.playerDino, this.lavaGroup2, () => {
            this.touchLava();
        }, null, this);


        // flag to indicate the timer is gone
        this.timerDestroyed = false;

        this.physics.add.collider(this.playerDino, this.bridgeGroup2, (player, platform) => {
            if (!this.timerDestroyed){
                this.timerDestroyed = true;
                this.hideTimer(this);
            }
        }, null, this);

        // Set up overlap check ONCE for the time portal 
        this.physics.add.overlap(this.playerDino, this.portal, this.enterPortal, null, this);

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
        this.touchInput = { left: false, right: false, shift: false, fire: false, redSwitchTouch: false, orangeSwitchTouch: false, purpleSwitchTouch: false, yellowSwitchTouch: false };
        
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
                this.touchInput.redSwitchTouch = false;
                this.touchInput.orangeSwitchTouch = false;
                this.touchInput.purpleSwitchTouch = false;
                this.touchInput.yellowSwitchTouch = false;
            }
        });


        // --- Check if the user is on a mobile / tablet device 
        // This detects touch devices cleanly without changing desktop (or laptop) gameplay
        const isMobile = this.sys.game.device.os.android || this.sys.game.device.os.iOS || this.sys.game.device.input.touch;
        // Store the color switch controls so they can be shown when the boss fight begins.
        this.colorSwitchTouchButtons = [];

        if (isMobile) {
            // Left Button
            let leftBtn = this.add.text(0, this.scale.height - 130, '(◀)', { fontFamily: 'PressStart2P-Regular', fontSize: '50px', fill: '#ffffff', stroke:'#000000',strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 90), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            leftBtn.on('pointerdown', () => { this.touchInput.left = true; });
            leftBtn.on('pointerup', () => { this.touchInput.left = false; });

            // Right Button
            let rightBtn = this.add.text(150, this.scale.height - 130, '(▶)', { fontFamily: 'PressStart2P-Regular', fontSize: '50px', fill: '#ffffff', stroke:'#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 90), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            rightBtn.on('pointerdown', () => { this.touchInput.right = true; });
            rightBtn.on('pointerup', () => { this.touchInput.right = false; });

            // Fireball / E Button
            this.fireballBtn = this.add.text(this.scale.width - 320, this.scale.height - 200, '(FIRE)', {fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, -10, 140, 60), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            this.fireballBtn.on('pointerdown', () => { this.touchInput.fire = true; });
            this.fireballBtn.on('pointerup', () => { this.touchInput.fire = false; });

            // Shift Button
            let shiftBtn = this.add.text(this.scale.width - 320, this.scale.height - 120, '(SHIFT)', {fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 160, 70), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);
                
            shiftBtn.on('pointerdown', () => { this.touchInput.shift = true; });
            shiftBtn.on('pointerup', () => { this.touchInput.shift = false; });

            // Jump Button
            let jumpBtn = this.add.text(this.scale.width - 140, this.scale.height - 120, '(JUMP)', {fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6})
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 70), Phaser.Geom.Rectangle.Contains)
                .setScrollFactor(0)
                .setDepth(100);

            jumpBtn.on('pointerdown', () => handleSpaceDown(this));
            jumpBtn.on('pointerup', () => handleSpaceUp(this));

            // Position the four color switch controls in a 2x2 grid above the shift and jump buttons.
            const switchTouchButtonPositions = [
                { color: 'red', x: this.scale.width - 320, y: this.scale.height - 280 },
                { color: 'orange', x: this.scale.width - 160, y: this.scale.height - 280 },
                { color: 'purple', x: this.scale.width - 320, y: this.scale.height - 200 },
                { color: 'yellow', x: this.scale.width - 160, y: this.scale.height - 200 }
            ];

            switchTouchButtonPositions.forEach(({ color, x, y }) => {
                const switchTouchButton = this.add.text(
                    x,
                    y,
                    `(${color.toUpperCase()})`,
                    { fontFamily: 'PressStart2P-Regular', fontSize: '20px', fill: '#ffffff', stroke:'#000000',strokeThickness: 6})
                    .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 60), Phaser.Geom.Rectangle.Contains)
                    .setScrollFactor(0)
                    .setDepth(100)
                    .setVisible(false)
                    .disableInteractive();

                this[`${color}SwitchTouchButton`] = switchTouchButton;
                this.colorSwitchTouchButtons.push(switchTouchButton);

                switchTouchButton.on('pointerdown', (pointer) => {
                    this.touchInput[`${color}SwitchTouch`] = true;
                    const colorSwitch = this.switchGroup.getChildren()
                        .find(button => button.getData('color') === color);
                    colorSwitch?.triggerSwitch(pointer);
                });
                switchTouchButton.on('pointerup', () => {
                    this.touchInput[`${color}SwitchTouch`] = false;
                });
            });

        }

        // essential flag vars that handle different conditions relating to jumping, transformation of the player dino,  key input duration, text dialogue
        this.spaceDownTime = 0; // To track spacebar press duration 
        this.isJumping = false; // To check if the player is currently jumping
        this.maxJumpDuration = 500; // Maximum jump duration in milliseconds
        this.invincibleDinoState = false; // becomes true (active) when player dino gets hit by an enemy while the player dino is in their blue form, it will allow for the player to be invincible against any sort of damage from enemies (for a limited amount of time then resets to false). 

        // used to track if the player rex dino is in the middle of their 'evolveDino' transform animation 
        this.isEvolving = false;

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

        // IN-GAME COUNTDOWN TIMER -  Starting time in seconds (example: 1 minute)
        this.timeLeft = 60;

        // Flag var used to track whether the timer and enemy conditions have opened the middle bridge.
        this.middleBridgeOpened = false;

        // Add text to screen (for countdown timer)
        this.timerText = this.add.text(450, 20, "01:00", {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });

        // keep timer text fixed on the screen (ignoring camera movement)
        this.timerText.setScrollFactor(0);


        // The countdown timer features an event that calls a function that updates the timer text to change every second
        this.finalCountdown = this.time.addEvent({
            delay: 1000,
            callback: this.updateTimer,
            callbackScope: this,
            loop: true
        });

        // Define boss 'final' arena entrance zone, this is the part of the level that the player will land on and then it will cause the dialog box of the final boss Eonamus to trigger and start.
        // (adjust X, Y, Width, Height to fit the arena drop)
        // 1. Position the zone based on your arena's actual X position (or cover the full width of the arena)
        const arenaCenterX = 450; // Change this to the X coordinate of your arena center
        const arenaEntranceY = 1000; // The Y coordinate where the drop happens

        const triggerZone = this.add.zone(arenaCenterX, arenaEntranceY, 500, 50);
        this.physics.add.existing(triggerZone, true); // Create a static physics body for the zone

        // Add overlap check for when the player steps in the arena entrance zone (where the evil scientist Eonamus appears with his clones)
        this.bossTriggered = false;

        this.physics.add.overlap(this.playerDino, triggerZone, () => {
            if (!this.playerDino.isDead && this.timerDestroyed && !this.bossTriggered) {
                this.bossTriggered = true;

                // make boss, clones, and speech box all visibile when the player enters the trigger zone
                this.startEonamusPhase();

                // trigger zone is no longer needed after the speech is over
                triggerZone.destroy();
            }
        }, null, this);
    }

    // this function will handle the collision between the player and the lava blocks (player will die when touching the lava regardless of blue or green form)
    touchLava(){
        // console.log("player collided with a set of lava blocks somewhere in the level");
    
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
    
                this.time.delayedCall(200, () => {
                    this.playerDino.isDead = false;
    
                    // during delay...the scene restarts, 
                    // and then the player can be moved once again with keyboard controls
                    this.scene.restart();
                    this.input.keyboard.enabled = true
                });
    
            }
        }
    }


    // This function will allow the next scene to trigger after the player has entered the boundaries of the portal sprite (after boss is defeated)
    enterPortal(player, portal) {

        // SAFEGUARD: Check if the boss object exists and is still active, and also check that the player is not dead before allowing the portal to be entered
        if (this.eonamusBoss && this.eonamusBoss.active) {
            // console.log("Portal is locked! You must defeat the boss first.");
            return;
        }
        else{
            if (this.playerDino.isDead) {
                // console.log("Player is dead! Cannot enter the portal.");
                return;
            }
            // Disable physics body so it doesn't trigger multiple times
            if (portal && portal.body) {
                portal.body.enable = false;
            }

            this.playerReachedPortal = true;
            
            const woosh = this.sound.get('teleporterWooshSound') || this.sound.add('teleporterWooshSound');

            if (!woosh.isPlaying) {
                woosh.play({ volume: 0.7 });
            }
            

            const teleportAnim = this.isTransformed ? 'teleportDino2' : 'teleportDino1';
            if (this.playerDino.anims.currentAnim?.key !== teleportAnim) {
                this.playerDino.play(teleportAnim, true);

            }

            // optional: disable player movement and keyboard access until the conversation is finished (to prevent the player from ditching the npc as they're talking)
            this.playerDino.body.moves = false;
            this.input.keyboard.enabled = false;

            this.time.delayedCall(4000, () => {
                // Start the next scene
                this.scene.start('Epilogue');
            }, null, this);
        }

    }

    // This function causes the boss physics group of sprites to all be destroyed and the player will have access to a final portal that moves them on to the epilogue and credits scene.
    endBossFight(){
        // console.log("the boss fight is over, the player has defeated the evil scientist Eonamus and his clones, calling endBossFight() function");

        if (this.eonamusGroup) {
            // storing the sprite group children in an array so we can filter out the clones and the main boss separately
            const allSprites = this.eonamusGroup.getChildren();

            // Separate clones and the main boss
            const clones = allSprites.filter(sprite => sprite.isClone);
            const mainBoss = allSprites.find(sprite => !sprite.isClone);

            const staggerDelay = 3000; // Delay between each deletion (3 seconds)

            // Destroy clones one by one
            clones.forEach((clone, index) => {
                this.time.delayedCall(index * staggerDelay, () => {
                    if (clone.active) {
                        clone.destroy();
                    }
                }, null, this);
            });

            // Delete main boss  LAST (after all clones finish)
            if (mainBoss) {
                const totalCloneTime = clones.length * staggerDelay;

                this.time.delayedCall(totalCloneTime, () => {
                    if (mainBoss.active) {
                        mainBoss.play('eonamusDeath');

                        this.time.delayedCall(500, () => {
                            this.sound.play('boss3Dmg1Sound', { volume: 0.7 });
                        }, null, this);

                        this.time.delayedCall(500, () => {
                            this.sound.play('boss3Dmg2Sound', { volume: 0.7 });
                        }, null, this);
                        
                        this.time.delayedCall(500, () => {
                            this.sound.play('boss3Dmg3Sound', { volume: 0.7 });
                        }, null, this);
                        
                        this.time.delayedCall(500, () => {
                            this.sound.play('boss3Dmg4Sound', { volume: 0.7 });
                        }, null, this);
                        
                        // destroy the main boss after its death animation finishes:
                        mainBoss.once('animationcomplete-eonamusDeath', () => {
                            mainBoss.destroy();
                            this.labRooms.clear(true, true); // destroy all the lab rooms after the boss is defeated
                            this.bossButtons.clear(true,true); // also destroying the buttons within each room that the boss and his clones were using to shoot projectiles
                            this.blackPipes.clear(true,true); // also destroying the black pipes that were in the lab rooms

                            // show the portal now that the boss has been destroyed
                            this.portal.visible = true;
                            this.portal.body.enable = true; // player can overlap with the portal
                                
                            this.portal.play('portalSwirl', true);
                        });
                    }
                }, null, this);
            }
        }

        // play the final animation sequence in which the player dino rex is reunited with his family as well as showing other animals that were trapped in the lab cages being let out.
        // this.scene.start('EpilogueScene');
    }

    // This function checks for the boss (not the clones) x position and which x range its falling into.
    getRealBossRoomColor() {
        // Find the actual boss in the group (not a clone)
        const realBoss = this.eonamusGroup.getChildren().find(sprite => !sprite.isClone);
        if (!realBoss) return null;

        // Check which X range the real boss currently sits in
        // example: if the x position falls within the minX and maxX of the red colored room then the boss is in the red room
        const match = this.roomBoundaries.find(room => realBoss.x >= room.minX && realBoss.x < room.maxX);

        // console.log("the boss is hiding in the " + (match ? match.color : "unknown") + " room");
        return match ? match.color : null;
        }

    /**
     * This function randomizes the X positions of the boss and his clone sprites that are in a group.
     */
    shuffleGroupXPositions(group) {
        const children = group.getChildren();
        if (children.length <= 1) return;

        // 1. Collect all current X positions into an array
        const xPositions = children.map(child => child.x);

        // 2. Shuffle the array using the Fisher-Yates algorithm
        for (let i = xPositions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [xPositions[i], xPositions[j]] = [xPositions[j], xPositions[i]];
        }

        // 3. Assign the shuffled X positions back to the children
        children.forEach((child, index) => {
            child.x = xPositions[index];
            // If they have a physics body, make sure the body tracks the new position
            if (child.body) {
                child.body.reset(child.x, child.y);
            }
        });
    }

    /**
     * This function is called to activate the buttons that the player will need to use to defeat the boss.
     */
    setUpColorSwitches() {
        this.switchGroup.getChildren().forEach(button => {
            button.setInteractive();

            const keyCode = button.getData('keyCode'); // r, o, p, y values
            if (!keyCode) {
                // console.log(`No keyCode found for button with color: ${button.getData('color')}`);
                return;
            }

            // remove any existing key listeners to prevent duplicate key presses
            if (button.keyObj) {
                button.keyObj.removeAllListeners('down');
            }
            // button.off('pointerdown');

            // Reusable trigger logic shared by keyboard and screen taps
            const triggerSwitch = (pointer) => {
                // TEST LOG 1: Verifies if the event was fired via touch or keyboard
                const inputType = pointer ? `TOUCH/POINTER (x: ${Math.round(pointer.x)}, y: ${Math.round(pointer.y)})` : 'KEYBOARD';
                // console.log(`[TEST] Switch trigger activated via ${inputType} for color: ${button.getData('color')}`);


                // SAFEGUARD 1: Only process clicks if state machine is in a valid state
                if (this.currentBossState !== "HIDDEN") {
                    // console.log("[TEST] Blocked: Boss state is not HIDDEN");
                    return;
                }

                // SAFEGUARD 2: Check if any colored switches/buttons are locked or disabled
                if (button.input && !button.input.enabled) {
                    // console.log("[TEST] Blocked: Switch input is disabled");
                    return; // happens during intro boss state and visible boss state
                }

                // SAFEGUARD 3: Prevent double-clicking an already pressed switch
                if (button.getData('isPressed')) {
                    // console.log("[TEST] Blocked: Switch is already pressed"); 
                    return;
                }


                // SAFEGUARD 4: Proximity check (Player must be close to the button)
                const maxDistance = 100;
                const distance = Phaser.Math.Distance.Between(this.playerDino.x, this.playerDino.y, button.x, button.y);
                if (distance > maxDistance) {
                    // console.log("player is too far away to press this switch");
                    return; // Player is too far away to press this switch
                }

                // Apply visual 'pressed in' state
                button.setTint(0x888888);
                button.setData('isPressed', true);

                // Trigger actual game logic
                // console.log("[TEST] SUCCESS! Switch pressed successfully.");
                this.handleSwitchPress(button);
            };

            
            // Make this handler available to the matching on-screen color switch.
            button.triggerSwitch = triggerSwitch;

            // 1. Add keyboard listener
            const key = this.input.keyboard.addKey(keyCode);
            button.keyObj = key;
            key.on('down', () => triggerSwitch(null));

            // 2. Add touch listener on the physical switch sprite
            button.on('pointerdown', (pointer) => triggerSwitch(pointer));
        });
    }


    /**
     * This function sets toggle interactivity (clickable vs locked) without destroying the button switch sprites.
     */
    setSwitchesInteractive(enabled) {
        if (!this.switchGroup) return;

        this.switchGroup.getChildren().forEach(button => {
            if (enabled) {
                button.setInteractive();
            } else {
                button.disableInteractive();
            }
        });
    }


    /**
     * This function handles the logic when a button switch gets pressed.
     */
    handleSwitchPress(button) {
        const buttonColor = button.getData('color');
        // console.log(`Player pressed the ${buttonColor} switch!`);

        // determine the boss room color based on the boss's current X position
        const bossRoomColor = this.getRealBossRoomColor();

        // Set flag: true if button matches real boss room, false otherwise
        this.correctButtonPressed = (buttonColor === bossRoomColor);

        // Transition state to VISIBLE to trigger reveal sequence (and pass the bossRoomColor var for use in showBossAndButtons)
        this.setBossState("VISIBLE", bossRoomColor);


        // Add your game logic here (e.g., checking if it's the right sequence)
    }

    /**
     * This function restores original button switch colors.
     */
    resetColorSwitches() {
        this.switchGroup.getChildren().forEach(button => {
            button.clearTint();
            button.setData('isPressed', false);
        });
    }



    /**
     * This function requests a sequence of boss phases to be executed with specific delays. It uses Phaser's delayedCall to schedule state transitions for the boss fight.
     */
    runBossPhaseSequence(cloneSpawns) {
        const phaseSequence = [
            {
                delay: 10000,
                state: "CLONE_PHASE",
                payload: cloneSpawns
            },
            {
                delay: 10000,
                state: "HIDDEN"
            },
            // {
            //     delay: 10000,
            //     state: "VISIBLE"
            // },
            // {
            //     delay: 10000,
            //     state: "HIDDEN"
            // },
            // {
            //     delay: 10000,
            //     state: "VISIBLE"
            // },
        ];

        let cumulativeDelay = 0;
        // for each phase, wait a certain amount of seconds before executing the new boss state and any extra data that is needed for that phase (like the clone spawns for the clone phase)
        phaseSequence.forEach(step => {
            cumulativeDelay += step.delay;
            this.time.delayedCall(cumulativeDelay, () => {
                this.setBossState(step.state, step.payload);
            }, [], this);
        });
    }


    /**
     * This function is the master state helper for the boss fight: Updates the currentBossState flag AND executes state transitions.
     */
    setBossState(newState, extraData = null) {
        if (this.currentBossState === newState) return; // Prevent duplicate transitions

        // console.log(`[Boss State Machine] State changed: ${this.currentBossState} -> ${newState}`);
        this.currentBossState = newState;

        // React to state changes in one centralized place
        switch (this.currentBossState) {
            case "INACTIVE":
                // console.log("Initial state before phase starts. Disable interaction upfront so buttons can't be clicked early");
                // this.setSwitchesInteractive(false);
            case "INTRO":
                // console.log("Intro setup (speech box playing, boss visible, awaiting clone phase). Boss is talking, buttons remain locked");
                // this.setSwitchesInteractive(false);
                break;

            case "CLONE_PHASE":
                // console.log("Clone phase. Destroy speech box and spawn clones");
                if (this.bossSpeechBox && this.bossSpeechBox.active) {
                    this.bossSpeechBox.destroy();
                }
                this.spawnClones(extraData); // extraData contains cloneSpawns

                break;

            case "ELEMENTAL_ATTACK":
                // console.log("Elemental attack phase. Launch elemental attack projectiles");
                this.launchElementalAttackProjectiles();
                break;

            case "HIDDEN":
                // console.log("Hidden phase. Hide boss and buttons");
                // Let state machine drive the hide behavior
                this.hideBossAndButtons(true);

                // // Enable button clicking NOW that boss dialogue is done and clone phase starts
                // this.setUpColorSwitches();

                // // Enable buttons so the player can guess which room the boss is in
                // this.setSwitchesInteractive(true);
                break;

            case "VISIBLE":
                // console.log("Visible phase. resetting color switches for player now...");
                // Reset tints from previous rounds so buttons are fresh to press
                this.resetColorSwitches();

                // console.log("showing boss and clones now...");
                // Reveal boss/clones (e.g., when guess is made)
                this.showBossAndButtons(true, extraData); // extraData contains bossRoomColor
                break;
            case 'ENDING':
                // Handle the ending phase of the boss fight (e.g., after all hearts are gone)
                // console.log("Ending phase. Handle the ending phase of the boss fight (e.g., after all hearts are gone)");
                this.endBossFight();
                break;
        }
    }


    // This function is called when the player enters the boss arena, it will spawn the main boss and then after a delay, spawn the clones. Also spawns the speech box.
    startEonamusPhase(){
        // Remove the fire control and show the color switch controls when the boss fight starts.
        this.fireballBtn?.destroy(); 
        this.touchInput.fire = false;
        this.colorSwitchTouchButtons.forEach(button => {
            button
                .setVisible(true)
                .setInteractive(new Phaser.Geom.Rectangle(0, 0, 130, 60), Phaser.Geom.Rectangle.Contains);
        });

        // Special group to hold the main boss AND all clones
        this.eonamusGroup = this.physics.add.group();

        // Fetch ALL boss and clones from the 'madScientist' layer
        const bossSpawns = this.map8.filterObjects('madScientist', obj =>
            obj.name === 'FinalBoss' || obj.name === 'BossClone'
        ) || this.map8.getObjectLayer('madScientist')?.objects || [];

        // console.log(`[Spawn Debug] madScientist layer objects (final boss and three boss clones): ${bossSpawns}`);

        
        // Separate real boss spawn from clone spawns
        const mainBossSpawn = bossSpawns.find(obj => obj.name === 'FinalBoss');
        const cloneSpawns = bossSpawns.filter(obj => obj.name === 'BossClone');

        if (mainBossSpawn) {
            // console.log(`[Spawn Debug] Found main boss spawn at X: ${mainBossSpawn.x}, Y: ${mainBossSpawn.y}`);

            // set flag var to active so the boss is now active and can be attacked by the player
            this.setBossState("INTRO");

            //  Instantiate ONLY the main boss immediately
            this.eonamusBoss = this.eonamusGroup.create(mainBossSpawn.x, mainBossSpawn.y, 'eonamusTheFinalBoss');
            this.eonamusBoss.setImmovable(true);
            this.eonamusBoss.body.allowGravity = false;
            this.eonamusBoss.setSize(50, 70);
            this.eonamusBoss.isClone = false;
            // this.eonamusBoss.hp = 500;
            this.eonamusBoss.play('eonamusIdle', true);

            // Get the single BossSpeechBox object from the object layer in Tiled
            const speechBoxSpawn = this.map8.findObject('conversationBox', obj => obj.name === 'BossSpeechBox');

            if (speechBoxSpawn) {
                // Instantiate a single physics sprite at the spawn coordinates
                this.bossSpeechBox = this.physics.add.sprite(speechBoxSpawn.x, speechBoxSpawn.y, 'eonamusSpeech');

                // Physics setup
                this.bossSpeechBox.setImmovable(true);
                this.bossSpeechBox.body.allowGravity = false;
                this.bossSpeechBox.setSize(100, 50); // Adjust collision box to match your dialogue frame dimensions
                // IMMEDIATELY set origin to Bottom-Left (0, 1) to match Tiled Tile Objects
                this.bossSpeechBox.setOrigin(0, 1);

                // Optional: Keep it invisible until triggered
                // this.bossSpeechBox.setVisible(false);

                // make the box visible and play the animation so the dialog can be seen by the player in full.
                this.bossSpeechBox.setVisible(true);
                this.bossSpeechBox.play("eonamusSpeechPlay", true);

                // play the sound effect for when the boss appears for the first time, adjust if necessary
                this.sound.play('boss3IntroLaugh', {volume: 0.9});

            } else {
                console.warn('No "BossSpeechBox" object found in Tiled layer: "conversationBox"');
            }

            // Delegate boss phases (sequence control) to the helper function
            this.runBossPhaseSequence(cloneSpawns);

        } else {
            console.warn('No main boss spawn found in Tiled object layer: "madScientist"');
        }
    }


    // This function handles the boss' projectile attack, firing projectiles toward the player dino at random spawn points defined in Tiled.
    launchElementalAttackProjectiles() {
        // Safety check: Don't fire if player is dead, missing, or evolving
        if (!this.playerDino || !this.playerDino.active || this.playerDino.isDead || this.isReverting || this.isEvolving) {
            // console.log("projectile attack function will not be firing any projectiles because the player is either dead, missing, or reverting or evolving");
            return;
        }

        if (!this.projectileSpawnPoints || this.projectileSpawnPoints.length === 0) {
            console.warn('No projectile spawn points configured!');
            return;
        }

        // Pick a random spawn point from Tiled
        const spawnData = Phaser.Math.RND.pick(this.projectileSpawnPoints);

        // quantity of projectiles, delay between each projectile element attack, and how fast each projectile is moving
        const totalProjectiles = 5;
        const delayBetweenShots = 600; // ms
        const speed = 370; // px/sec

        for (let i = 0; i < totalProjectiles; i++) {
            this.time.delayedCall(i * delayBetweenShots, () => {
                if (!this.playerDino || !this.playerDino.active || this.playerDino.isDead) {
                    // console.log("projectile attack function will not be firing any projectiles because the player is either dead or missing");
                    return;
                }

                // Spawn projectile into the physics group
                const proj = this.bossProjectiles.create(spawnData.x, spawnData.y, spawnData.spriteImg);

                // console.log("BANANAS AND ORANGES HELL YEAH!!!");
                // console.log(spawnData.spriteImg);
                // console.log("BANANAS AND ORANGES HELL YEAH!!!");

                if (spawnData.spriteImg === 'fireRoomEffect') {
                    this.sound.play('boss3FireBallSound', { volume: 1});
                }
                else if (spawnData.spriteImg === 'iceRoomEffect') {
                    this.sound.play('boss3IceFrostSound', { volume: 1});
                }
                else if (spawnData.spriteImg === 'poisonRoomEffect') {
                    this.sound.play('boss3PoisonOrbSound', { volume: 1});
                }
                else if (spawnData.spriteImg === 'electricityRoomEffect') {
                    this.sound.play('boss3LightningStrikeSound', { volume: 1});
                }

                // Visual setup
                proj.setDepth(9999);
                proj.setOrigin(0.5, 0.5);
                proj.setVisible(true);
                proj.setAlpha(1);

                // Physics setup
                proj.body.setAllowGravity(false);
                proj.setSize(30, 30); // Adjust hit box size as needed

                // Play animation safely
                if (this.anims.exists(spawnData.animKey)) {
                    proj.play(spawnData.animKey, true);
                }

                // Move toward player position
                this.physics.moveToObject(proj, this.playerDino, speed);

                // Rotate toward target direction
                proj.rotation = Phaser.Math.Angle.Between(
                    spawnData.x,
                    spawnData.y,
                    this.playerDino.x,
                    this.playerDino.y
                );

                // Self-destroy after 5 seconds if miss
                this.time.delayedCall(5000, () => {
                    if (proj && proj.active) proj.destroy();
                });
            });
        }


        // --- TRANSITION BACK TO HIDDEN ---
        // Wait until shots fire (800ms) + dodging window (2200ms) = 3000ms total
        const totalAttackDuration = (totalProjectiles - 1) * delayBetweenShots + 2200;

        this.time.delayedCall(totalAttackDuration, () => {
            // Only hide if the boss is still in the ELEMENTAL_ATTACK state
            if (this.currentBossState === "ELEMENTAL_ATTACK") {
                this.setBossState("HIDDEN");
            }
        });
    }

    // This function causes the main boss, the clones, and the buttons in each colorful room to temporarily disappear
    hideBossAndButtons(fadeOut = true) {
        // the specific sprite groups to make disappear!
        const targets = [
            ...this.eonamusGroup.getChildren(),
            ...this.bossButtons.getChildren()
        ];

        // by having fadeout as true then there will be a custom fading animation that is played for a certain amount of time that has each sprite become invisible and disabled for collision
        if (fadeOut) {
            // Fade out smoothly, then hide and disable
            this.tweens.add({
                targets: targets,
                alpha: 0,
                duration: 500,
                onComplete: () => {
                    targets.forEach(target => {
                        target.setVisible(false);
                        // Disable physics body collision while invisible
                        if (target.body) target.body.enable = false; 
                    });
                }
            });
        } else {
            // Hide instantly (there wont be any custom fading animation, the sprites will just disappear instantly)
            targets.forEach(target => {
                target.setVisible(false);
                if (target.body) target.body.enable = false;
            });
        }

        // let projectileDelayTiming = 5000; // ms delay before the projectiles start firing (after the boss and his clones have disappeared) 

        // Wait the specified delay, then start the attacks
        // this.time.delayedCall(projectileDelayTiming, this.startElementalAttackLoop, [], this);
    }

    
    // this function will cause the colorful rooms to launch projectiles at the player every certain amount of seconds 
    // (this simulates the boss pressing the buttons in each room to launch the elemental attacks at the player)
    startElementalAttackLoop() {
        // 1. Launch initial volley immediately
        this.launchElementalAttackProjectiles();

        // 2. Loop the attack every 4 seconds
        this.projectileTimer = this.time.addEvent({
            delay: 4000, // 4 seconds between volleys
            callback: this.launchElementalAttackProjectiles,
            callbackScope: this,
            loop: true
        });
    }


    // this function causes the main boss, the clones, and the buttons in each colorful room to reappear
    showBossAndButtons(fadeIn = true, bossRoomColor = null) {   
        const targets = [
            ...this.eonamusGroup.getChildren(),
            ...this.bossButtons.getChildren()
        ];
    
        // reference to the boss sprite eonamus for modifying its animation later
        const realBoss = this.eonamusGroup.getChildren().find(sprite => !sprite.isClone);
        const currentHearts = this.hearts.getChildren(); // boss' current heart meter amount

        // by having fadeout as true then there will be a custom fading animation that is played for a certain amount of time that has each sprite become invisible and disabled for collision
        if (fadeIn) {
            // Fade in smoothly, then show and enable
            this.tweens.add({
                targets: targets,
                alpha: 1,
                duration: 500,
                onComplete: () => {
                    targets.forEach(target => {
                        target.setVisible(true);
                        // Enable physics body collision while visible
                        if (target.body) target.body.enable = true;

                        // // for the boss sprite, when the incorrect button has been pressed by the player 
                        // if ((!target.isClone) && (!this.correctButtonPressed)) {
                        //     target.setTint(0x555555);
                        // }
                    });

                    // --- STATE TRANSITION TRIGGER ---
                    // If the player pressed the wrong button, transition to ELEMENTAL_ATTACK after revealing
                    if (!this.correctButtonPressed) {
                        // console.log(`The boss was hiding in the ${bossRoomColor} room, and the wrong button was pressed! Boss will now launch their elemental projectile at the player!!!`);
                        this.setBossState("ELEMENTAL_ATTACK");

                        // console.log("shuffling x positions for boss and clones now...");
                        this.shuffleGroupXPositions(this.eonamusGroup);

                    }
                    else{
                        if (bossRoomColor) {
                            // console.log(`The boss was hiding in the ${bossRoomColor} room, and the correct button was pressed!`);

                            switch(bossRoomColor) {
                                case "red":
                                    // Handle red room logic
                                    realBoss.play('fireDamageBoss', true);
                                    this.sound.play('boss3Dmg1Sound', {volume: 0.8});
                                    break;
                                case "purple":
                                    // Handle purple room logic
                                    realBoss.play('poisonDamageBoss', true);
                                    this.sound.play('boss3Dmg2Sound', {volume: 0.8});
                                    break;
                                case 'orange':
                                    // Handle orange room logic
                                    realBoss.play('lightningDamageBoss', true);
                                    this.sound.play('boss3Dmg3Sound', {volume: 0.8});
                                    break;
                                case 'yellow':
                                    // Handle yellow room logic
                                    realBoss.play('frostDamageBoss', true);
                                    this.sound.play('boss3Dmg4Sound', {volume: 0.8});
                                    break;
                            }
                            // play the sound effect for when the boss takes damage, adjust volume if necessary

                            // Here you can add logic to reduce the boss's health or trigger a damage animation
                            // get the group of 'children' or items that form the hearts group 
                            if (currentHearts.length > 0) {
                                // destroy whichever heart is currently the last one 
                                const lastHeart = currentHearts[currentHearts.length - 1];
                                lastHeart.destroy();
                            }
                            
                        }

                        // after the time delay has passed, the state machine for the boss fight will either transition to the ending state or the hidden state (depending on hearts left remaining)
                        this.time.delayedCall(10000, () => {
                            if (currentHearts.length === 0) {
                                // console.log("all hearts are gone, the player has defeated the boss!");
                                this.setBossState("ENDING");
                            }
                            else{
                                // console.log("shuffling x positions for boss and clones now...");
                                this.shuffleGroupXPositions(this.eonamusGroup)
                                this.setBossState("HIDDEN"); // If the correct button was pressed, hide the boss and buttons again
                                realBoss.play('eonamusIdle', true); // Reset to idle after damage animation
                            }

                        });

                        // boss takes damage here so activate the sprite sheet for the boss that shows him taking damage.
                    }
                }
            });
        }
    }

    // this function will cause the clone sprites (of the final boss) to spawn in to the arena in separate rooms from the boss
    spawnClones(cloneSpawns) {
        // Optional check: don't spawn clones if the real boss is already defeated
        if (!this.eonamusBoss || !this.eonamusBoss.active) return;

        // set the custom properties of each clone sprite
        cloneSpawns.forEach(spawnPoint => {
            const cloneSprite = this.eonamusGroup.create(spawnPoint.x, spawnPoint.y, 'eonamusTheFinalBoss');
            // const cloneSprite = this.eonamusGroup.create(spawnPoint.x, spawnPoint.y, 'carlImg');

            cloneSprite.setImmovable(true);
            cloneSprite.body.allowGravity = false;
            cloneSprite.setSize(50, 70);
            cloneSprite.isClone = true;
            // cloneSprite.hp = 1;
            cloneSprite.play('eonamusIdle', true);
        });
    }
    
    // This function causes the timer to disappear upon the player touching the green bridge platform blocks (the second phase of the final level)
    hideTimer(){
        // console.log("calling hideTimer function");
        // Remove the countdown timer event if active
        if (this.finalCountdown) {
            this.finalCountdown.remove();
        }

        // Safely destroy text object
        if (this.timerText) {
            this.timerText.destroy();
        }
    }

    // This function returns true only when the countdown is zero and every active enemy/projectile is gone.
    canOpenMiddleBridge() {
        if (this.timeLeft !== 0) return false;

        const remainingRoamingEnemies = this.robotArmyEnemies
            ? this.robotArmyEnemies.getChildren().filter(enemy => enemy.active)
            : [];

        const remainingCannonProjectiles = this.cannonProjectiles
            ? this.cannonProjectiles.getChildren().filter(projectile =>
                projectile.active && !projectile.hasActivatedRoaming
            )
            : [];

        return remainingRoamingEnemies.length === 0 &&
            remainingCannonProjectiles.length === 0;
    }

    // This function destroy the middle bridge block and lava only after canOpenMiddleBridge() approves.
    attemptOpenMiddleBridge() {
        if (this.middleBridgeOpened || !this.canOpenMiddleBridge()) return;

        this.middleBridgeOpened = true;

        const middleBlockFound = this.bridgeGroup
            .getChildren()
            .find(block => block.middleBlock === true);

        if (middleBlockFound) {
            middleBlockFound.destroy();
        }

        this.lavaGroup.clear(true, true);
    }
    

    // This function updates the in-game screen timer that counts down from a certain time until reaching 0, this will be used to progress the player to the next portion of the boss fight if they survive the entire time duration
    updateTimer() {
        // decrease the time left each second
        this.timeLeft--;

        // Prevent negative values
        if (this.timeLeft < 0) {
            this.timeLeft = 0;
        }

        // Convert to MM:SS
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;

        // set new time text
        this.timerText.setText(
            `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
        );

        // When the timer hits zero, stop cannon spawning and prepare the gated bridge-opening check.
        if (this.timerText && this.timeLeft === 0) {
            // console.log("Timer finished");
            this.finalCountdown.remove(); // end the timer countdown EVENT so it doesnt continue running in the background during phase 2 of the final level.
            
            this.cannonFireEvents.forEach(cannonFiring => cannonFiring.remove());   // permanently stops each cannon from firing anymore enemies
            // the cannons change color to indicate they can no longer fire (visual cue to the player)
            this.cannonGroup.children.iterate(cannon => {
                cannon.setTint(0x555555); // gray out
            });

            this.time.delayedCall(1000, () => {
                // after a few seconds, the cannons get destroyed (play visual animation here or just delete the sprites in one frame quickly)
                // and also removed from the cannon group created originally.
                this.cannonGroup.clear(true,true);
                // Open  the bridge.
                this.attemptOpenMiddleBridge();

            }, [], this);

        }


    }

    // This function handles the logic for firing an enemy robot  as a projectile from a cannon. It creates a new projectile sprite, sets its properties, and launches it in an arc.
    fireCannon(cannon) {
        // when the time remaining is 1 second then no more firing of the cannons will be possible
        if (this.timeLeft <= 1) return;

        // List all enemy image scale sizes
        const scaleOptions = [0.7, 0.8, 0.9];

        // List all possible projectile enemy sprite keys
        const enemyTypes = [
            'robotrexwalk',
            'robotricerawalk',
            'robotpteroswalk'
        ];

        // Pick an enemy sprite (anim) at random
        const chosenType = Phaser.Utils.Array.GetRandom(enemyTypes);

        // Pick an image scale number at random
        const chosenScale = Phaser.Utils.Array.GetRandom(scaleOptions);

        // create the 'projectiles' which are the robot enemies that will be fired out of each cannon
        const proj = this.cannonProjectiles.create(
            cannon.x,
            cannon.y,
            chosenType
        );

        // store the chosen type as part of the projectile 
        proj.chosenDinoType = chosenType;

        switch (proj.chosenDinoType) {
            case 'robotrexwalk':
                // console.log("robot t-rex spawning in from cannon");
                // custom scale (for the image)
                proj.setScale(chosenScale, chosenScale);
                // set the custom physics size
                proj.setSize(50, 50);
                // offset to fix the position of the collision box for this enemy type
                proj.setOffset(40, 40);

                proj.tiledName = "trex"; // this custom property is assigned to the enemy before being added to the robot army group, however I didn't create a tiled object layer group for the enemies in this level file so I'm defining custom properties directly within the phaser3 js file instead.
                break;
            case 'robotpteroswalk':
                // console.log("robot pteros spawning in from cannon");
                // custom scale (for the image)
                proj.setScale(chosenScale, chosenScale);
                // set the custom physics size
                proj.setSize(50, 50);
                // offset to fix the position of the collision box for this enemy type
                proj.setOffset(50, 50);
                proj.tiledName = "pteros"; // this custom property is assigned to the enemy before being added to the robot army group, however I didn't create a tiled object layer group for the enemies in this level file so I'm defining custom properties directly within the phaser3 js file instead.

                break;
            case 'robotricerawalk':
                // console.log("robot tricera spawning in from cannon");
                // custom scale (for the image)
                proj.setScale(chosenScale, chosenScale);
                // set the custom physics size
                proj.setSize(100, 50);
                // offset to fix the position of the collision box for this enemy type
                proj.setOffset(60, 110);

                proj.tiledName = "tcera"; // this custom property is assigned to the enemy before being added to the robot army group, however I didn't create a tiled object layer group for the enemies in this level file so I'm defining custom properties directly within the phaser3 js file instead.

                break;
        }

        // below, set other custom properties for the projectile (like a flag to indicate its a projectile and allow gravity and which direction is its default facing direction)
        proj.isProjectile = true;
        proj.body.allowGravity = true;

        // Launch arc (set custom val)
        proj.setVelocityX(400 * cannon.fireDir);
        proj.setVelocityY(-600);

        // NEW: flip sprite instead of using left/right animations
        // Determine default facing direction for this dino type
        proj.defaultFacing = this.dinoDefaultFacing[chosenType];

        // Flip only if cannon direction differs from default
        proj.setFlipX(cannon.fireDir !== proj.defaultFacing);

        // play the specified animation type (trex, tricera, or ptero ROBOT dino enemy)
        proj.play(chosenType, true);

        // store the cannon's fire direction on the projectile robot enemy itself for use later in the activeRoamingEnemy func
        proj.fireDir = cannon.fireDir;

    }

    // This function handles the changing of the enemy state from being a projectile to being a roaming enemy AFTER it has landed on the platform in the level 
    activateRoamingEnemy(enemy, platform) {

        // Prevent double activation
        if (enemy.hasActivatedRoaming) return;

        enemy.hasActivatedRoaming = true

        // set the platform-bound enemy's state and other custom properties
        enemy.isProjectile = false;
        enemy.body.allowGravity = false;
        enemy.setVelocity(0);

        // Move projectile into roaming group
        this.robotArmyEnemies.add(enemy);

        // use the enemies old 'fireDir' as the direction (when the enemy used to be a projectile), this will determine which way the enemy should start moving once its landed on platform
        enemy.direction = enemy.fireDir;

        // flip the enemy sprite X axis depending on if the enemy came out of the left cannon (1) or right cannon (-1)
        // also take into account if the enemy sprite is trex, ptero, or tricera (all sprites have default facing directions that are different..)
        enemy.setFlipX(enemy.direction !== enemy.defaultFacing);

        enemy.play(enemy.chosenDinoType, true);

        enemy.currentPlatformY = platform.y;
        this.setRandomEnemyBounds(enemy);
        this.scheduleEnemyFall(enemy);
    }

    // This function sets random left/right bounds for the enemy.
    setRandomEnemyBounds(enemy) {
        const boundaryPositions = [
            { leftBound: 300, rightBound: 590 },
            { leftBound: 250, rightBound: 720 },
            { leftBound: 85, rightBound: 900 }
        ];
        const chosenBounds = Phaser.Utils.Array.GetRandom(boundaryPositions);

        enemy.leftBoundary = chosenBounds.leftBound;
        enemy.rightBoundary = chosenBounds.rightBound;
    }

    // This function waits a random amount, then lets the enemy fall to the next lower bridge row.
    scheduleEnemyFall(enemy) {
        if (enemy.fallTimer) {
            enemy.fallTimer.remove();
        }

        const lowerRowY = this.getNextLowerBridgeRow(enemy.currentPlatformY);
        if (lowerRowY === null) return;

        const delay = Phaser.Math.Between(4000, 8000);
        enemy.fallTimer = this.time.delayedCall(delay, () => {
            enemy.fallTimer = null;
            if (!enemy.active || !enemy.body.moves || enemy.isFalling) return;

            enemy.isFalling = true;
            enemy.body.allowGravity = true;
            enemy.setVelocityY(0);
        }, [], this);
    }

    // This function finds the next bridge row below the enemy's current row.
    getNextLowerBridgeRow(currentPlatformY) {
        const rowPositions = [...new Set(
            this.bridgeGroup.getChildren()
                .filter(block => block.active)
                .map(block => block.y)
        )].sort((a, b) => a - b);

        const currentRowIndex = rowPositions.indexOf(currentPlatformY);
        return currentRowIndex >= 0 && currentRowIndex < rowPositions.length - 1
            ? rowPositions[currentRowIndex + 1]
            : null;
    }

    // This function ignores the current row while falling so the enemy can pass through it.
    canEnemyLandOnPlatform(enemy, platform) {
        return enemy.isFalling && platform.y > enemy.currentPlatformY;
    }

    // This function stops gravity when the enemy reaches the next lower bridge row.
    landEnemyOnLowerRow(enemy, platform) {
        if (!enemy.isFalling) return;

        enemy.isFalling = false;
        enemy.body.allowGravity = false;
        enemy.setVelocityY(0);
        enemy.currentPlatformY = platform.y;
        this.setRandomEnemyBounds(enemy);
        this.scheduleEnemyFall(enemy);
    }


    update() {
        // Continuously re-check the timer-and-enemy condition after enemies are defeated.
        this.attemptOpenMiddleBridge();

        // unlock the vertical camera only after the gated middle bridge is actually opened.
        if (!this.cameraUnlocked && this.playerDino.y > 460 && this.middleBridgeOpened) {

            this.cameraUnlocked = true;

            // 1. Stop following so the camera doesn't abruptly snap to the players new position
            this.cameras.main.stopFollow();

            // 2. Expand camera bounds to full map (camera will scroll down vertically with the player)
            this.cameras.main.setBounds(
                0,
                0,
                this.map8.widthInPixels,
                this.map8.heightInPixels
            );

            // 3. Pan to a FIXED Y target (NOT the player because the player is falling fast!)
            const targetY = 1250; // adjust based on your map layout
            const panTime = 750;

            // camera will scroll down , finishing at a certain y coordinate and over a certain time duration and a custom ease effect
            this.cameras.main.pan(
                this.cameras.main.centerX,
                targetY,
                panTime,
                'Quad.easeIn'
            );


        }



        if (this.isEvolving){
            // console.log("player .isEvolving is true!");

            return; // causes any movement or animation logic to be skipped when the player is in the midde of evolving from green to blue dino form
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
            const dinoSpeed = isRunning ? -300 : -200;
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
            const dinoSpeed = isRunning ? 300 : 200;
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

                if (this.playerReachedPortal) {
                    // console.log("player is at the time portal so play teleport anim");
                } else if (!this.isJumping) {
                    // console.log("player is not at the time portal yet and they're not jumping either so play idle anim");
                    const idleAnim = this.isTransformed ? 'blueIdle' : 'idle';
                    this.playerDino.play(idleAnim, true);
                }
            }
        }


        // --- ROAMING ENEMY AI ---
        this.robotArmyEnemies.children.iterate(enemy => {

            // Skip cannon-shot enemies still flying
            if (enemy.isProjectile) return;

            // Skip frozen enemies
            if (!enemy.body.moves) {
                enemy.setVelocity(0);
                return;
            }

            // movement speed for all types of robot enemies (adjust as needed)
            const speed = 6;
            enemy.x += speed * enemy.direction;

            // Boundary checks (replace with your own)
            if (enemy.x >= enemy.rightBoundary) {
                enemy.direction = -1;
                enemy.setFlipX(enemy.direction !== enemy.defaultFacing);
                enemy.play(enemy.chosenDinoType, true);

            }
            else if (enemy.x <= enemy.leftBoundary) {
                enemy.direction = 1;
                enemy.setFlipX(enemy.direction !== enemy.defaultFacing);
                enemy.play(enemy.chosenDinoType, true);

            }
        });

    }


}

