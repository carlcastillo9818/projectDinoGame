/**
* Added list of tasks for rania to do (Resizing several image png files)
* after she finishes those then make sure to assign her these next tasks:
* draw new sprite frames to simulate a swirl effect on the time portal sprite,
* draw attack sprite for the main char,
* draw death sprite for the main char.
* 
* List of tasks for me to do:
* Work on adding mechanic so that player can press a button when standing near george washington to progress through the speech bubble conversation.
* Work on adding tutorials in-game (explaining the controls in the first level).
* Work on a functioning time portal that will respond when the player steps in front of it, by pulling the player into the center of the portal, player will be unable to
escape its gravity pull and then the portal animation will play (a swirling motion) and the player will enter the second level.   
* Work on adding bg music.
* Work on adding custom death sprites  for enemies
* Work on building a main menu screen (background, but you could add the text with code later)

*I still must  implement a button trigger mechanic that will roll out the next message when the player
* I also have to still work on the demo title screen on my ipads.


* 3/17 continued with what I was doing on March 15th, still working on NPC dialog box (cloud/bubble) appearing during important messages.  
* is done reading the NPCs current message and is ready to read the next message. Emily helped test the game level and suggested better positioning for some of
the platform and spike blocks so I moved them around in the Tiled app and the result was a better playing experience.

* 3/15 took a few days off due to changing jobs and now had the weekend to work on this game again. I have implemented a very basic algorithm
* that allows george washington to say a message upon collision with the player dino. I also created a basic speech cloud sprite in the level using a tool called piskel. 
* I must expand on this algorithm by allowing the text to wipe after a certain time, then having him say the next sentence in his long message, 
* and repeating this until he's exhausted his dialogue.  I must also implement a button trigger mechanic that will roll out the next message when the player
* is done reading the NPCs current message and is ready to read the next message. 
* I also have to still work on the demo title screen on my ipads.


* 3/10 and 3/11 continued working on implementing the algorithm for the dialog box between the dinosaur and george washington (text conversation). 
* 3/9 worked on the demo title screen on my ipad.

* 3/8 after a few days of taking a break, I returned to work on the game.  I started working on the dinosaur interacting with the famous character NPC 'george washington' at the
end of the first level and initiating a conversation through console log statements, later I'll implement a dialog box.  I also continued to work on the demo title screen for 
the game on my procreate drawing app on ipad.  

* 3/5  working on fixing the following glitch identified by game tester Emily : 
it involves the blue dino and triceratops enemy colliding but the tricera disappears instead of making the blue dino revert to its green form).
At 5:36PM I FIXED THE GLITCH!
I also implemented a custom property for the game sprite object to quickly access their spriteName property val from the Tiled app. 
I rearranged and added some game objects in the tiled app which now appear in the first level (more food items and the time portal now appears in the correct layer order).

* 3/3 started to implement the following mechanic: blue dino can jump and land on top of the ground enemies which will crush them. 
There are no enemies that can fall on top of the blue dino. At 12:19pm today, I have managed to implement a simple algorithm to accomplish this task,
although it might need some tweaking and optimization but the core functionality works. Imported a blue dino death sprite when the blue dino touches
the spikes in the level.   Imported a mint ice cream sprite collectible as a little request from
my game demo tester Emily.  I placed several ice cream, a bean, and pizza items into the first level for the player to collect. 

* 3/2 for next time, check the tasks above to see what you should implement next
* 2/28 and 3/2 Continued to implement and test the revert transformation algorithm, finally finished implementing it on March 2nd, 2025.

* 2/24 and 2/25 - started trying to implement my drawn algorithm into the game for invincible state of player dino when they change 
from blue form to green form after being hit by enemies, will continue testing this for the next week or so because I am very busy with my RL jobs.

* 2/23/25 - started brainstorming and drawing an algorithm for when player will temp. go "invisible/invincible" when hit in its blue form
before switching to its green form. Requires a flag variable. Also requires the invincible frame to run for a certain amount of time before ending,
this will ensure the player can move out of the enemy path or else the player will end up dying if they stay still after 
the invincible frames are done running.

* 2/17-2/18 - I uploaded January progress videos to linkedin page of the game project.
* 2/15/25 - trying to figure out what to do when dino gets hit and reverts to green form, 
the player should be given some time to be "invisible" so the enemy cant hurt it again for a short amount of time and player can move.

* 2/11/25 and 2/12/25 -  did more test runs of my game build to see how the fireball acts as the dino moves through the level and reaches the end.
Also implemented high score text displayed on top of screen that starts at 0 and increases as player collects more foods scattered throughout the 
level and defeats enemies in blue form, the text follows the player but stays in the top left corner.   

* 2/10/25 added the remaining enemies that can be destroyed by the blue ball from the player dino.  tested out the speed of the blue fireball and 
made adjustments to the velocity values.  now the metal enemies (t-rex, triceratops, and pterasaur) 
will all be destroyed by projectile blue fireball. 

* 2/8/25 added blue fireball projectile for the BLUE form of the player dino to launch and kill enemies with. Must continue testing this
with all enemies before proceeding to the next TODO task above. Blue fireball goes in same direction that player is facing and it can eliminate
the metal t-rex enemy (only one confirmed so far). Blue fireball onlly works when player is in blue evolved form (already coded this part).
* 
* 2/5/25 tested blue dino transformation, jump movement, and left/right movements with blue dino sprite sheet.
* can confirm all of them work but Rania needs to add new sprites for the jump, at the moment I'm just using
* the left/right sprite sheet for the jump animation. 
* 
* 2/1/25 Implemented a better transformation animation than yesterday.  Blue dinosaur appears when dino appears idle but
* I still have to import a blue dino sprite sheet for when the player moves left/right/and jumps.
* 
* 1/31/25 Continued to place food powerups into the level, making sure dinosaur can collect each of them.
* Implemented a transformation animation so the green dinosaur can transform into blue dinosaur sprite upon
* touching the powerups.
 
1/26/26 added 2 food powerups into the level, cleaned the game file by moving all characters' animations
into a separate file called Animations.js, and added a collider function that destroys the food powerups
when the player touches them.  


1/25/25 playing around with food powerup and having it interact with player

1/22/25 Started implementing food powerup static sprite into the game


1/20/25 troubleshooted the spikes issue from January 18th and improve the collider function.
I was able to change the collider function to overlap instead, which fixed all the issues from the past days.
In addition I adjusted the size of the collision boxes for the ceiling spike obstacles and I did another test run
which was successful.


1/18/25 worked on spikes collision with player, implemented a basic collider function
that works great when player is touching spikes that are on the ceiling of the level.  however
when the player is touching spikes that are on the bottom of the level, the collision behavior is not
correct yet.

1/13/25 converted spikes into an object layer in tiled (with three different spike types)
and tested out the level with the new code.  next thing I have to do is implement a collision
between this object layer and the player character.  player should be defeated by the spikes
if it touches the spikes.

1/12/25 started working on implementing collision logic for all spike objects that
touch the player.  I think the spike layer needs to be an OBJECT LAYER in tiled, not a tile layer.


1/11/25
implemented the collision logic for the triceratops and the pterasaur enemies and resized several of the sprite images.


1/5/25 - 1/10/25 extremely busy at work so I took week off from this project. now back to the game dev project again.


1/3/25
succesfully implemented a working collision between the player and enemy that works when
player is standing still, walking through, or running at the enemy t-rex.  I ran several tests
and can confirm its working.  Next time I will implement the collision logic for the triceratops
and the flying robot enemy as well.


1/2/25 Happy new year 2025! Good news, I reworked the collision overlap function and added
a subfunction called stopAllMovement.  I also found out the underlying problem with
the enemy still moving was because the UPDATE function has enemy movement code that
would keep running no matter what so I had to add a new case within the code that 
allowed the enemy to STOP once its body.moves had been disabled (it would get disabled when
stopAllMovement function was called).  The player dino can now collide with the enemy,
then their death animation will play, the player will jump up briefly like mario does
when hitting a goomba, and then the player will fall through the bottom of the level
and the enemy will stay still and not move anymore. the level will then restart
and the player will be able to move once again and the enemies will be moving again.
I only built this to handle the robo T-REX enemies so I will have to implement
more code to handle the other robo enemies as well (similar behavior).  The only
 thing that I still have to test is when the player is walking or running through
 the enemy, their death animation doesnt play but they DO fall through the bottom of the level
 so I must investigate how to fix this last issue then I will be able to apply
 the logic from this onto the other robo enemies and then finally I can work on something
 else besides collision code.  



12/28/24
Redoing collision code because its not working as expected so I am restarting from an empty function at this point.


12/27/24 I set the event handler to overlap instead of collider between the player character and the robo t-rex. I rearranged
the code inside the event handler method and also deleted some lines of code in there.  Now the player dino will fall through
the bottom when it touches the robo trex from the left side, top side, but I must check right side next.   I also have to clean
the code layout in the overlap method because its messy.


12/25/24
I still have to work on fixing the issue where the player  goes up in velocity but when they
touch the enemy again, they bounce up AGAIN which shouldn't happen.
        
12/22/24  Tested out the level further with the player char colliding with the robo t-rex enemies throughout the level to see 
how the collision events play out...

12/21/24 back from a busy week at my normal jobs....
Worked further on the collisionCallBack event handler, improving on the player and robo dino code when they collide with each other.
Consider whether playerDino.body.enable should be in the code or removed...

12/16/24
Started working on collisionCallBack event handler function for the player character vs the robot t-rex.  Player falls down the screen
if they touch the robo enemy. Must play around with death animation, physics, and also implement code to handle if the player
jumps on the robots head or their side then what should happen?).  After this is finished, I will test it and then repeat this 
whole collision process for the other enemies on the map too.


Ask rania to do the following tasks:
resize time portal sprite,
resize the human npcs, 
resize the horse npcs, 
resize all the robot enemy sprites, 
resize the spike sprites in the spike layer, 
resize the platforms sprites in the platform layer, 
resize the houses, trees, pole, and flags sprite layers.
draw new sprite frames to simulate a swirl effect on the time portal sprite, 
draw attack animations for the robot enemies,
draw death animation for the robot enemies.
draw attack animation sprites for the main char,
draw death animation for the main char.


12/14/24
Adjusted jump and movement for player character, changed size of triceratops enemies (will do the same for robo t rex
and robo pterosaur).  Changed some of the platforms.  


Keep test playing the level to see how it plays and fine tune any portions of the level. 
Work on collision events between main character and the enemy npcs and the spike platforms. 
Work on getting npcs to talk (george washington only or even other npcs too).  
Add music and sound effects to the level.  

12/9/24
Worked on optimizing jump controls for the player character, specifically controlling how high the player jumps
when the player puts more pressure on the space bar jump key.  Less pressure results in a smaller jump, this makes it
feel more like a traditional platformer game. Implemented new spikes to the level as well and adjusted size of enemies. 

FOR NEXT TIME: ask rania to resize time portal sprite img and add frames of animation for the swirl effect 
on the time portal sprite.

Keep test playing the level to see how it plays and fine tune any portions of the level. 
Work on collision events between main character and the enemy npcs and the spike platforms. 
Work on getting npcs to talk (george washington only or even other npcs too).  
Add music to the level.  


12/7/24
Worked on fine tuning the enemy npcs direction of movement and introduced a third enemy type -> pterosaur in the 
first level.
Added a basic time portal sprite that appears at the end of the level.
Cleaned up several pieces of  code including for the sky background layer to be implemented in a simpler way.



12/1/24
implemented multiple triceratops and tyrano enemy NPCs with their animations into the code and the Tiled app.
I also included custom wall boundaries for each npc so they can walk and turns around and changes direction (just like you did for the trex yesterday).


11/29/24  Implemented animation for the robot tyrano and imported the robot sprite into the game level 
using object layer and arrays via Phaser3 and Tiled working together.  Tested one robo tyrano in the level
and implemented direction code so the enemy will change direction after reaching a certain x position to the left
and to the right.  Tested multiple robo tyranos in the level and they appeared properly but for now I will limit it to one
robo tyrano enemy.

Still have to add robot pteras and triceras ENEMY npcs and the time portal object at the end of the level,
and three powerups scattered through the level
(or just one powerup for this level).  



11/23/24 Added at least one enemy robot tyrano NPCs. 

11/18 Continued adding NPC characters to the level 1 map such as soldiers, george washington, horses.

Still have to add robot dino enemies, and the time portal object at the end of the level, and three powerups scattered through the level
(or just one powerup for this level).  

Some of these will have to be animated, include several animation states for each character or object listed.



11/14 Continued adding NPC characters to the level 1 map such as farmers and horses.



11/11 to 11/13 busy with new job tasks and training


11/10/24 Started to add NPC characters such as human allies.  Basic sprites placed within the level by using the handy
object layer functionality in Tiled app and then importing the sprite images into phaser3 project.  The object layer in tiled
tells phaser3 where the sprite will be placed by using little red markers throughout the level that can only be seen in tiled app.
The different sprites get placed down on each red marker and are differentiated by their custom property 'spritename' value which could be
'carl' or 'farmer1' or something else.






11/5/24 Took a short break from working on the game due to some life events happening. Back to it now.  
Added normal and UPSIDE DOWN spikes into the level via tiled and in the JS code.
Added collision for all spikes (even the upside down ones).
Tested the platforming sections in a demo and
made proper adjustments to the collision so it all plays smoothly. 



10/30/24
Added more spikes to the level through the tiled app.  Must implement UPSIDE DOWN spikes into the level 
via Tiled and JS code.  THEN FOCUS ON ADDING COLLISION FOR ALL SPIKES (even the upside down ones).

After that, I will test out the platforming sections in a demo and
make proper adjustments so it all plays smoothly. Then it will be time to work on adding NPC characters such as human allies, 
robot dino enemies, and the time portal at the end of the level, and the three powerups scattered through the level
(or just one powerup for this level).  


10/26/24
Adjusted the rest of the level and now have enough space on the far right side to place the time portal later.
Added spikes blocks to the level but these still have to be added into the code itself (I only put them in through the TILED app).



10/24/24
Started adjusting and moving level blocks more to the left, to give more space to the end of the level.  


10/22/24  Added another house building and more block platforms.  Adjusted the size of the dino to scale better with the platforming objects.
Next things to add are the final set of blocks at the end of the level.  

10/20/24   Added block platforms, power pole platforms, tall platforms
and added new controls for the dinosaur to run if shift key is held down.
Next thing to add is the green house with the roof but you must decide if the roof should be collidable or not.

10/19/24  Added more platform blocks, changed the positioning of the dinosaur by altering its setSize (physics box) values,
added a house with roof, and added power pole.  Next time add the physical platforms to the power pole and keep adding rest of the
levels objects.

10/18/24  Adjusted dino spritesheet sprite positions so that the dinosaurs legs
can properly be positioend on platform blocks.  Keep working on this tomorrow

10/16/24  working on implementing the platform blocks/houses tilemaps and tilesets into the CODE files.
Look at what you did for the grass blocks when you made them collidable and also when you imported tilesheet and
tilemap files for the grass blocks.

10/15/24 Starting work on coding the first level again.  Checking all the code created so far
and adding more level sprites in the tilemap through the Tiled App.  Work on making the level
look as close to the sample level image that Rania provided in the google drive phase 2 -> level art assets ->
'level 1 prototype just a background' file.  I managed to implement a better spritesheet for the main char dino
that includes jump animations and walking animations together in one file.  I also implemented some platform block
images into the platform folder and implemented more houses in the background. I resized a lot of things to scale
properly with existing objects that were already in the level.


10/8/24 Ported the Github Repo (clone) into my Macbook Air to allow for
portable work to be done when I'm not able to use my Windows Desktop machine.
I'm still working on drawing new levels for the game (via my iPad) but I will return to coding the 
rest of the first level soon.

9/18/24 - Added more background items via layer and tilesets for the first level. Also figured out
how to set the world bounds and removed the invisible wall problem that I was having for the past few weeks.

early september until 9/10/24 -> worked on implementing main character, first level, physics, some animations, and
collision for tilemap layers.  CONTINUE WORKING ON ADDING SCENE OBJECTS INTO THE TILEMAP IN TILED APP.
Also continue working on adding character animations via Phaser js file.
-
This function encompasses all the code that makes up every aspect of the game (the events, the characters, animations,
physics, sounds, sprite graphics, and many custom functions).
*/

import { Scene } from 'phaser';
import { createAnimations } from './Animations.js';
export class Game extends Scene
{
    constructor ()
    {
        super('Game');
    }

    create ()
    {
        // print test statement - delete later
        console.log('Game.create');
        // create tilemap and add tileset imgs to it
        const map = this.make.tilemap({ key: 'map' });

        // Add the image layer from Tiled to the scene 
        let blueskyBG = this.add.image(0, 0, 'skybg'); 
        // Adjust the position and size of the background img layer if needed 
        blueskyBG.setPosition(2560, 320); 

        // in JS, objects are more like dictionaries/hash maps. 
        // in python and c++ they'd be instances of classes but here that is not the case

        // array of objects (tilesets in this case) used in the level
        const tilesets = [
            { name: 'Grass', img: 'grasstiles' },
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
            { name: 'roof 3', img: 'roof3' },
            { name: 'building 3', img: 'building3tiles' },
            { name: 'house 4', img: 'house4tiles' },
            { name: 'roof 4', img: 'roof4' },
            { name: 'Horizontal Rectangle', img: 'horizontalRect' },
        ];
        
        // add each tileset image of the array to the tilemap (which makes up the entirety of the level)
        tilesets.forEach(tileset => {
            map.addTilesetImage(tileset.name,tileset.img);
        }
        );

        // args for create layer will be the layers name in TILED app, 
        // the tileset var name, x position, y position
        const grasslayer = map.createLayer('grass-layer', map.getTileset('Grass'), 0, 0);
    
        //htpf means house,tree,power pole, flag
        const htpflayer = map.createLayer('housetreepoleflag-layer',[map.getTileset('America Flag'),
            map.getTileset('house1'), map.getTileset('Tree'),
            map.getTileset('house2'), map.getTileset('Pole Platform'),
            map.getTileset('building 3'), map.getTileset('house 4')],0,0);

        const platformslayer = map.createLayer('platforms-layer', [map.getTileset('Square Platform Lower'), 
            map.getTileset('Square Platform Upper'), map.getTileset('roof 2'), 
            map.getTileset('Pole 1'), map.getTileset('pole 2'), 
            map.getTileset('Pole 3'), map.getTileset('Rectangle Vertical'), 
            map.getTileset('roof 3'), map.getTileset('roof 4'), map.getTileset('Horizontal Rectangle')],0,0);
        
        grasslayer.setCollisionByProperty({ collides: true });
        platformslayer.setCollisionByProperty({collides:true});
        htpflayer.setCollisionByProperty({ collides: true });

        // debuging tilemap layer to see which tiles are set to collide....
        //place_variable_layer_name_here.renderDebug(this.add.graphics(), {
        //    tileColor: null, // Non-colliding tiles won't be drawn 
        //    collidingTileColor: new Phaser.Display.Color(243, 134, 48, 200), // Colliding tiles 
        //    faceColor: new Phaser.Display.Color(40, 39, 37, 150) // Colliding face edges
        //});

        // this object layer handles time sprite object layer
        const objectLayer6 = map.getObjectLayer('timePortal');
        const timePortalObjs = objectLayer6.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'portal'));
        this.timePortals = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });

        // create time portal obj array (although there will only be one time portal in this level)
        // adjust parameters such as collision and scale for the time portal until its just right 
        timePortalObjs.forEach(timePortalObj => {
            const portal = this.timePortals.create(timePortalObj.x, timePortalObj.y, 'timePortal');
            portal.setCollideWorldBounds(true);
            portal.setScale(0.35, 0.35);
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
            immovable:true
        });

        foodsLayer.objects.forEach((obj) => {
            let foodObj;
            if (obj.properties[0].value === 'pizza'){
                console.log("sprite picked was the pizza food item");
                foodObj = this.add.sprite(obj.x,obj.y,'foodPowerup');
            }
            else if (obj.properties[0].value === 'bean'){
                console.log("sprite picked was the bean food item");
                foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup2');
            }
            else if (obj.properties[0].value === 'mintIceCream') {
                console.log("sprite picked was the mint ice cream food item");
                foodObj = this.add.sprite(obj.x, obj.y, 'foodPowerup3');
            }

            // Adjust the sprite's origin to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center (more appropriate for the food bean but maybe change if using a different food)
            foodObj.setOrigin(0.5);

            // created two custom properties for the game object
            // first custom property to the sprite object (useful for identifying id number, maybe delete this property later)
            foodObj.tiledID = obj.id;
            // second custom property (identifying which specific food that the current object is acting as)
            foodObj.spriteName = obj.properties[0].value;

            //console.log(`Sprite name is : ${foodObj.spriteName}`);

            // enable physics for each food item
            this.physics.add.existing(foodObj);

            // add each new food obj to the physics group for collision purposes later!
            this.foodsGroup.add(foodObj);
        });
    

        this.foodsGroup.getChildren().forEach((currFood) => {
            // by enabling physics body for the foods, they can be affected by collisions
            currFood.body.enable = true;
            currFood.setScale(0.20,0.20);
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

        this.humanNPCGroup.getChildren().forEach((currHuman) => {
            // by enabling physics body for the human npcs, they can be affected by collisions
            if (currHuman.spriteName === "gwashington"){
                console.log("enabling physics for the george washington human obj sprite.");
                currHuman.body.enable = true;
            }
            //currHuman.setScale(0.20, 0.20); delete this later if you arent gonna change the size of the humans..

        });

        // delete these debug statements, i just put them here originally to figure out where in the array the george washington obj was located.
        // console.log("Hey you out there in the cold getting lonely getting old!!!!");
        // console.log(this.humanNPCGroup.getChildren().at(5).spriteName);
        // console.log(`x position: ${this.humanNPCGroup.getChildren().at(5).x}`);
        // console.log(`y position: ${this.humanNPCGroup.getChildren().at(5).y}`);
        // console.log("HEY JUDE! DONT MAKE IT BAD, TAKE A SAD SONG AND MAKE IT BETTER");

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
            immovable: true
        });

        // add the speech cloud object layer from tiled into phaser3 and activate physics properties for it
        dialogueLayer.objects.forEach((tiledCloudObj) => {
            let cloudSprite;
            if (tiledCloudObj.properties[0].value === 'cloud1'){
                cloudSprite = this.add.sprite(tiledCloudObj.x,tiledCloudObj.y, 'speechBubble');
                console.log("sprite picked was the cloud1 sprite");
            }

            // Adjust the sprite's origin to match the Tiled object's position 
            // using 0 as arg will set the sprites position to its top left corner
            // using 0.5 will set the sprites position to its center (decide based on which one looks better to you)
            cloudSprite.setOrigin(0.5);


            // created two custom properties for the game object
            // custom property (identifying which specific cloud bubble that the current object is)
            cloudSprite.spriteName = tiledCloudObj.properties[0].value;

            console.log(`current sprite loading in is ${cloudSprite.spriteName}`); // delete these console log debug statements later

            // enable physics for each human item
            this.physics.add.existing(cloudSprite);

            // add each new dialogue cloud obj to the physics group
            this.dialogueGroup.add(cloudSprite);
        })


        this.dialogueGroup.getChildren().forEach((currSpeechCloud) => {
            // by enabling physics body for the speech cloud npcs, they can be affected by collisions (if needed, otherwise delete this later)
            if (currSpeechCloud.spriteName === "cloud1") {
                console.log("enabling physics for the cloud1 object.");
                currSpeechCloud.body.enable = true;
            }
            //currSpeechCloud.setScale(0.20, 0.20); delete this later if you arent gonna change the size of the speech text bubbles..
        });

        // load in all animations for all characters here
        createAnimations(this.anims);

        //the creation of a Physics Sprite and the creation of some animations that it can use.
        /* The sprite was created via the Physics Game Object Factory (this.physics.add) 
        which means it has a Dynamic Physics body by default. */
        // 130 (x pos) puts you at beginning of level
        // 4847 or 4100 (x pos) puts you at end of level
        // 2000 (x pos) right before the first set of spikes
        // when creating a sprite that will be used in create() and other methods then use 'this' to attach it to scene instance
        this.playerDino = this.physics.add.sprite(130, 505, 'dino1');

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
        this.playerDino.setSize(200, 300); // original was 263,420 (width and height)
        //setScale - Sets the scale of this Game Object (Vertical and horizontal) 
        // -- this is like changing the actual sprite size!
        this.playerDino.setScale(0.26, 0.26);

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
            enemy.setScale(0.24, 0.24);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(200, 350);
            enemy.tiledID = enemyObj.id
            this.physics.add.collider(enemy, grasslayer);
            this.physics.add.collider(enemy, platformslayer);
            // Make the enemy body immovable (I implemented this because prior to this, the player was accidentally pushing the enemy when they collided!)
            enemy.body.immovable = true
            enemy.direction = 1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            enemy.play('robotrexright');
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
            enemy.setScale(0.19, 0.19);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(450, 220);
            //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
            enemy.tiledID = enemyObj.id
            this.physics.add.collider(enemy, grasslayer);
            this.physics.add.collider(enemy, platformslayer);
            enemy.direction = -1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            enemy.play('robotriceraleft');
        });


        // this object layer handles all the ROBOT TRICERATOPS sprites instead.
        const objectLayer5 = map.getObjectLayer('RobotPterasNPCs');
        const enemyObjects3 = objectLayer5.objects.filter(obj => obj.properties.some(prop => prop.name === 'spritename' && prop.value === 'pteras'));
        this.enemies3 = this.physics.add.group({
            classType: Phaser.Physics.Arcade.Sprite
        });


        // pterasaur robot npc loop code that sets physics properties for each ptera.  
        enemyObjects3.forEach(enemyObj => {
            const enemy = this.enemies3.create(enemyObj.x, enemyObj.y, 'roboPteras');
            enemy.setCollideWorldBounds(true);
            enemy.setScale(0.24, 0.24);
            // custom physics size (the internal size or the pink box you see in the debug mode)
            enemy.setSize(500, 270);
            //  note: you can use the enemyObj arg to access properties of objects from the Tiled app. (check enemy.tiledID line to see example)
            enemy.tiledID = enemyObj.id
            enemy.direction = -1; // symbolizes the direction enemy will go in, 1 for right, -1 for left
            /**
            This property determines whether the body is affected by world gravity. Setting it to false means the body will ignore gravity.
             */
            enemy.body.allowGravity = false;
            enemy.play('robotpterasright');
        });

        // Add a collider function to handle playerDino and tyrano robot collision
        this.physics.add.overlap(this.playerDino, this.enemies, this.hitEnemy, null, this);
        // collider between playerDino and triceratops robots
        this.physics.add.overlap(this.playerDino, this.enemies2, this.hitEnemy, null, this);
        // collider between playerDino and pterasaur robots
        this.physics.add.overlap(this.playerDino, this.enemies3, this.hitEnemy, null, this);

        // collider between player and the spike objects group
        this.physics.add.overlap(this.playerDino,this.spikesGroup, this.touchSpikes, null,this);
        
        // collider between player and food powerups
        this.physics.add.overlap(this.playerDino, this.foodsGroup,this.touchPowerup,null,this);

        // collider between players FIRE BREATH and enemies
        this.physics.add.overlap(this.fireBreathGroup,this.enemies, this.fireHitsEnemy, null, this);
        this.physics.add.overlap(this.fireBreathGroup, this.enemies2, this.fireHitsEnemy, null, this);
        this.physics.add.overlap(this.fireBreathGroup, this.enemies3, this.fireHitsEnemy, null, this);
        
        // collider between player and celebrity famous human NPC character (there is only one special NPC for this level)
        this.physics.add.overlap(this.playerDino, this.humanNPCGroup, this.talkToFriendNPC, null, this);

        /**
         * This populates the cursors object with four properties: up, down, left, right, 
         * that are all instances of Key objects. Then all we need to do is poll these in 
         * our update loop.
         */
        this.cursors = this.input.keyboard.createCursorKeys();
        // check for custom keyboard keys (that arent arrow or shift or space by using the code below)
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
        this.HighScoreText = this.add.text(0, 0, `High Score \n ${this.HighScore}`, { fontFamily: 'Arial Black', fontSize: 25, color: '#ffffff', 
            stroke: '#000000', strokeThickness: 8});

        // keep score text fixed on the screen (ignoring camera movement), this means as the player moves through the level, 
        //the high score text will stay on the top right corner or wherever it was initially placed
        this.HighScoreText.setScrollFactor(0);

        // flag var that activates when the player and george washington engage in a dialogue but if not talking then it will be set to inactive.
        this.activeConversation = false;

        // conversation text being displayed on screen (continue working on this, i started working on it 3/10/25)
        this.georgeWashingtonDialog = this.add.text(4750, 240, `...`, {
            fontFamily: 'Arial Black', fontSize: 20, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8
        });
        this.georgeWashingtonDialog.setShadow(2, 1, '#000', 0, true, true);

    }

    /* this function will trigger a conversation to occur between the player character and famous NPC character (first level has George Washington),
    the conversation will eventually end after button interactions with the speech bubble and then the player can proceed to finish the level afterwards.*/
    talkToFriendNPC(playerDino, friendNPC){
        console.log("player is interacting with friend npc overlap colliding!!!!!");
        this.activeConversation = true; // player and washington have collided so they're going to be talking together now

        /* PSEUDOCODE - delete this later if you want
        what SHOULD HAPPEN?
        1) Player needs to get close to the NPC in one of two ways : 
           a) When they are a certain amount of pixels nearby (to the left or to the right of the NPC) 
           b) When the player is overlapping with the NPC character,
       
             ---->  The NPC conversation will begin if the player clicks a certain button (you can decide which button).
                    Conversation will occur within a speech cloud/bubble and to proceed reading the next message, the player will click the button from earlier.
                    The NPC will give useful info about coordinate values that will help the player character find their dino family. The NPC will also
                    talk like the real life person they're based on, maybe saying some quotes or talking in a similar vocabulary.
                    
        3) After the conversation ends, the speech bubble will close or go back to just saying '...' and then the player can proceed to the end of the level.
        
        
        The time portal collision code will be handled separately in a different function.  */
        if (this.activeConversation){
            // First, make sure the only NPC that reacts to the collisions is George Washington (the other ones can be ignored)
            if (friendNPC.spriteName === "gwashington") {
                // string that will display in the speech dialogue bubble (aka box)
                //const message = "Hello Rex, my name is George Washington. I was told of your arrival by the man who kidnapped your family, he wanted me to fight you but frankly I'm not much of a fighter these days.  My country has requested that I serve as their first president and so I will do my first good act as president by providing you with what I believe is one of coordinate numbers left behind by that weird scientist.  I couldn't get the other numbers because after he showed me where he was heading on his map, he destroyed the map with the coordinates that were written then teleported away like something I've never seen before.  I could only remember the first coordinate number, my apologies.  The number I have for you is '3', make sure to write it down, you'll have to obtain 8 more numbers to reach his hidden location.";
                const message = "Hello Rex";
                // use array (list) to store all the characters in the string (and spread operator ... can be used to spread characters into the array)
                const characterArray = [...message];
                
                // this var represents the timing for the first letter of the message to print at (in seconds)
                let timingInSeconds = 1000;

                // local string var that will hold the string that contains every character thats being printed over various timings
                let fullMessageBuilt = "";

                // 1B scenario 
                // go through the array of characters that make up the message, printing each letter one by one so the dialogue looks like its slowly being
                // spoken by the character NPC in their dialog cloud bubble box
                for (let i = 0; i < characterArray.length; i++){
                    // during each iteration, concatenate the current element from the array into the string var that will end up containing the entire message after the loop is completed
                    fullMessageBuilt += characterArray[i];
                    // conversation text being displayed on screen via Phaser text object
                    this.setTimedDialogueText(fullMessageBuilt,timingInSeconds);
                    // update the timing for the next char that will be printed (so that each character is being typed out one by one)
                    timingInSeconds += 290;
                }
                // this delay will allow some time before the flag var gets reset and george washingtons conversation with player resets too.
                this.time.delayedCall(1000000, () => {
                    this.activeConversation = false;
                }, [], this);
            }
        }
    }

    // this function will be called in a loop and each call will gradually display the full message from the friendly NPC that talks to the player.
    setTimedDialogueText(msg,timing){
        // wait for a time delay before printing out the work in progress message
        this.time.delayedCall(timing, () => {
            this.georgeWashingtonDialog.setText(msg);
        }, [], this);
    }

    /* this function will cause a POWER-UP item to disappear when player interacts with that
    specific powerup item (the other ones will still exist in the level until player touches them too).

    Be careful how you use the food parameter vs using this.foodsGroup.  The parameter will let you
    do operations on a SINGLE food powerup but bringing the entire arcade group will let you do operations
    on all the food powerups at the same time...*/
    touchPowerup(playerDino,food){
        console.log("PLAYER TOUCHED A POWERUP....POWERUP NOW BEING DELETED");
        // my pseudocode (steps)
        // if player is in its green form then collect food powerup (and add a certain number of score points to score counter)
        // then food gets destroyed(disappears) after being collected,
        // then it starts a new animation (the transformation) turning into its blue dino form (like mario turning into SUPER mario).
        // player can move again after its in blue form
        if (!this.isTransformed){
            food.destroy();
            this.HighScore += 100;
            this.HighScoreText.setText(`High Score\n${this.HighScore}`);

            // only allow the player to transform if they collect the greatest food item (pizza)
            // for other food items, simply increase the high score and ignore transformation (beans, ice cream, etc).
            if(food.spriteName === "bean"){
                console.log("you collected a bean!");
            }
            else if(food.spriteName === "mintIceCream"){
                console.log("you collected the mint ice cream!");
            }
            else{
                console.log("you collected a PIZZA, THE BEST FOOD!");
                console.log("dino is in its green form...turning to blue dino now...");
                console.log("stop playing current animation and switch to evolving animation");
                playerDino.anims.stop();
                this.isTransformed = true; // check if the player is evolving into its next form
                playerDino.setVelocityX(0);
                playerDino.body.moves = false;
                playerDino.anims.play('evolveDino'); // play the evolving animation here

                // players idle animation and movement animations should now be based on the blue dinosaur spritesheet
                // I went in the update method and added the new dino blue form movement animations to take priority after player collects powerup 

                // delay player movement until animation is finished then resume the movement 
                // (and player dino should now be in their blue form)
                this.time.delayedCall(800, () => {
                    console.log("evolve animation finished playing, re-enabling movement..");
                    playerDino.body.moves = true;
                }, [], this);
            }
        }
        else{
            // if player is already in its blue form then 
            // food gets destroyed after being collected
            // and collect the powerup, add score points to score counter
            // nothing about the players appearance changes
            console.log("dino is already in blue form so no transformation will occur!");
            food.destroy();
            this.HighScore += 100;
            this.HighScoreText.setText(`High Score\n${this.HighScore}`);
            
        }

    }


    // this function handles the event in which the player collides with spikes obstacles
    touchSpikes(playerDino){
        console.log("player collided with a set of spikes somewhere in the level");

        // for the blue dino, initiate the blue death animation, otherwise just play the green dino animation as normal
        if (this.isTransformed){
            // green dino death anim plays below
            if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key != 'blueDie') {
                // Disable collision on every side of the players collision box within the world bounds 
                playerDino.setCollideWorldBounds(false);
                playerDino.body.checkCollision.up = false;
                playerDino.body.checkCollision.down = false;
                playerDino.body.checkCollision.left = false;
                playerDino.body.checkCollision.right = false;

                playerDino.anims.stop(); // stop the current animation
                playerDino.anims.play('blueDie', true); // play death animation

                // make player rise up a little bit  then drop by using velocity and gravity during their death animation
                playerDino.setVelocityY(-275);

                // make spikes non physical so the player can pass through them and not bounce on them a second time (for any spikes that the player falls on top of)
                this.passThroughSpikes();

                //keyboard will not work during this time until game restarts   
                this.input.keyboard.enabled = false;

                // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
                this.cursors.left.isDown = false;
                this.cursors.right.isDown = false;

                this.time.delayedCall(2000, () => {
                    // during delay...the scene restarts, 
                    // and then the player can be moved once again with keyboard controls
                    this.scene.restart();
                    this.input.keyboard.enabled = true
                }, [], this);

            }
        }
        else{
            // green dino death anim plays below
            if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key != 'die'){
                // Disable collision on every side of the players collision box within the world bounds 
                playerDino.setCollideWorldBounds(false);
                playerDino.body.checkCollision.up = false;
                playerDino.body.checkCollision.down = false;
                playerDino.body.checkCollision.left = false;
                playerDino.body.checkCollision.right = false;

                playerDino.anims.stop(); // stop the current animation
                playerDino.anims.play('die', true); // play death animation

                // make player rise up a little bit  then drop by using velocity and gravity during their death animation
                playerDino.setVelocityY(-275);


                // make spikes non physical so the player can pass through them and not bounce on them a second time (for any spikes that the player falls on top of)
                this.passThroughSpikes();

                //keyboard will not work during this time until game restarts   
                this.input.keyboard.enabled = false;

                // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
                this.cursors.left.isDown = false;
                this.cursors.right.isDown = false;

                this.time.delayedCall(2000, () => {
                    // during delay...the scene restarts, 
                    // and then the player can be moved once again with keyboard controls
                    this.scene.restart();
                    this.input.keyboard.enabled = true
                }, [], this);
                
            }
        }

        
    }

    // this function handles the event in which player (blue or green form) collides with any robot enemies (3 different enemies)
    hitEnemy(playerDino, enemy) {
        // enemy tiled ID property is linked to the object ID property in the Tiled app
        // for example, if it says enemy 49 then it really means the first triceratops in the level
        // which has ID number 49 assigned to it in the properties page on the Tiled application.

        console.log(`Player collided with enemy #${enemy.tiledID}!`); // Add collision handling logic here

        // blue dino logic
        /*
        Work on adding mechanic so player dino (blue form) can take a hit from enemies if the blue dino 
        is hit from left side or right side which will cause it to 
        revert to its green form.  if blue dino lands on top of the enemy then 
        the enemy should be destroyed. There are no enemies that can fall
        on top of the blue dino so don't worry about that.
        */

        if (this.isTransformed){
            // test check for collisions - delete later
            console.log("dino is in BLUE FORM");
            
            // body.checkCollision.(someDirection) is meant to be used for enabling and disabling collision borders, thats it.
            // Solution 1: use body.blocked.(someDirection) to check if there's a collision occurring in some specific border of the collision box of a game object,
            // Solution 2: check that the player is above the enemy on the Y Axis (a smaller y value) so the jump smash works as intended. (compare y values)
            // for solution 2, also make sure that the players jump height (y) is less than the enemys height (y) as well as 100 extra pixels so that way the
            // player doesnt kill the enemy while they're both standing on the same platform (this is possible because technically the dinosaur is taller so its y value is bigger than some enemies' y value)
            // upon a special collision case -> when players bottom collide border touches enemy in blue form, then destroy enemy
            
            // quick update 3/3/25 at 5:57pm, I added a second condition here to make sure that the player doesnt KILL an enemy while its in the middle of dying and falling down the level
            if ((playerDino.y < enemy.y - 50) && (playerDino.anims.currentAnim.key != 'blueDie')){
                console.log("player has landed on top of the enemy");
                console.log(`players y height value was ${playerDino.y} and enemy y height value was ${enemy.y}`)
                enemy.destroy();
                this.HighScore += 300;
                this.HighScoreText.setText(`High Score\n${this.HighScore}`);
            }
            else{
                console.log("dino has collided with some enemy from either the right or left side");

                this.invincibleDinoState = true; // set player dino's invincible state to be active (to take a free hit from enemies)

                // allows the player dino to move left and right through the enemy while they're reverting to green form (temporarily) 
                playerDino.body.checkCollision.left = false;
                playerDino.body.checkCollision.right = false;

                // delay player movement until animation is finished then resume the movement 
                // (and player dino should now be in their green form)
                this.time.delayedCall(2000, () => {
                    console.log("revert form animation finished playing, re-enabling movement..");
                    this.isTransformed = false; // player is no longer be in its transformed state
                    this.invincibleDinoState = false; // players invincible state has finished
                    playerDino.body.checkCollision.left = true;
                    playerDino.body.checkCollision.right = true;
                }, [], this);

            }
            
            // at this point, the players idle animation and movement animations should now be
            // based on the green dinosaur spritesheet (until they collect another food item)

        }
        else{
            // Green dino logic
            // check if the current animation key isnt the death animation ( walking, standing still, or something else)
            if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key !== 'die') {

                this.stopAllMovement(); // shut down all movements between player and enemy

                // Disable collision on every side of the players collision box (within world bounds)
                playerDino.setCollideWorldBounds(false);
                playerDino.body.checkCollision.up = false;
                playerDino.body.checkCollision.down = false;
                playerDino.body.checkCollision.left = false;
                playerDino.body.checkCollision.right = false;

                playerDino.anims.stop(); // stop the current animation
                playerDino.anims.play('die', true); // play death animation

                // make player rise up a little bit  then drop by using velocity and gravity during their death animation
                playerDino.setVelocityY(-375);

                //keyboard will not work during this time until game restarts
                this.input.keyboard.enabled = false;

                // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
                this.cursors.left.isDown = false;
                this.cursors.right.isDown = false;

                // Add a delay before stopping the player's movement 
                this.time.delayedCall(2000, () => {
                    // during delay the players body wont be able to move anymore, the scene restarts, 
                    // and then the player can be moved once again with keyboard controls
                    playerDino.body.moves = false;
                    this.scene.restart();
                    this.input.keyboard.enabled = true
                }, [], this);
            }
        }
    }


    // this function shuts down all player and enemy movements (to be used with hitEnemy overlap function)
    stopAllMovement() { 
        // Stop player movement 
        this.playerDino.setVelocity(0); 

        // Stop all enemies movement
        let enemyGroups = [this.enemies,this.enemies2,this.enemies3];
        
        // cycle through all physics arcade enemy sprite groups and stop them from moving
        enemyGroups.forEach(currentEnemy => {
            currentEnemy.children.iterate(function (enemy) {
                if (enemy) {
                    console.log("STOPPING ENEMY MOVEMENT NOW!!!");
                    enemy.setVelocity(0);
                    enemy.body.moves = false;
                    enemy.anims.stop();
                }
                else {
                    console.log("current enemy child does not exists");
                }
            }, this);
        })
 
    }

    // this function disables all sides of collision from spike objects (to be used with touchSpikes collision function)
    passThroughSpikes(){
        console.log("calling passThroughSpikes method");
        this.spikesGroup.children.iterate(function (currentSpike){
            if (currentSpike){
                console.log("disabling spike physical body so player can go through it (if its a bottom spike obstacle)");
                currentSpike.body.checkCollision.up = false;
                currentSpike.body.checkCollision.down = false;
                currentSpike.body.checkCollision.right = false;
                currentSpike.body.checkCollision.left = false;

            }
            else{
                console.log("current spike obj does not exist");
            }
        },this);
    }

    // these two custom functions handle the player jump event
    // when the player presses down on the spacebar, records the start time and sets the jump state to be active
    handleSpaceDown() {
        if (this.playerDino.body.onFloor()) {
            this.spaceDownTime = this.time.now; // Record the time the spacebar is pressed 
            this.isJumping = true; // Player has started jumping
            this.playerDino.setVelocityY(-130); // Initial jump force 
            if(this.isTransformed){
                // play jump animation for blue dino form
                this.playerDino.play('blueJump',true);
            }
            else{
                this.playerDino.play('jump', true); // play jump animation for green dino form
            }
        }
    } 
    
    // when the player is done jumping and lets go of the spacebar bring them back down
    handleSpaceUp() { 
            this.isJumping = false; // Reset the jumping state 
    }

    // this function handles when the fireball projectiles emerge from the player and moves in a certain direction
    shootFireBalls(){
        console.log("firing fireballs from blue dino now!");
        const fire = this.fireBreathGroup.create(this.playerDino.x, this.playerDino.y, 'blueFireBall');
        // adjust properties of the projectile below..
        fire.setScale(0.2,0.2);

        // a check to ensure the fireball goes in the same direction the player last moved
        if (this.playerDino.facing === 'left'){
            fire.setFlipX(true);
            // if the player is holding shift down then make the fireball shoot out faster than the player is running.
            if(this.cursors.shift.isDown){
                fire.setVelocityX(-500);
            }
            else{
                // player isnt holding shift down (so they must be walking instead..)
                fire.setVelocityX(-300);
            }
        }
        else{
            // player is facing right (or some other direction that isnt 'left')
            fire.setFlipX(false);
            // if the player is holding shift down then make the fireball shoot out faster than the player is running.
            if (this.cursors.shift.isDown) {
                fire.setVelocityX(500);
            }
            else {
                // player isnt holding shift down (so they must be walking instead..)
                fire.setVelocityX(300);
            }
        }

    }

    // this function handles when fireballs collide with the enemies and score will increase
    fireHitsEnemy(fireBall,enemy){
        fireBall.destroy();
        enemy.destroy();
        this.HighScore += 100;
        this.HighScoreText.setText(`High Score\n${this.HighScore}`);
        console.log("fireball HIT an enemy");
    }

    update(){
        //debug statement delete later
        //console.log(`The x position of the player is ${this.playerDino.x}`); 

        if(!this.activeConversation){
            this.georgeWashingtonDialog.setText("...");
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
            if (holdDuration < this.maxJumpDuration){
                this.playerDino.setVelocityY(-130 - additionalForce); // Apply additional force 
            }else{
                this.isJumping = false; // stop applying extra jump force after reaching the max duration, 
                //the character wont jump anymore
            }

        }

        // player pressing left ARROW key
        if (this.cursors.left.isDown) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'left';
            // dino moving to the left (blue form)
            if(this.isTransformed){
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
            else{
                // dino moving to the left (green form)
                // dino is running left
                if (this.cursors.shift.isDown) {
                    console.log("running left in green form....shift and left arrow key is being pressed");
                    this.playerDino.setVelocityX(-300).setFlipX(true);
                    // the code line below allows for proper animations to play when dino is moving to the left AND touching a floor
                    this.playerDino.body.onFloor() && this.playerDino.play('left', true);
                }
                else {
                    // dino is walking left
                    console.log("walking left in blue form....left arrow key is being pressed");
                    this.playerDino.setVelocityX(-200).setFlipX(true);
                    this.playerDino.body.onFloor() && this.playerDino.play('left', true);
                }
            }
            // player pressing right ARROW key
        } else if (this.cursors.right.isDown) {
            // a check to ensure the game knows which direction the player is facing
            this.playerDino.facing = 'right';

            // dino moving to the right (blue form)
            if (this.isTransformed){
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
                        this.playerDino.body.onFloor() && this.playerDino.play('blueRight', true);
                    }

                }
            }
            else{
                // dino moving to the right (green form)
                // dino is running right
                if (this.cursors.shift.isDown) {
                    console.log("running right in green form....right arrow key is being pressed");
                    this.playerDino.setVelocityX(300).setFlipX(false);
                    // the code line below allows for proper animations to play when dino is moving to the right AND touching a floor
                    this.playerDino.body.onFloor() && this.playerDino.play('right', true);
                }
                else {
                    console.log("walking right in green form....right arrow key is being pressed");
                    // dino is walking right            
                    this.playerDino.setVelocityX(200).setFlipX(false);
                    this.playerDino.body.onFloor() && this.playerDino.play('right', true);
                }
            }

        } 
        else {
            // dino standing still
            this.playerDino.setVelocityX(0);
            
            /* When the player dino is in their blue transformed form then change idle animation to blue idle animation*/
             if (this.isTransformed){
                 console.log("standing idle in blue form.");
                 // players animations will now be based on the blue dinosaur spritesheet
                 // start with idle animation here
                this.playerDino.body.onFloor() && this.playerDino.play('blueIdle', true);    
             }
             else{
                console.log("standing idle in green form.");
                 // else it hasnt transformed yet so keep playing the green dino idle animation instead
                 this.playerDino.body.onFloor() && this.playerDino.play('idle', true);    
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
                    enemy.play('robotrexleft');
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 1000) {
                    enemy.direction = 1;
                    enemy.setFlipX(false);
                    enemy.play('robotrexright');

                }
                // put Example movement logic here });
            }
            else if (enemy.tiledID == 42) {
                // this block will handle the SECOND robot tyrano that appears in the second half of the level.

                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 3750) {
                    enemy.direction = -1;
                    enemy.setFlipX(true);
                    enemy.play('robotrexleft');
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 3500) {
                    enemy.direction = 1;
                    enemy.setFlipX(false);
                    enemy.play('robotrexright');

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
                    enemy.play('robotriceraleft');
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 1000) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotriceraright');

                }
                // put Example movement logic here });
            }
            else if(enemy.tiledID == 47){
                // when the robo reaches the right boundary then reverse its direction to the left
                if (enemy.x >= 3400) {
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotriceraleft');
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 3000) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotriceraright');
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
                    enemy.play('robotpterasleft');
                }
                // when robo reaches the left boundary then reverse its direction to the right
                else if (enemy.x <= 3000) {
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpterasright');

                }
            }
            // this block handles the first pterosaur near the beginning of the level
            else if (enemy.tiledID == 56){
                if (enemy.x >= 2000){
                    enemy.direction = -1;
                    enemy.setFlipX(false);
                    enemy.play('robotpterasleft');
                }
                else if (enemy.x <= 1300){
                    enemy.direction = 1;
                    enemy.setFlipX(true);
                    enemy.play('robotpterasright');
                }
            }
            // Example movement logic });
        });
    }
}
