import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
import { touchPowerup, handleSpaceDown, handleSpaceUp, hitBlock, touchSpikes, hitEnemy, shootFireBalls, fireHitsEnemy, isLeftPressed, isRightPressed } from './utilFunctions.js';

export class Level1 extends Scene
{
    constructor ()
    {
        super('Level1');
    }

    create ()
    {
        // print test statement - delete later
        console.log('Level1.create');
        // create tilemap and add tileset imgs to it
        const map = this.make.tilemap({ key: 'map' });

        // Add the image layer from Tiled to the scene 
        let skyBG = this.add.image(0, 0, 'lvl1bg'); 
        // Adjust the position and size of the background img layer if needed 
        skyBG.setPosition(2560, 320); 

        // in JS, objects are more like dictionaries/hash maps. 
        // in python and c++ they'd be instances of classes but here that is not the case

        // array of objects (tilesets in this case) used in the level
        // args are the name of the tileset in Tiled and then the img name provided in the Boot.js file
        const tilesets = [
            { name: 'Grass2', img: 'grasstiles2'},
            { name: 'America Flag', img: 'flagtiles' },
            { name: 'house1', img: 'house1tiles' },
            { name: 'Tree', img: 'treetiles' },
            { name: 'house2', img: 'house2tiles' },
            { name: 'Square Platform Lower', img: 'lowerblocktiles' },
            { name: 'Square Platform Upper', img: 'upperblocktiles' },
            { name: 'roof 2', img: 'roof2' },
            { name: 'Pole 1', img: 'pole1' },
            { name: 'pole 2', img: 'pole2' },
            { name: 'Pole 3', img: 'pole3' },
            { name: 'Pole Platform', img: 'brownpoletiles' },
            { name: 'Rectangle Vertical', img: 'rectvert' },
            { name: 'Building 3', img: 'building3tiles' },
            { name: 'house 4', img: 'house4tiles' },
            { name: 'roof 4', img: 'roof4' },
            { name: 'Horizontal Rectangle', img: 'horizontalRect' }
        ];
        
        // add each tileset image of the array to the tilemap (which makes up the entirety of the level)
        tilesets.forEach(tileset => {
            map.addTilesetImage(tileset.name,tileset.img);
        }
        );

        // args for create layer will be the layers name in TILED app, 
        // the tileset var name, x position, y position
        const grasslayer = map.createLayer('grass-layer', [map.getTileset('Grass'), map.getTileset('Grass2')], 0, 0);

        //htpf means house,tree,power pole, flag
        const htpflayer = map.createLayer('housetreepoleflag-layer',[map.getTileset('America Flag'),
            map.getTileset('house1'), map.getTileset('Tree'),
            map.getTileset('house2'), map.getTileset('Pole Platform'),
            map.getTileset('Building 3'), map.getTileset('house 4')],0,0);

        const platformslayer = map.createLayer('platforms-layer', [map.getTileset('Square Platform Lower'), 
            map.getTileset('Square Platform Upper'), map.getTileset('roof 2'), 
            map.getTileset('Pole 1'), map.getTileset('pole 2'), 
            map.getTileset('Pole 3'), map.getTileset('Rectangle Vertical'), 
            map.getTileset('roof 4'), map.getTileset('Horizontal Rectangle')],0,0);
        
        grasslayer.setCollisionByProperty({ collides: true });
        platformslayer.setCollisionByProperty({collides:true});
        htpflayer.setCollisionByProperty({ collides: true });

        // debuging tilemap layer to see which tiles are set to collide....
        // for example, you may want to check which GRASS tiles in the Tiled app have collision
        // enabled, and this will let you see that.
        //place_variable_layer_name_here.renderDebug(this.add.graphics(), {
        //    tileColor: null, // Non-colliding tiles won't be drawn 
        //    collidingTileColor: new Phaser.Display.Color(243, 134, 48, 200), // Colliding tiles 
        //    faceColor: new Phaser.Display.Color(40, 39, 37, 150) // Colliding face edges
        //});

        // this object layer handles time sprite object layer
        const timePortalLayer = map.getObjectLayer('timePortal');
        const timePortalObjs = timePortalLayer.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'portal'));
        this.timePortals = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // create time portal obj array (although there will only be one time portal in this level)
        // adjust parameters such as collision and scale for the time portal until its just right 
        timePortalObjs.forEach(timePortalObj => {
            const portal = this.timePortals.create(timePortalObj.x, timePortalObj.y, 'timePortal');
            portal.setCollideWorldBounds(true);
            this.physics.add.collider(portal, grasslayer);
        });

        // player dino fire breath (obj group) makes up each fire breath that emerges from the blue dino
        this.fireBreathGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity:false,
            immovable:true
        });


        // food powerup object layer from tiled
        const foodsLayer = map.getObjectLayer('FoodItems');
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
            //  useful for identifying id number, maybe delete this property later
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
            currFood.setScale(0.18,0.18); // change this value around, maybe 0.20 or 0.25, see which one works best for all foods


        });


        // spike object layer from tiled
        // import the three different type of spike platforms as objects in phaser3
        const spikesLayer = map.getObjectLayer('spikeObstacles');
        // the physics group that all spikes will be added into
        this.spikesGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false, // disable gravity for all STATIC spike objects in this group
            immovable: true
        });

        // define each spike object with different spike png sprite images
        spikesLayer.objects.forEach((obj) => {
            let spikeObj;
            if (obj.properties[0].value === 'spikeBlock'){
                console.log("sprite picked was the spike block!");
                spikeObj = this.add.sprite(obj.x,obj.y,'spikes1');
            }
            else if (obj.properties[0].value === 'spikeField'){
                console.log("sprite picked was the spike field (multiple spikes in a single row) !");
                spikeObj = this.add.sprite(obj.x, obj.y, 'spikes2');
            }
            else if (obj.properties[0].value === 'spikeCeiling'){
                console.log("sprite picked was the spike ceiling (multiple spikes upside down) !");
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
            if (currSpike.name === 'ceilingSpikes'){
                currSpike.body.setSize(432,93);

            }
        });


        // Create sprites from objects in the object layer (all human based characters)
        // implemented object layer from tiled into phaser3 (this object layer is also known as the Human NPCs layer).
        //Try to use the 'Insert Points' command to place the spot where the sprite should go in the object layer in the TILED app.
        // the getObjectLayer arg will be the name of your object layer in the tiled app (I set my first object layer to be called HumanNPCs).
        // human NPCs object layer from tiled.
        const humanNpcObjLayer = map.getObjectLayer('HumanNPCs');
        this.humanNPCGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true
        });

        humanNpcObjLayer.objects.forEach((object) => { 
            let humanObj; 

            // 11-10-24 Managed to troubleshoot this section
            // the object.properties.sprite should be object.properties[0].value instead, this will work correctly
            // here the game is deciding which sprite image to assign to the sprite var within the object layer that I created in the tiled app.
            // example: carlImg will be picked if the objects' custom property 'spritename' has the value of 'carl' in the tiled app (separate from this window)
            
            // 5-31-25 IMPORTANT: When I added these npcs to the humanNPCGroup after this block of code, I have to remember that they're added in the same order that is shown below, 
            // meaning that carl would be at index 0 and george washington would be at index 5
            if (object.properties[0].value === 'carl') { 
                humanObj = this.add.sprite(object.x, object.y, 'carlImg'); 
            } else if (object.properties[0].value === 'farmer1') { 
                humanObj = this.add.sprite(object.x, object.y, 'farmerImg1'); 
            } else if (object.properties[0].value === 'farmer2') {
                humanObj = this.add.sprite(object.x, object.y, 'farmerImg2');
            } else if (object.properties[0].value === 'soldier1') {
                humanObj = this.add.sprite(object.x, object.y, 'soldierImg1');
            } else if (object.properties[0].value === 'soldier2') {
                humanObj = this.add.sprite(object.x, object.y, 'soldierImg2');
            } else if (object.properties[0].value === 'gwashington') {
                humanObj = this.add.sprite(object.x, object.y, 'gwashingtonImg');
            }

            // Adjust the object's origin point to match the object's position 
            humanObj.setOrigin(0.5);

            // created two custom properties for the game object
            // custom property (identifying which specific human npc that the current object is)
            humanObj.spriteName = object.properties[0].value;

            console.log(`current sprite loading in is ${humanObj.spriteName}`); // delete these console log debug statements later

            // enable physics for each human item
            this.physics.add.existing(humanObj);

            // add each new human obj to the physics group for collision purposes later!
            this.humanNPCGroup.add(humanObj);
        });


        // this object layer handles all the HORSE sprites instead.
        const objectLayer2 = map.getObjectLayer('HorseNPCs');
        objectLayer2.objects.forEach((object) => {
            let sprite;
            if (object.properties[0].value === 'horse1') {
                sprite = this.add.sprite(object.x, object.y, 'horseImg1');
                console.log("sprite picked was the horse 1 sprite");
            } else if (object.properties[0].value === 'horse2') {
                sprite = this.add.sprite(object.x, object.y, 'horseImg2');
                console.log("sprite picked was the horse2 sprite");
            }

            // Adjust the sprite's origin to match the object's position 
            sprite.setOrigin(0.5);
        });


        // speech bubble for george washington sprite has its own object layer here (in case there's a need for multiple bubbles or just one)
        const dialogueLayer = map.getObjectLayer('DialogueClouds');
        // the dialogue speech bubble physics group exists too
        this.dialogueGroup = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite,
            allowGravity: false,
            immovable: true,
            
        });

        // add the speech cloud object layer from tiled into phaser3 and activate physics properties for it
        dialogueLayer.objects.forEach((tiledCloudObj) => {
            let cloudSprite;
            if (tiledCloudObj.properties[0].value === 'cloud1'){
                cloudSprite = this.add.sprite(tiledCloudObj.x,tiledCloudObj.y, 'speechBubble');
                console.log("sprite picked was the cloud1 sprite");
            }
            else if (tiledCloudObj.properties[0].value === 'cloud2') {
                cloudSprite = this.add.sprite(tiledCloudObj.x, tiledCloudObj.y, 'speechBubble');
                console.log("sprite picked was the cloud2 sprite");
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


        // this object layer handles all the blocks that hide food inside them (really the food is in a separate layer though)
        const foodBlocksLayer = map.getObjectLayer('foodBlock').objects;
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

            console.log(`block width ${block.width}`);
            console.log(`block height ${block.width}`);

            // original y -val position is useful for later when the food block needs to get reset to its original position
            block.initialYPos = block.y;
            console.log(`the blocks initial y position is at ${block.initialYPos}`);

            // add each new food BLOCK obj to the physics group for collision purposes later!
            this.blocksFoodGroup.add(block);
        });

        // load in all animations for all characters here (its important to place  these line before all the characters are created and loaded in)
        createAnimations(this.anims);

        // Players starting coordinates
        let playerStartXPos = 130;
        let playerStartYPos = 510;

        //the creation of a Physics Sprite and the creation of some animations that it can use.
        /* The sprite was created via the Physics Game Object Factory (this.physics.add) 
        which means it has a Dynamic Physics body by default. */
        // 130 (x pos) puts you at beginning of level
        // 4847 or 4100 (x pos) puts you at end of level
        // 2000 (x pos) right before the first set of spikes
        // when creating a sprite that will be used in create() and other methods then use 'this' to attach it to scene instance
        this.playerDino = this.physics.add.sprite(playerStartXPos, playerStartYPos, 'dinoWalk');

        /* The sprite is then set to collide with the world bounds. The bounds, by default, are on the outside of the game dimensions.
        As we set the game to be 1000 x 600 then the player won't be able to run outside of this area. 
        It will stop the player from being able to run off the edges of the screen or jump through the top.*/
        this.playerDino.setCollideWorldBounds(true);

        this.playerDino.body.moves = true; // Ensure player movement is enabled when level starts or when level restarts

        //Set World Bounds: Define the boundaries of the game world (using the tilemap's width and height).
        this.physics.world.setBounds(0, 0, map.widthInPixels,map.heightInPixels);

        //set the bounds of the main camera to the size of the tilemap's  width and height.
        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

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
        const layersCollidingToPlayer = [grasslayer,platformslayer,htpflayer];
        layersCollidingToPlayer.forEach(currentLayer => {
            this.physics.add.collider(this.playerDino,currentLayer);
        });
        /**
         * IMPORTANT: when using anonymous function, be careful with the 'this' keyword because 
         * it wont refer to the phaser scene anymore, it will refer to 'this.physics' in the 
         * local function scope 
         * which doesnt exist. use arrow function instead for this particular scenario.
         * 
           old code:     
           layersCollidingToPlayer.forEach((currentLayer){
            this.physics.add.collider(this.playerDino,currentLayer);});
         */


        // this object layer handles all the ROBOT TYRANOUSAURUS sprites instead.
        const objectLayer3 = map.getObjectLayer('RobotTyranoNPCs');
        // this enemyobjects var holds an array of all objects in the object layer
        const enemyObjects = objectLayer3.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'trex'));
        // enemies is a group of physics sprites
        this.enemies = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // for each enemy in the array, spawn them in using the coordinates of each spawn point marker in the Tiled app
        // , then set properties such as collision, scale, and animation play.
        //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
        // tyrano robot npc loop code
        enemyObjects.forEach(enemyObj => {
            const enemy = this.enemies.create(enemyObj.x, enemyObj.y, 'roboTyrano');
            enemy.setCollideWorldBounds(true);

            enemy.setScale(0.9, 0.9);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(50, 50);

            // the spritename for the object in Tiled
            enemy.tiledName = enemyObj.properties[0].value;
            // id number for the object in tiled
            enemy.tiledID = enemyObj.id;
            this.physics.add.collider(enemy, grasslayer);
            this.physics.add.collider(enemy, platformslayer);
            // Make the enemy body immovable (I implemented this because prior to this, the player was accidentally pushing the enemy when they collided!)
            enemy.body.immovable = true
            enemy.direction = 1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            enemy.play('robotrexright', true);
        });


        // this object layer handles all the ROBOT TRICERATOPS sprites instead.
        const objectLayer4 = map.getObjectLayer('RobotTriceraNPCs');
        const enemyObjects2 = objectLayer4.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'tcera'));
        this.enemies2 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });


        // triceratops robot npc loop code
        enemyObjects2.forEach(enemyObj => {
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
            this.physics.add.collider(enemy, grasslayer);
            this.physics.add.collider(enemy, platformslayer);
            enemy.body.immovable = true
            enemy.direction = -1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            enemy.play('robotriceraleft', true);
        });


        // this object layer handles all the ROBOT TRICERATOPS sprites instead.
        const objectLayer5 = map.getObjectLayer('RobotPterosNPCs');
        const enemyObjects3 = objectLayer5.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'pteros'));
        this.enemies3 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });


        // pterosaur robot npc loop code that sets physics properties for each ptero.  
        enemyObjects3.forEach(enemyObj => {
            const enemy = this.enemies3.create(enemyObj.x, enemyObj.y, 'roboPteras');
            enemy.setCollideWorldBounds(true);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(50, 50);
            // offset to fix the position of the collision box for this enemy type
            enemy.setOffset(50, 50);
            //enemy.setScale(0.24, 0.24);
            //enemy.setSize(500, 270);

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
            enemy.play('robotpterosright', true);
        });



        // collider between the player dino and the FOOD block that will get hit to trigger an item to emerge
        this.physics.add.collider(this.playerDino, this.blocksFoodGroup, (player,foodBlocksGroup) => {
            hitBlock(this,player,foodBlocksGroup);
        }, null, this);

        // Add a collider function to handle playerDino and tyrano robot collision
        this.physics.add.overlap(this.playerDino, this.enemies, (player, trex) => {
            hitEnemy(this, player, trex);
        }, null, this);

        // collider between playerDino and triceratops robots
        this.physics.add.overlap(this.playerDino, this.enemies2, (player, tricera) => {
            hitEnemy(this, player, tricera);
        }, null, this);

        // collider between playerDino and pterosaur robots
        this.physics.add.overlap(this.playerDino, this.enemies3, (player, ptero) => {
            hitEnemy(this, player, ptero);
        }, null, this);

        // collider between player and the spike objects group
        this.physics.add.overlap(this.playerDino,this.spikesGroup, (player, spikes) => {
            touchSpikes(this, player, spikes);
        }, null,this);
        
        // collider between player and food powerups
        this.physics.add.overlap(this.playerDino, this.foodsGroup,(player,food) => {
            touchPowerup(this,player,food);
        },null,this);

        // collider between players FIRE BREATH and enemies
        this.physics.add.overlap(this.fireBreathGroup,this.enemies, (fireBreathGroup, trex) => {
            fireHitsEnemy(this, fireBreathGroup, trex);
        }, null, this);

        this.physics.add.overlap(this.fireBreathGroup, this.enemies2, (fireBreathGroup, tricera) => {
            fireHitsEnemy(this, fireBreathGroup, tricera);
        }, null, this);        
        
        this.physics.add.overlap(this.fireBreathGroup, this.enemies3, (fireBreathGroup, ptero) => {
            fireHitsEnemy(this, fireBreathGroup, ptero);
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

        // for fireball projectile too (flag var)
        this.fireBallIsFiring = false;

        //Detect spacebar press and release. Handle events with two custom methods.
        this.input.keyboard.on('keydown-SPACE', () => handleSpaceDown(this)); 
        this.input.keyboard.on('keyup-SPACE', () => handleSpaceUp(this));

        // essential flag vars that handle different conditions relating to jumping, transformation of the player dino,  key input duration, text dialogue
        this.spaceDownTime = 0; // To track spacebar press duration 
        this.isJumping = false; // To check if the player is currently jumping
        this.maxJumpDuration = 500; // Maximum jump duration in milliseconds
        this.isTransformed = false; // check if the player dino has grown into its blue form (transformed form)
        this.invincibleDinoState = false; // becomes true (active) when player dino gets hit by an enemy while the player dino is in their blue form,
        // it will allow for the player to be invincible against any sort of damage from enemies (for a limited amount of time then resets to false). 

        // game project title being displayed on screen (TEMPLATE CODE, DELETE LATER)
        this.gameSampleText = this.add.text(0, 580, 'project dino work in progress made by Cranatis', {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        });

        this.gameSampleText.setScrollFactor(0);

        // keep gamesample text and world count text scrolling as the player moves through the level (so it appears they follow the player)
        this.currentWorldCountText = this.add.text(760, 10, `World 1-1`, {
            fontFamily: 'PressStart2P-Regular', fontSize: 25, color: '#ffffff',
            stroke: '#000000', strokeThickness: 6
        });

        this.currentWorldCountText.setScrollFactor(0);

        // initialize the high score correctly (to prevent undefined from appearing)
        if (this.registry.get('highScore') == undefined) {
            this.highScore = 0;
            this.registry.set('highScore', this.highScore);
        }
        else {
            // the high score integer counter (the number will be whatever the player finished with in the previous level run, this high score carries over between levels)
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

        // counter var that is incremented after the player finished a conversation with GEORGE WASHINGTON ONLY 
        // (this is important so the portal doesn't work until this counter is at least 1 indicating the player talked to washington at least once to get the coordinates they need)
        this.talkedToImportantNPC = 0;
    }
    

    update(){        
        //console.log(`The x position of the player is ${this.playerDino.x}`);
        //console.log(`The x position of the time portal is ${this.timePortals.getChildren().at(0).x}`);

        // constantly check that the fireball has left the screen boundaries and destroy it
        // when fireball goes past the left border of the current scrolling camera screen then extinguish it 
        this.fireBreathGroup.getChildren().forEach((currFireBall) => {
            if (currFireBall.x < this.cameras.main.worldView.x) {
                currFireBall.destroy();
                console.log("FIRE WAS EXTINGUISHED BECAUSE IT WENT BEYOND THE LEFT BORDER OF THE SCREEN!");
            }
        });
        
        // to activate easter egg, a new scene will appear (starry black sky with an I love you message to my girlfriend)
        if (this.cursors.up.isDown && (this.playerDino.x < 205)){
            console.log("Currently at an x position between 200 and 205.transitioning to easter egg scene now..");
            this.scene.pause(); // pause main level until you're finished spending time in the easter egg room
            this.scene.launch('EasterEgg');
        }

        // active time portal swirl animation
        this.timePortals.children.iterate(function (portal) {
            // time portal animation will simulate a swirling motion for the player to view
            portal.play('portalSwirl', true);
        });



        //  no conversations currently occurring between player or any NPC
        if (!this.activeConversation) {
            //console.log("not in active conversation right now.......");
            // I made a group (array) of dialogue speech clouds but in reality only one NPC will be talking (so only one speech cloud currently exists in dialogueGroup)
            // if I decide to add more speech clouds throughout the game then I will modify the group code to accomodate each dialogue cloud separately
            this.dialogueGroup.children.iterate(function (speechCloud) {
                // Start the 'speechPlaying' animation
                speechCloud.play('speechLoading', true);


            });
        }



        /* detect if player has gotten within a certain distance of certain npcs (using their x coordinate val),
        when they're close enough then a button prompt will appear that will allow the player to trigger
        a conversation with the NPC. */
        // washington is at index 5 in the npc group and carl is at index 0 (Refer to the humanNPCGroup initalization code above in create method for more info)
        let xPositionGWashington = this.humanNPCGroup.getChildren().at(5).x;
        let xPositionCarl = this.humanNPCGroup.getChildren().at(0).x;
        let xPositionTimePortal = this.timePortals.getChildren().at(0).x;

        // this branch is specifically for when the player is nearing the time portal at the end of the level (being careful because the portal is close to george washington NPC too)
        if ((this.playerDino.x > xPositionTimePortal - 20) && (this.playerDino.x < xPositionTimePortal + 30) && (this.talkedToImportantNPC > 0)){
            console.log("player is near the time portal and has talked to the important NPC at least ONCE.....now getting ready to trigger teleporation animation!");
            this.playerReachedPortal = true;


            // after a small delay, send the player to the next level
            this.time.delayedCall(1000, () => {
                // do a final check for determining whether the player should appear in their blue or green form at the start of the next level
                // carry over this flag var val into the next level
                if (this.isTransformed){
                    this.registry.set('isTransformed',true);
                }
                else{
                    this.registry.set('isTransformed',false);
                }

                this.scene.start('Level2');
            }, [], this);
        }

        // different branches, the first one is for when player is in the vicinity of george washington and second one is for when player is near Carl NPC character
        if ((this.playerDino.x > xPositionGWashington - 100) && (this.playerDino.x < xPositionGWashington + 100)){
            console.log("player is near george washington, ready to talk...");
           
            // detect the T key is being pressed down so the conversation between player and NPC can begin
            if (Phaser.Input.Keyboard.JustDown(this.keyT)){
                console.log("player has pressed the T key, beginning conversation with washington...");
                // setting this flag to be active means the speech cloud won't show the small dots on screen anymore 
                this.activeConversation = true;
                
                // increase this unique counter (by making it 1 then the portal to the next level should work, otherwise while its 0 the portal will not teleport the player to the next level , the player HAS to talk to the important npc at least once to proceed)
                this.talkedToImportantNPC += 1;

                //  a conversation has started with the NPC and player
                console.log("yes you are in active conversation right now.......");

                // quick update: I WILL add more speech clouds so I will create separate code blocks to handle each dialogue cloud separately (depending which NPC the player is talking to)
                // I directly access the dialogue cloud that I want to manipulate (for the corresponding NPC george washington) and trigger the conversation to play
                // if player is talking to a different npc in the game then I willl check their x position and retrieve a different dialogue cloud to play its animation like I did below

                // Start the george washington speech dialog animation (when the current loading animation ends)
                this.dialogueGroup.getChildren().at(0).play('speechPlaying', true);

                // optional: disable player movement and keyboard access until the conversation is finished (to prevent the player from ditching the npc as they're talking)
                this.playerDino.body.moves = false;
                this.input.keyboard.enabled = false;

                // put time delay before resetting conversation
                this.time.delayedCall(17000, () => {
                    // reset the bool flag so the conversation can be triggered again later
                    this.activeConversation = false;
                    //allow the player to move again, and enable full keyboard for player use again
                    this.playerDino.body.moves = true;
                    this.input.keyboard.enabled = true;
                }, [], this);
            }
        }
        else if ((this.playerDino.x > xPositionCarl - 100) && (this.playerDino.x < xPositionCarl + 100)){
            console.log("player is near carl, ready to talk...");

            // detect the T key is being pressed down so the conversation between player and NPC can begin
            if (Phaser.Input.Keyboard.JustDown(this.keyT)) {
                console.log("player has pressed the T key, beginning conversation with carl...");
                // setting this flag to be active means the speech cloud won't show the small dots on screen anymore 
                this.activeConversation = true;

                //  a conversation has started with the NPC and player
                console.log("yes you are in active conversation right now.......");

                // Start the carl speech dialog animation (when the current loading animation ends)
                this.dialogueGroup.getChildren().at(1).play('carlSpeechPlaying', true);

                // optional: disable player movement and keyboard access until the conversation is finished (to prevent the player from ditching the npc as they're talking)
                this.playerDino.body.moves = false;
                this.input.keyboard.enabled = false;

                // put time delay before resetting conversation
                this.time.delayedCall(17000, () => {
                    // reset the bool flag so the conversation can be triggered again later
                    this.activeConversation = false;
                    //allow the player to move again, and enable full keyboard for player use again
                    this.playerDino.body.moves = true;
                    this.input.keyboard.enabled = true;
                }, [], this);
            }
        }


        


        // Ensure the player will stop moving when necessary, such as during collision with enemies 
        if (!this.playerDino.body.moves) { 
            this.playerDino.setVelocity(0); // Bring velocity to 0, ensuring no more movement 
            return; // Exit early
        }

        // make sure player is transformed before checking their ability to use the fireball
        if (this.isTransformed){
            // when player presses down on a specific key, activate fireballs (only works when they are in their blue form)
            if (this.keyE.isDown && !this.fireBallIsFiring) {
                console.log("pressing E key on the keyboard");
                shootFireBalls(this);
                this.fireBallIsFiring = true;
            }

            // when the player lets go of the key above, then reset the flag that allows it to fire fireballs
            if (this.keyE.isUp) {
                this.fireBallIsFiring = false;
            }
        }

        // when the player is jumping, apply the correct jump physics
        if (this.isJumping) {
            console.log("player is JUMPING right now!!!");
            const holdDuration = this.time.now - this.spaceDownTime; 
            /**
             * Continuously calculates the holdDuration while the spacebar is held down and 
             * adjusts additionalForce accordingly. 
             * The Phaser.Math.Clamp function ensures the additional jump force doesn't exceed a certain maximum.
             * 
             */
            const additionalForce = Phaser.Math.Clamp(holdDuration * 2, 0, 134); // Adjust multiplier and max force as needed 
            
            // make sure the jump force doesnt keep increasing forever
            if (holdDuration < this.maxJumpDuration){
                this.playerDino.setVelocityY(-130 - additionalForce); // Apply additional force to the players jump  (the longer they held the spacebar key)
            }else{
                // when the spacebar hold duration surpasses the maximum jump duration then stop applying extra jump force after reaching the max duration and the character wont jump anymore (this prevents infinite jump boosting)
                this.isJumping = false; 
            }

        }

        // player pressing left ARROW or A letter key
        if (isLeftPressed(this.cursors,this.wasd)) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'left';
            // dino moving to the left (blue form)
            if(this.isTransformed){
                // blue dino is running left
                if (this.cursors.shift.isDown) {
                    console.log("running left in blue form....shift and left arrow key is being pressed");

                    this.playerDino.setVelocityX(-300).setFlipX(true);
                    // the code line below allows for proper animations to play when dino is moving to the left AND not jumping
                    if (this.playerDino.body.onFloor() && !this.isJumping) {
                        this.playerDino.play('blueLeft', true);
                    }
                }
                else {
                    // blue dino is walking left
                    console.log("walking left in blue form....left arrow key is being pressed");
                    this.playerDino.setVelocityX(-200).setFlipX(true);
                    if (this.playerDino.body.onFloor() && !this.isJumping) {
                        this.playerDino.play('blueLeft', true);
                    }
                }
            }
            else{
                // dino moving to the left (green form)
                // green dino is running left
                if (this.cursors.shift.isDown) {
                    console.log("running left in green form....shift and left arrow key is being pressed");
                    this.playerDino.setVelocityX(-300).setFlipX(true);
                    // the code line below allows for proper animations to play when dino is moving to the left AND not jumping
                    if (this.playerDino.body.onFloor() && !this.isJumping) {
                        this.playerDino.play('runLeftGreen', true);
                    }
                }
                else {
                    // green dino is walking left
                    console.log("walking left in green form....left arrow key is being pressed");
                    this.playerDino.setVelocityX(-200).setFlipX(true);
                    if(this.playerDino.body.onFloor() && !this.isJumping){
                        this.playerDino.play('walkLeftGreen', true);
                    }
                }
            }
            // player pressing right ARROW key or D letter key
        } else if (isRightPressed(this.cursors,this.wasd)) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'right';
            // dino moving to the right (blue form)
            if (this.isTransformed){
                // dino is running right
                if (this.cursors.shift.isDown) {
                    console.log("running right in blue form....shift and right arrow key is being pressed");
                    this.playerDino.setVelocityX(300).setFlipX(false);
                    // the code line below allows for proper animations to play when dino is moving to the right AND not jumping
                    if (this.playerDino.body.onFloor() && !this.isJumping) {
                        this.playerDino.play('blueRight', true);
                                        }
                }
                else {
                    // check if blue dino's invincible dino state is active, if so then during this temporary phase,
                    // play the revert animation while the dino is moving
                    if (this.invincibleDinoState){
                        console.log("walking right and hit by enemy...reverting to green form..")
                        // dino is walking right (but play the revert animation as they move)           
                        this.playerDino.setVelocityX(200).setFlipX(false);
                        this.playerDino.body.onFloor() && this.playerDino.play('dinoRevertAnim', true);
                    }
                    else{
                        console.log("walking right in blue form....right arrow key is being pressed");
                        // dino is walking right            
                        this.playerDino.setVelocityX(200).setFlipX(false);
                        // the code line below allows for proper animations to play when dino is moving to the right AND not jumping
                        if (this.playerDino.body.onFloor() && !this.isJumping) {
                            this.playerDino.play('blueRight', true);
                        }
                    }

                }
            }
            else{
                // dino moving to the right (green form)
                // dino is running right
                if (this.cursors.shift.isDown) {
                    console.log("running right in green form....right arrow key is being pressed");
                    this.playerDino.setVelocityX(300).setFlipX(false);
                    // the code line below allows for proper animations to play when dino is moving to the right AND not jumping
                    if (this.playerDino.body.onFloor() && !this.isJumping) {
                        this.playerDino.play('runRightGreen', true);
                    }
                }
                else {
                    console.log("walking right in green form....right arrow key is being pressed");
                    // dino is walking right            
                    this.playerDino.setVelocityX(200).setFlipX(false);
                    if (this.playerDino.body.onFloor() && !this.isJumping) {
                        this.playerDino.play('walkRightGreen', true);
                    }
                }
            }

        } 
        else {
            // dino standing still
            this.playerDino.setVelocityX(0);
            
            // when player dino is idle, if they are already at the end near the time portal then make sure their idle animation is the teleportation spritesheet anim
            if (this.playerReachedPortal){
                this.playerDino.body.moves = false;// disable player movement temporarily
                this.playerDino.anims.stop();
                if(this.isTransformed){
                    // play the teleport animation for the BLUE DINO to warp to the next level
                    this.playerDino.play('teleportDino2', true);

                } else{
                    // play the teleport animation for the GREEN DINO to warp to the next level
                    this.playerDino.play('teleportDino1', true);
                }
            }
            else{
                // player hasnt reached end portal yet so play their idle animations
                /* When the player dino is in their blue transformed form then change idle animation to blue idle animation*/
                if (this.isTransformed) {
                    // blue dino idle animation here
                    //console.log("standing idle in blue form.");
                    if (this.playerDino.body.onFloor() && (!this.isJumping) && this.playerDino.anims.currentAnim?.key !== 'blueIdle') {
                        this.playerDino.body.onFloor() && this.playerDino.play('blueIdle', true);
                    }
                }
                else {
                    // green dino idle animation here
                    //console.log("standing idle in green form.");
                    // else it hasnt transformed yet so keep playing the green dino idle animation instead (as long as the dino is on the floor and its current anim isnt currently idle already)
                    if(this.playerDino.body.onFloor() && (!this.isJumping) && this.playerDino.anims.currentAnim?.key !== 'idle'){
                        this.playerDino.play('idle', true);
                    }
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
            let numberOfSteps = 5; // could be set to 10,20,etc. to make the dinosaur move faster

            // x position will get updated in the correct direction each time
            enemy.x += numberOfSteps * enemy.direction;


            if (enemy.tiledID == 50) {
                // this block will handle the FIRST robot tyrano that appears near the beginning of the level.

                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 1400) {
                    enemy.direction = -1;
                    enemy.setFlipX(true);
                    enemy.play('robotrexleft',true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 1000) {
                    enemy.direction = 1;
                    enemy.setFlipX(false);
                    enemy.play('robotrexright',true);

                }
                // put Example movement logic here });
            }
            else if (enemy.tiledID == 42) {
                // this block will handle the SECOND robot tyrano that appears in the second half of the level.

                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 3750) {
                    enemy.direction = -1;
                    enemy.setFlipX(true);
                    enemy.play('robotrexleft',true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 3500) {
                    enemy.direction = 1;
                    enemy.setFlipX(false);
                    enemy.play('robotrexright', true);

                }
            }

        });

        // update the enemy robot triceratops position (constantly)
        this.enemies2.children.iterate(function (enemy) {
            if (!enemy.body.moves) {
                enemy.setVelocity(0); // bring velocity to 0, ensuring no more movement 
                return; // exit early
            }
            // initially each robo tricera enemy will move in the right direction
            let numberOfSteps = 3; // could be set to 10,20,etc. to make the dinosaur move faster

            // x position will get updated in the correct direction each time
            enemy.x += numberOfSteps * enemy.direction;

            if (enemy.tiledID == 49) {
                // this block will handle the FIRST robot triceratops that appears near the beginning of the level.

                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 1400) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotriceraleft', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 1000) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotriceraright', true);

                }
                // put Example movement logic here });
            }
            else if(enemy.tiledID == 47){
                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 3400) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotriceraleft', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 3000) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotriceraright', true);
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
            let numberOfSteps = 3; // could be set to 10,20,etc. to make the dinosaur move faster

            // x position will get updated in the correct direction each time
            enemy.x += numberOfSteps * enemy.direction;

            if (enemy.tiledID == 54) {
                // this block will handle the SECOND robot pterosaur that appears near the beginning of the level.

                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 3500) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpterosleft', true);
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 3000) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpterosright', true);

                }
            }
            // this block handles the first pterosaur near the beginning of the level
            else if (enemy.tiledID == 56){
                if (enemy.x >= 2000){
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpterosleft', true);
                }
                else if (enemy.x <= 1300){
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpterosright', true);
                }
            }
        });
    }
}
