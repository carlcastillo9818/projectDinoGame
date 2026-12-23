/** 
current things to fix or add or check: 
1)player is falling through the bridge platform blocks after reverting from blue dino to green dino form, 
find a way to fix this with assistants help.


12/23/26 changed various sound effect volume levels and adjusted high score counts for each powerup
pickup that is collected. also changed the background of the final level and adjusted the ai positions
for the projectile enemies that spawn in and also added more platforms within the final level.
also made changes to level 8 functions for handling the enemy projectiles that spawn into the
first phase of the level.  finally I did a playtest on mobile version of the game and made it up to
the beginning of level 5. I made some small adjustments to level 3 because it was almost impossible on mobile before.
continue playing from level 5 up to level 8, if the game can be beaten on mobile too then
its ready to publish through github pages or some other available website host tool.


12/22/26 add the boss hearts (remaining 7 or 8 to eonamus' health bar).
playtest every level in MOBILE device and reach the end credits

12/19/26 made some changes to level 8 and playtested the level to check the intro phase and the second phase with
eonamus would play correctly.  Animation speeds were increased for eonamus himself.  

12/16/26 change the middle block condition in level 8 so that the block won't disappear unless the player
has reached the time of 0 and also the player has defeated all remaining enemies

12/15/26 - continued going through each code js file to review comments and delete any unnecessary ones. 
Level4.js DONE
Level5.js DONE
Level6.js DONE
Level7.js and Level8.js DONE (thanks VS code ai assistant!)

I also overhauled level 6 boss fight to make it more interesting and fun...I did multiple tests on my laptop
and the level is playing good.  Last things to do are play through the entire game on mobile and
make changes to level 8 (the final level) such as adding a consequence for the player not defeating
any of the enemies before the timer runs out and also adding some extra blocks or different layout so the
player falling through the bridge blocks after de-evolving and falling into the lava doesnt keep happening.


12/14/26 - continued going through each code js file to review comments and delete any unnecessary ones. 
Level2.js DONE
Level3.js DONE

12/13 - continued going through each code js file to review comments and delete any unnecessary ones. 
Options.js
utilFunctions.js
Level1.js

12/11 - continued going through each code js file to review comments and delete any unnecessary ones. 
Epilogue.js,
MainMenu.js

12/10 - started going through each code js file to review comments and delete any unnecessary ones. 
Animations.js
Boot.js
buttonComponent.js
Coda.js
Credits.js
EasterEgg.js
EndingAudioScene.js
Preloader.js

12/6/26 added scrolling credits text, work on making sure all credits are lined up properly and can be read properly.

12/6/26 added a few more sound effects for each boss fight specifically (skeleton mage, robot, and human scientist),
a sound that plays at the beginning of each fight and a sound that plays when the boss' are damaged and defeated. Also added
a teleporter sound effect (applied to level 1, still have to apply to other levels featuring a portal).  Also added sound effects
on the main menu when player is scrolling through the buttons on the menu and pressing on one of the buttons.
I tested all boss fight sound effects to make sure they were heard and also heard the portal sound effects in each level.

12/3/26 fixed the lava glitch in the last level so the player dies when they touch both sets of lava. also added
the touch screen buttons for the four different multi colored buttons that cause the final boss to take damage when
the player guesses correctly.  fix the last glitch with the player falling through the bridge platform blocks after 
reverting from blue dino to green dino form,  find a way to fix this with assistants help.

11/29/26 looked for sound effects for three boss fights attack moves, I have added them into each level js file and I have heard all of them,
they sound good and trigger at the correct timings.  

11/27/26 playtested level 7 then proceeded to level 8.  
11/26/26 happy thanksgiving!  In level 6, I fixed up the portal timing animation with the player dino to match closer to what the time portals are doing in the previous levels.
I did several playtests. Adjusted food item positions in level 7 as well as adding more foods to the level.  Fixed glitch with the animation that plays near ruthy the astronaut.
next time, continue adjusting food positions for level 7 and then finally return to level 8 and do a playtest with the sound effects and make note of any enemies or boss
that you think need an additional sound effect.  I'm definitely going to be adding at least 3 more sound effects (one for each boss) before I playtest every single level
on desktop and on mobile.

11/25/26 added more food pickups / changed positioning of food pickups to level 5 and did a quick playtest. 
Replay level 5 and then check on Level 6 (with the giant robot boss fight) is mostly good but when the green door is revealed after the boss shows up, it only takes half a second
for the player to be sent to the next level after the door opens, I need to see if this is because of the player touching the 'spawn' point of the
green door animation sprite or some other reason.

11/24/26 level 3 had more food pickups added to it and traps were positioned in better spots.  Fixed level 4 time portal positioning.
Replay level 5 and then check on Level 6 (with the giant robot boss fight) is mostly good but when the green door is revealed after the boss shows up, it only takes half a second
for the player to be sent to the next level after the door opens, I need to see if this is because of the player touching the 'spawn' point of the
green door animation sprite or some other reason.

 
11/23/26 continue playtesting from level 6 to 8 next time.  I did a playtest from levels 1-6 today (but I will do 6 again next time). 
Added more food pickups into levels 1 and 2, add more into level 3.  Level 4 has a time portal that should be adjusted to the right just slightly.


11/19/26 to 11/22/26 applied the sound effects for firing fireball, touching food items, touching enemies, jumping, dying, transforming
and did a test run in level 1 with all those sound effects included.  I fixed some glitches involved with the sound effects.
I temporarily disabled the level 1 music so I could hear the sound effects but next time I will re-enable the music for level 1.

11/15/26 to 11/17/26 researched sound effects for firing fireball, jumping, collecting powerups, and dying.
I'm going to maybe add one or two more sound effects but keeping it minimal due to time constraints.
The sound effects are in the audio folder in their own subfolder.

11/14/26 finished implementing the updated touch controls for levels 5/6/7/8. next time you must look for sound effects for 
firing fireball, jumping, collecting powerups, and dying.

11/13/26 updated/adjusted the touch control layout for levels 2,3,and 4. continue with 5,6,7,and 8 next time.

11/11/26 -> I adjusted the touch control layout in level 1 , optimizing it for better use of players hands when touching the screen,
and also fixed the fireball fire rate speed as well as fixed the easter egg screen to allow the player to enter and exit in a clean way while
using touch controls.  I will need to apply the new touch control layout to the other levels next.

Also copy+paste the talk button code into each level as well:
            // detect the T key is being pressed down so the conversation between player and NPC can begin
            if (Phaser.Input.Keyboard.JustDown(this.keyT) || this.touchInput.talk) {



11/10/26 happy 28th birthday carl

11/6/26 successfully implemented the mp3 victory song file into the epilogue and coda scenes by cleverly using a custom js file called 'EndingAudioScene.js' and launching
that scene within the epilogue scene (then it automatically continues playing in the coda scene).  I also fixed the main menu scene change from options to credits because
it was incorrect order of button sequences before.  

11/5/26 found a victory song to put in the final cutscene / coda scene, I put it in a subfolder in the music folder already
but I need to put it in the level js files next.

11/5/26 find music to add to the final two cutscenes at the end of the game...the epilogue is 15-16 seconds and the coda is endless...

Copy+paste the following updated touch screen controls (from level 1) into the other levels (2,3,4,5,6,7,8) to ensure the touch controls are consistent across all levels.  
        // --- NEW: TOUCH INPUT STATE & ON-SCREEN BUTTONS ---
        this.touchInput = { left: false, right: false, shift: false, fire: false, talk: false };
        
        // Enable multi-touch support so movement and jumping can happen simultaneously
        this.input.addPointer(4); // Allow up to 3 simultaneous touch inputs

        //Global safety listener to catch fingers lifting off outside buttons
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

        // Left Button (X: 20 -> safe box up to X: 130)
        let leftBtn = this.add.text(20, this.scale.height - 100, '(◀)', { fontSize: '80px', fill: '#ffffff' })
            .setInteractive(new Phaser.Geom.Rectangle(0, 0, 110, 110), Phaser.Geom.Rectangle.Contains)
            .setScrollFactor(0)
            .setDepth(100);
            
        leftBtn.on('pointerdown', () => { this.touchInput.left = true; });
        leftBtn.on('pointerup', () => { this.touchInput.left = false; });

        // Right Button (Shifted X to 140 to cleanly separate from Left)
        let rightBtn = this.add.text(140, this.scale.height - 100, '(▶)', { fontSize: '80px', fill: '#ffffff' })
            .setInteractive(new Phaser.Geom.Rectangle(0, 0, 110, 110), Phaser.Geom.Rectangle.Contains)
            .setScrollFactor(0)
            .setDepth(100);

        rightBtn.on('pointerdown', () => { this.touchInput.right = true; });
        rightBtn.on('pointerup', () => { this.touchInput.right = false; });

        // Fireball / E Button (Right side, spaced neatly)
        let fireballBtn = this.add.text(this.scale.width - 480, this.scale.height - 80, '(FIRE)', { fontSize: '40px', fill: '#ffffff' })
            .setInteractive(new Phaser.Geom.Rectangle(-10, -10, 130, 90), Phaser.Geom.Rectangle.Contains)
            .setScrollFactor(0)
            .setDepth(100);
            
        fireballBtn.on('pointerdown', () => { this.touchInput.fire = true; });
        fireballBtn.on('pointerup', () => { this.touchInput.fire = false; });

        // Shift Button
        let shiftBtn = this.add.text(this.scale.width - 330, this.scale.height - 80, '(SHIFT)', { fontSize: '40px', fill: '#ffffff' })
            .setInteractive(new Phaser.Geom.Rectangle(-10, -10, 130, 90), Phaser.Geom.Rectangle.Contains)
            .setScrollFactor(0)
            .setDepth(100);
            
        shiftBtn.on('pointerdown', () => { this.touchInput.shift = true; });
        shiftBtn.on('pointerup', () => { this.touchInput.shift = false; });

        // Jump Button
        let jumpBtn = this.add.text(this.scale.width - 160, this.scale.height - 80, '(JUMP)', { fontSize: '40px', fill: '#ffffff' })
            .setInteractive(new Phaser.Geom.Rectangle(-10, -10, 130, 90), Phaser.Geom.Rectangle.Contains)
            .setScrollFactor(0)
            .setDepth(100);

        jumpBtn.on('pointerdown', () => handleSpaceDown(this));
        jumpBtn.on('pointerup', () => handleSpaceUp(this));

        let talkBtn = this.add.text(this.scale.width - 160, this.scale.height - 160, '(TALK)', { fontSize: '40px', fill: '#ffffff' })
            .setInteractive(new Phaser.Geom.Rectangle(-10, -10, 130, 90), Phaser.Geom.Rectangle.Contains)
            .setScrollFactor(0)
            .setDepth(100);

        talkBtn.on('pointerdown', () => { this.touchInput.talk = true; });
        talkBtn.on('pointerup', () => { this.touchInput.talk = false; });

Also copy+paste the talk button code into each level as well:
            // detect the T key is being pressed down so the conversation between player and NPC can begin
            if (Phaser.Input.Keyboard.JustDown(this.keyT) || this.touchInput.talk) {


11/3/26 (again) - I fixed all the issues listed in my previous post below...so now go back to the title menu and ensure play button, options
button, and credits button work.  ensure the options scene with the audio buttons to mute and unmute work.  ensure the options scene and the credits scene
can be accessed and backed out of correctly using the mouse or using keyboard (and touch controls on mobile).  when this is all done then go and
do a playthrough of every level and reach the credits to test if the game can be completed in its current state.

11/3/26 fixed some issues regarding idle movement being linked to the teleporter and the player being near the teleporter, I had to fix this for levels 5,6,7. Check the other levels for this issue that
dont have a time portal present within them. I also removed a redundant line of code for .isTransformed appearing twice in level 8, go back to previous levels
to correct this as well, it shouldnt be set to false (this will break the levels). I imported the new blue dino sprite with more frames in the spritesheet, it looks more
natural compared to the old one.

10/31/26 Happy Halloween!  Adjusted run speed in level 6 (boss level) -> go back to apply this value -330 and 330 (I did it for all levels!!)..
I also made the code changes to levels 7 and 8 to make the same touch screen controls and player attributes (fireball code and movement) carry over as well.
I playtested levels 5,6,7,8 today and they seemed to be running well.  I made some adjustments to the sprite idle animation speed for the player dino Rex character.
I noticed the blue idle animation is a bit rushed compared to the green idle anim so I will go back to piskel to fix this.  I also fixed some issues regarding
idle movement being linked to the teleporter and the player being near the teleporter, I had to fix this for levels 5,6,7. Check the other levels for this issue that
dont have a time portal present within them. Music is present in all levels now.
Fix the idle anim in piskel (you should still have the piskel file for that sprite anim somewhere).

10/25/26  finished levels 5 and level 6 overhaul of controls and music. 
next is to work on level 7 and level 8 to do the same stuff. 
do playtest of levels 5/6/7/8 afterwards.


10/24/26 finished levels 3 and level 4 overhaul of controls and music, and main menu music. next is to work on level 5 to do the same stuff, I added the music into that level and did
one playtest of each level up to level 5.

10/18/26 I added music to level 2 and redid all player controls related code (to make it like level 1 and level 8).  I also made some changes to the 
easter egg in level 1 by redoing the controls to enter the house and changing the easter egg sprite.  I did a test run through level 1 and into level 2, all is working good.

Work on level 3 next time (music and controls)


10/15/26 Researched and found the appropriate music theme files for levels 1,2,3 .  Need to go back to add touch controls for levels 2 and levels 3 as well as making sure
the normal controls layouts (the code) from level 1 is transferred onto level 2 and level 3 then do a play test of all three levels with the music and the touch controls
and keyboard controls fully implemented.

Last thing I did today on 10/14/26 is I started adding music to level 1 as well as touch controls, continue adding music and touch controls to the remaining levels.


10/5/26 to 10/14/26 I have continued making improvements to the final level (aka level 8) and added an epilogue cutscene animation (its own scene) and a bonus coda animation (another additional scene).
I have added touch screen controls for mobile devices and navigation of the main menu, options and credits scenes on the title screen.  I also added touch controls for the final level.
I fixed a weird glitch where the player inside level 8 would die from an enemy and fall through to the second portion of the last level and accidentally trigger
the epilogue cutscene. I had to add a check to see if the player is dead before allowing them to enter the portal that triggers the epilogue cutscene.  
I also added a congratulations message in the coda scene. Finally, I optimized the touch controls in level 8 by adding a shift touch button for the player to press
and I tested this on my phone browser and it seemed to work well after I moved the fire/shift/jump buttons to the right side while keeping arrow key movement touch buttons
on the left side of the scene.  

10/4/26 Continued fixing and cleaning up code in level 8 js file today.  I did a long playtest to ensure level 8 both phases played correctly and I was able to reach the epilogue cutscene
animation and then the coda bonus scene played correctly afterwards too.    Fixed several conditions in level 8 to ensure player could get hit with lava blocks or enemies and not
crash the game.  Keep making fixes to code segments and and add a congratulations message in the coda scene as well as a button to press to go to the credits screen then
from there the player can return to the main menu and
restart all over again.


10/3/26 Spent the past few weeks working on the epilogue and coda scenes in Aesprite (several spritesheet animations) then I imported them today into their own separate js files
and added them into the level sequence after level 8.  I did a playtest and the epilogue played correctly followed by the coda scene.
Next thing I need to do is clean up the code in each js file.


9/14/26 added touch screen controls (this is from yesterday but I'm going to be testing it out more when I can get the game loaded on my phone browser).

9/13/26 created the epilogue scene that follows the final level, it has a generic green background. 
I set up a time portal to spawn in after the evil Eonamus final boss is defeated.  Eonamus and his clones disappear
then the portal spawns in and the colored rooms and buttons all disappear.  I have to enable the collider for the lava and the player.
Also enable the timer update function and then test the final level from beginning to end. 

The next plan is to make the level 9 (epilogue) scene an animated sequence which will be entirely done in
Aesprite via the spritesheet animation tools.  I will utilize the existing player dino sprite and create his family using his sprite as a template.
I will either make the other animals silhouettes or I will look for a free animal sprite sheet online to save time.  


9/12/26 Left off on the endBossFight() function, I have adjusted timing of the enemy robots that spawn in during the final level, adjusted their speed, and also adjusted the timings of the boss eonamus and
his clones as well.  I added a new ending state that will get triggered when the player depletes all the boss' hearts in his heart meter.  I did a small test run and found some glitches
during the boss fight that I fixed.  Next time do a test run in which you deplete all the hearts and see if the boss and his clones disappear one by one at a certain delay timing, and
the boss eonamus should play his custom death animation as well.



9/7/26 added the sprite animations for when the boss gets hit by elemental effects due to the player having pressed the correct button. Also
the boss heart meter will be depleted by 1 heart each time the player guesses the correct room that the boss is hiding in.  NEXT TIME
FOCUS ON CORRECTING THE PLAYER BUTTONS TO THE COLORED ROOMS THAT THE BOSS IS HIDING IN. I NOTICED THAT THE BUTTONS ARE NOT CORRECTLY MATCHING THE ROOMS THAT THE BOSS IS HIDING IN.  

 

9/6/26  Added the ability for the boss to fire elemental projectiles after appearing again IF the player pressed the wrong button.
The boss state machine will now have the boss appear, then go hidden and then appear again, repeating the boss fight loop , 
allowing the player to guess the correct room by pressing the correct button again. 


9/5/26 Changed the interactivity button press so that the player must press down a key from the keyboard (not the mouse click) to depress each colored button in the level.
Randomized the boss' position after the boss and his clones go hidden and appear again in their 'visible' state.. 


8/30/26 added several more helper functions within level8.js file to manage the four button switches that are on the green platform in which the player is walking on.
The player can press any of these four switches which causes them to become darker (to imply they're pressed down), and the buttons become interactive AFTER the eonamus
phase and clones go to their hidden state.  

8/29/26 made a state machine system to handle the various sequence/phase in the final boss fight level when the player drops down to the final boss arena.  
The state machine is a series of objects that contain a delay and a state name.  The state name is used to determine what is happening to the boss and clones (hidden, visible, etc.).
I added a few new functions to assist with this process and playtested the level to see the boss spawn in for the first time with the fixed dialog box then I also had the clones
spawn in afterwards and then after a certain time, they all disappeared and became hidden.  Next time, I need to work on calling the elemental projectiles function in the correct order of the state machine.


8/23/26 created two helper functions startEonamusPhase() and launchElementalAttackProjectiles() which are called when the player enters the final boss arena.  
The first function spawns the main boss and his clones, and the second function launches the elemental effect projectiles that target the player.
The first function is currently unable to spawn the dialog box so I will have to fix that bug next time.  I reactivated the final level timer and tested out fighting
the minion robots before dropping down to the 'boss arena' of the level and I noticed the boss and his clones do spawn in successfully.

8/22/26 added new code for the static elemental sprites that I had created before, to now become dynamic physics group elemental effect PROJECTILES
that target the player and follow the player as soon as they're in the final boss arena of the final level.  Adjust this so that the projectiles fire a littie bit
later.  Also tested the speech box for the boss, tweaking its position and timing.  Also made the clones and boss and the room visiibility become invisible
as part of the boss' phases.

8/20/26 worked on adding more buttons in the final portion of the boss level 8, also adjusted the timing for the dialog box to appear for eonamus final boss' speech.

8/18/26 created speech dialog box for the final boss Eonamus and imported it into Tiled and the phaser3 level code file as well.
Playtested it for a little bit to see how it looked.  I need to add some more frames to the speech box spritesheet in
Aesprite.


8/16/26 added special switches/buttons for the boss to press when he is in each room (visible to the player sometimes).  This is a non interactive object for the player.
Also playtested the level to verify the new positions of the boss and his clones within each room.


8/13/26 In Tiled I set the correct amount of heart icons and the boss icon on the left side of the second phase in the final level.
I playtested the final level and immediately jumped down to the bottom to see the icons lined up in a row on the bottom.
I need to make a custom "head" icon for the boss' face to place on the far left. Added back the missing cannons
and playtested phase 1 and phase 2 of the final level, all assets are loading in correctly and fixed the broken timer as well.



8/12/26 Added heart icon and boss head icon sprite groups into the Level 8 js file, and also set the positioning for
the object layers in Tiled for each of those two groups.  There is a long bar (pink or black) that appears
on the bottom of the level and that will contain the hearts and the icon of the boss' head to show a boss
life meter.  

8/7/26 to 8/10/26 finished creating the final death spreadsheet for the evil scientist boss as well as a run left and run right spritesheets 
for when the boss is traveling between each lab room (different colored rooms).  The run is represented as a ball that is moving because
the evil scientist has transformed his body composition to be able to warp itself into other shapes and forms.

Added the boss into the final level's second portion of the level.  The boss successfully loads into their idle animation
and I also added several clones of the boss that will confuse the player and the player will have to figure out which one is the right one
as they press the buttons in the level later.

8/6/26 working on scientist ultimate final death animation spreadsheet in Aesprite next.

7/28/26 to 8/5/26 : worked on creating the scientist idle sprite as well as the spritesheets for when the scientist has entered each colored room and gets damaged
by each specific elemental effect (fire, ice, electricity, and poisoning). 


7/26/26 worked on creating an idle and run animation spritesheets for the scientist boss named Eonamus, in Aesprite program.

7/24/26 - added the buttons that the player will have to get nearby and press in order to summon the element in the rooms.  They were added as a new sprite physics group.
Also added the black pipes that follow the rooms to the corresponding buttons, the black pipes were added as a normal group, not a physics group and they
were set to rotate according to their rotation values in the Tiled app.

7/19/26 to 7/20/26 worked on creating the four buttons sprites, imported the elemental effects and four colored room sprites into the level. I did a playtest and fixed the position of the four rooms and launched the animation
for each elemental effect in each room.  Next step is to import the button sprites into the level and make them interactive as well as create a first version of the evil scientist sprite.  


7/13 - 7/18 worked on different sample sprites to be used as the element effects that will appear in each room that the boss will be running in and out of during the final phase of final level.
Today on 7/18 I started creating the buttons that the player will have to get nearby and press in order to summon the element in the rooms.  I need to finish
new physics group elementsOfRooms to make sure the effects appear in the level.  I already created object layers in Tiled so next thing is to test the code to see
if it works properly.

7/11/26 added the multi colored rooms into the phase 2 portion of the final level and connected black rectangle pipes from the green platform into each multi color room.  These sprites
were made in Aesprite and imported into Tiled.



7/4/26 added a deletion code line so the timer will disappear when the player falls down through the now deleted middle block into the second phase of the final level (with the boss).
also playtested the level to see how easy/difficult it is to fight the robot minions before the timer reaches 0.  I added a second layer of platform blocks (green) that appear
when player goes down the hole.  

7/3/26 playtested the level and adjusted the enemy death animation speed, added a second layer of lava blocks that show up in the bottom of the level in phase 2, and
also I forced the first lava block group to disappear along with the cannons when the timer reaches 0.  Adjusted the size of the background image to fit the phase 1 and phase 2
portions of the level.  Try adding a disappearing platform next time so player
can drop down to phase 2.

6/28/26 tested the pizza powerup on main character in the final level, also tested collisions between the atomic fire breath and the enemies as well as
the player touching the enemies.   adjusted platforms placement and tested increased enemy speed and timer.


6/26/26 optimized the enemy projectiles movement so they now can move left to right across three separate bridge platforms, their left and right bounds are chosen randomly when the enemies
become roaming enemies.  In the update timer method I added code to remove the cannons from their cannon group and also have them deleted (disappear) entirely upon the timer reaching 0.
This means the stage will be clear and the player will be able to move on to the next 'phase' of the final boss fight.

6/24/26 expanded the size of the final level, adding a 'bottom row' segment to the level, this will be where the second phase of the final fight takes place.
The player will fight the minions on a timer in the 'top row' of the final level then a platform or bridge will slowly bring the player down to the
bottom row and thats where the evil scientist will reveal himself and then the final battle takes place.  Playtested a few times today.

6/21/26 added various randomly sized enemies that spawn out of the cannons on both left and right sides of the lava boss level prologue.
I added a timer that counts down to 0 but nothing happens (will change this later).  I adjusted the main menu so the player can navigate with the keyboard 
arrow keys and wasd keys instead of having to use the mouse only.  I playtested the menu navigation code and also the lava level various times. 
I also fixed enemy walk code in previous levels (1,2,3,5,7) to be the same as the modern enemy walk animation play code in level 8.


6/20/26 added proper working cannons in the correct position and orientation, also added enemies as projectiles that emerge out of each cannon.  The robot enemies
turn into roaming enemies upon landing on the bridge platform that the player is walking on.  Three different enemy types can be randomly picked and then shot out.
I also made some changes to the enemyGroups array in the utilFunctions function called stopAllMovement to filter out any enemy groups that DONT currently exist in a 
current scene or level. This ensures that the game wont crash when the player is defeated by an enemy and then the game stops all movement of every enemy in the current selected level.
I also made changes to all three robot enemy walk sprite animations in the animations.js file to ensure they only have one walk animation for each enemy.

6/17/26 worked on merging the cannon launchers code into a single cannon physics group, fixing their positions and physics bodies to match my original vision for the level layout.
Next time, I need to start adding in at least one of the enemies groups and have them spawn out of the cannons at a specific time interval.  

6/15/26 started placement of cannons in the final boss level (prelude) at a 45 degree angle on each side of the screen.  
Need to merge the code for both cannons to be in a single physics group.
Then after that, I need to add enemies that spawn out of the cannons. check google gemini conversation for an example of how to do those things.

6/10/26 to 6/14/26 Over the past few days, I have added the bottom lava tiles into the level code js file as well as a basic blue bridge platform block for the player to stand on.
I also made changes to the camera system so the camera is not following the player, its only going to show the entirety of the level and I adjusted the size
of the level background so it scales with the game window size properly.  I also added a custom animation to the lava tiles so they look like they're flowing
like real lava.  I did a test run of the dino standing on the blue blocks above the lava and it looks like its working properly.  



6/8/26 started creating various sprites (background, cannons, and blue platform bridge) for final level LAVA level in Aesprite and imported the image layer background into Tiled for the final level.
I completed a test run of the moon level and its working as I want it so I will move onto the final level which is focused in a lava environment
in the evil scientists laboratory.  Read directions above for how each portion of the final stage will work.



6/7/26 I added the functionality for the dialog to trigger when the player is near the astronaut NPC sprite ruthy in the moon level.  I also added
new moon blocks that disappear when the dialog is taking place, to imply the dog astronaut dug up the blocks and then a pit appears.
The player can fall down the pit which triggers a Zone game object (in the create() method) and overlap that allows the player to
immediately proceed to the next level (the final boss level).


6/1/26 to 6/5/26 I started working on and completed the dialog sprite.  This dialog is for the astronaut to say to the player at the
end of the moon level.  I imported the dialog cloud as an object from Tiled into the code file. I triggered the dialog to appear
when the player presses the specific key on their keyboard and then did a few test runs of the level to confirm it worked.  


5/26/26 to 5/28/26 I imported the astronaut NPC sprite from Aesprite into the moon level.  I also added in
an idle dialog cloud sprite above the astronauts head when the player is not talking to the NPC.


5/24/26 rearranged spikes in the moon level as well as the layout of the floor tiles and platforms and flying enemies.
Playtested the level several times to check gravity level and then created the object layer for the astronaut NPC at the end of the level
in the Tiled app.  I also created the outline for the character astronaut sprite in the Aesprite app.  I need to start filling in
the astronaut sprite by using the reference drawing. Then place the sprite image within the level itself and check that the
player can interact with the astronaut.

5/22/26 worked on rearranging different sprite objects throughout the moon level (foods, spikes, enemies) placements. 
Also I started adding INVISIBLE spike objects in the empty spots of the level pits so that way the player will die if 
they try to take shortcuts to skip or get around the actual visible spikes or platforms.

5/20/26 added food items like the ice creams and the bean foods (already added pizzas during last session) throughout the moon level
and continued playtesting the level with different spike layouts

5/17/26  Added several spike obstacles, fruit blocks, moving platforms to the moon level.  Did a playtest and arranged different layouts for the platforms
and spikes to ensure consistent platforming experience.  Also enabled a gravity change in the moon level to make the player jump higher and fall slower.

5/15/26
Created the level 7 moon platforming file, I playtested the main character running through the level with moon platforms and outerspace background 
both present and working correctly.  Next steps are to add food pickups, blue blocks, enemies, moving platforms, and the astronaut npc at the end
of the level.

Use reference drawing of the MOON level (which is the next in-game level) in order to plan out the layout, enemies, and platforms for the next level!

5/10/26 back after a hiatus due to RL stuff.  Worked on new moon level in Aesprite and Tiled. Also created a new floor sprite that I placed in the UFO level.
I did a test run and adjusted the hearts layout in the UFO boss level.  Finally, I adjusted the size of the moon background and also imported moon floor sprites
into the moon platforming level. Next time, work on creating the level 7 js file in vs code and start importing the tile and object layers from Tiled.  


5/5/26 started creating the revised floor sprite for the UFO boss level as well as the moon floor texture sprite all within Aesprite pixel art program.

5/2/26 playtested the alien ufo boss level and added a complete functionality for the player to 'teleport' into the UFO ship.  The player freezes as the
teleport animation plays and then after a short delay, the player is sent to the next level (Moon platforming level). 

4/28/26 started to add code to make the player react when stepping inside the hidden door that opens after the boss has been defeated.


4/26/26  added animation and code to make the secret UFO door open once the boss is fully destroyed. 


4/25/26 added robo death spritesheet and animation into code. also added code to make the boss disappear once all health is lost.

4/22 started working on death sprite animation for the big robo boss. once the death spritesheet is finished, I will add it into the level so the boss can play its death animation then it will disappear when its health is gone.


4/20/26 add code to make the boss take damage and lose health when hit by the blue fireballs from the dino. also added a new currentBossState === Dead branch to indicate
the boss can no longer attack or move.  Playtested the results in the level.  

4/18/26 play tested the level after taking a break from a week to readjust to my job schedule again. 
Added boss health meter with boss mini head icon on the bottom of the screen.

4/12/26  added two blue fruit box powerups for the dino t-rex to pickup in the boss level, added fireball functionality for the dino in the UFO boss level, did a few playtests again


4/10/26 changed the boss rise y velocity value so there is more distance between the boss and the player, allowing for better fight experience,
I also added a slight shake when the player is touching the floor layer while the boss stomps the floor, the player will shake.  Playtested this level
several times and modified any velocity values that needed tuning.


4/8/26 added the ability for the robot to move left or right (randomly) while in the air during its preparation for the stomp attack.  
Also added the code for the boss to stomp down on the ground.

4/6/26 Imported the jump anim for the boss, added code to make the boss jump after being idle at the beginning of the level, during the jump
the robo boss stays in the air and waits to decide where it will move to (left or right) then later I will have to work on making the robo
actually move its x position left or to the right then have it stomp down the ground and make the screen shake upon hitting the ground.


4/3/26 to 4/5/26 created 2nd version of the robot boss (idle, jump  spritesheets ) in Aesprite.  Imported the tile layer background from Tiled into the JS file for the level and
imported the robot boss idle sprite from Aesprite as well.  Did a test run and got the boss idle animation to play correctly while the player is walking through the level.
Next time work on importing the jump animation for the boss and make the boss actually move its y position to show its active.


3/29/26 to 4/1/26 Created a prototype in Aesprite to test out an early version of the second boss' animations.  This second boss will be a big robot that will 
be able to step on the player if they fall on them during their fight atop the UFO.  I also created several tile layers (two animated and one static) in Tiled, 
which represent the blue sky moving in the background, the exterior rooftop of the UFO, and the platform that the player will be standing on and moving around on 
during their fight with the robot.

3/24 to 3/28 finished all sky, ufo, static platform sprites and added them into proj folder. I also added the animated background spritesheets for the sky and the UFO into the level 6 js file.
Finally I redid the floor sprite (tile layer in Tiled) in a light green color to make it distinct and not blend in with the bottom black border of the screen.  
I did a quick test run with the player dino character by moving from left side to the right side of the level.  Everything looks good.  Next time,
I will begin working on the boss spritesheet (remember its a giant robot) in Aesprite software and then import it into Tiled and place it in the level.  
I will also work on the animation for the boss as well (idle, attack, death, etc.).


3/22/26 created spritesheet for my animated blue sky for the next level, in a new program called aesprite (standalone app on my macbook and 
I also can download it on my windows machine). I imported the spritesheet png into the Tiled app for level 6 (the boss fight above the UFO). 
Using gemini, I was able to figure out how to make the sky background animated using the Tiled built in animation editor which I had never tried until today.
I created an object layer in Tiled for the sky background (object layers can be animated unlike image layers) and I proceeded to place the 'tile' which was really
the first frame of the spritesheet onto the grid then I saw the animation continued to play which means it was a successful setup.  
Next time, work on creating the top portion of the UFO (the roof) in the new program called AESPRITE and then import it into Tiled and place it in the level.  
This will be a long non moving platform that the player will stand on to fight the boss.

3/21/26 playtested the desert level with blue and green dino forms.  made some adjustment to nonmoving platform placements and food placements.
Enabled all colliders and did a final playtest run to check for collision glitches/bugs, didn't notice any weird issues.  Started level 6 js code file
, the level 6 will be the BOSS FIGHT 2 so this involves the giant robot boss that the player will fight on top of the UFO.  In Piskel, create
the top part of the ufo as a long non moving platform that the player will stand on.  Create the monster boss (A giant robot) using piskel as well.
In Tiled, create object layers for the boss.  The UFO platform will be a tile layer.  There will not be any projectiles (I decided to cut those from the level).
The boss will go through at least 3 phases of trying to attack the player by stomping on them.  The speed will get faster as the boss's life gets cut down.
The boss will have a heart meter like the previous boss so all you have to do is reuse that code logic and just change the icon of the boss' face next to the hearts.
  


3/20/26 added food items into the beginning of the desert level to debug and test them out in the environment.  Also added blue food blocks into the level.
Must enable colliders for the food items to the player, enable collider for player against all enemy types, enable collider for fire breath against enemies,
enable collider for spikes and player.  Turn off colliders if trying to do a test run in the level. 

3/19/26 I tested the alien dialog conversation at the end of the level and realized I needed to change
the amount of frames and the start and end numbers for the 'upsideDownSpeechIdle' animation as well as
the 'alienSpeechPlaying' animation. I must check this on my Windows PC to see if the spritesheets got
messed up because I noticed some of the sprites are not exactly the same as the ones I made in piskel a week ago.


3/15/26 and 3/16/26 : I finished working on the alien dialog text in piskel, imported it into VS code and then I added proper
object layers through tiled so that the dialog and the animation for the dialog of the alien can play correctly at the end
of the level.  Double check that the code works (on your windows computer!) .  I did this work on my macbook and it seems like
the animations are being buggy. DOnt forget to push these changes on github.
 
3/10/26 to 3/12/26 working on the dialogue text in piskel


3/7/26 added code to freeze the platform groups when the alien and player are talking in conversation.
Also added the dialog cloud but I remade the cloud sprite because the current one is blocking the alien's view.
Next time I need to add the new dialog cloud spritesheet with the proper animation to play it (idle and talking),
the new one can be positioned beneath the alien because the cloud has a small black arrow pointing upwards.


3/4/26 returned from a short hiatus, fixed the arrangement of certain items being behind others. Also
added the dialog cloud next to the alien and put the alien in its own object layer in tiled.

2/28/26 placed the remaining sprites into the level and did a test run video focused on the latest level.  

2/25/26 placed more ufo objects, aircraft runway, and last alien UFO in the level. proceeded to do a few test runs but I must continue more next time.

2/22/26 adjusted spikes,platforms,all three enemy types into the level 5.  added UFO sprite at the end of the level and alien npc.

2/21/26 started implementing the code for t-rex ROBOT enemies (next time, add the other two enemy types as well)

2/19/26  Finished creating the scenery sprites (more UFOs and an aircraft container base).

2/16/26 created enemy layer groups in Tiled (for each robot type) in level 5. created early versions of alien and ufo sprites in piskel.
I set up the layers in tiled for the ufo related sprites too.   Created scenery sprites (background aircrafts, signs, tall lamps) in piskel.

2/14/26  Rearranged new spikes and platforms in the middle and  the end of the level.  Did more test runs.

2/13/26 Added several more spikes as well as static platforms (dont move) into the level 5 alongside the moving platforms too.
Did some test runs.  
2/11/26 spent some days trying to fix the vertical moving block problem of the player bouncing from it.
finally found the solution which was to match the Y velocity across the platform and the player in the update() method code.
Next time, add more platforms throughout the level (moving along the x or y axis) and add piskel created sprites throughout the level
using your drawing as a reference point.


2/8/26 I had accidentally deleted some js files and the json file, I was able to piece it back together for level 5 , 
this was a close call but everything is mostly back to what it was at the end of 2/7/2026.  
Next time work on fixing the vertical block player bouncing when the block is at its highest point.

2/6/26 added series of spikes and veritcal moving platforms to the level 5 layout, need to fix problem with the vertical moving platforms that is causing
the player to bounce when the platform reaches the highest point its been assigned.

2/5/26 added fence background sprite to level 5 and optimized the code of each moving platform for the first type of platform.



2/4/26 added one type of platform layer that actually moves inside level 5, this is different from the prior levels that only had static platforms.
the first platform layer moves from left to right by altering their X velocity.  I added three into the level , they all belong to the same object layer group in Tiled.
Continue by adding other platforms that move up and down and then add the usual game enemies and objects from previous levels along with some unique backgrounds
and unique objects.

2/1/26 created new Tiled map file for level 5 (the desert UFO level), created a new lvl5.js file, and started creating BASIC sprites in piskel to represent
the objects throughout the level (the jets/UFOs/airfield/mountains/desert floor, mountain backgrounds and sprites).  This will speed up development of the level.  
It will be a platforming level (no boss) so I'm using level 3 as your template.  Test the level for any glitches that come up.  
Use tiled to make tile layers, object layers, and also image layers if needed.  


1/31/26 finished fixing the glitches in level 4, all thats left is to make small little changes to some number values but otherwise the level is complete.
Player in blue form no longer falls through the food block or any other platform block when they are reverting to green form.  Fireballs stop existing once they reach border of the screen.
Player no longer falls through food block when standing on top in their green form either.


1/29/26 double check on the green player set size and .y -= 50 in the orbsHitPlayer util function! Player after they revert, they're falling through the food block, opposite of the issue that I fixed earlier.
I fixed the other issue where the blue dino would fall through the food block.

1/27/26 double check the dino rex's attack fireballs are not hitting the boss 1 when they leave the screen.  they should disappear before
reaching the borders of the screen.  also check that the pizza spawns a little bit higher so that when the player touches it, their new blue form's
collision box doesn't overlap into the food block's collision box which would cause the player to FALL THROUGH the old food block while transforming.

1/25/26 Playtested level 4 again because its been a while. Added collision for the magic orbs to
kill the dinosaur upon colliding.  

After lvl 4 is fully playable then start working on piskel BASIC sprites for the next level (remember that lvl 5/6/7 are briefly covered in a comic panel so the 
next lvl that will be playable is lvl 8 in the desert).






12/20/25 to 1/25/26 -> I took a hiatus from coding and piskel, and during this month time I focused on creating the final level drawings
as well as comic panels to fill in gaps between levels to help explain the story thats going on with the main character.


12/12 to 12/19  Drew the next 3 levels on my iPad, will convert each one into phaser3 levels and sprite soon

12/11/25 Did a  play test of levels 1 through 3 to see how everything flows together in a sequence. Test out level 4 next time. 
Make note of any bugs or glitches in any of the levels.

Make changes to any of the levels that absolutely need it then proceed with deciding which levels of WORLD 2 and WORLD 3 that you will put into the next four levels.
I've decided to cut down the game levels from 12 to 8 so that means I have 4 more lvls that rania and I will work on.  
Two of the next 4 levels should have a boss fight of some kind in them (including the final boss fight between the evil scientist and the dino).


12/9/25 Cleaned up and optimized the credits and options JS files so the code matches closely to the other code files in this project.
Now the credit and option buttons take the player to the correct scenes.  Update the existing images later (for now I'm using the placeholder
azetude menu icons).  


12/8/25 format the options and credits js files to match the same structure as other class files in this game project.
Thosae two class files are from my previous game azetude and I wll be reusing them in this game but changing
how each scene looks later.


12/7/25 playtested the level 4 (boss fight 1 ) several times and rearranged the blue blocks as well as added functionality for the player to disappear when near the teleporter.
Currently the time portal / teleporter takes the player back to the main menu but it will be changed later to take them to the next level.  
Later on you can work on adjust the options button to take the player to a menu that lets them mute the audio (similar to azetude's menu) and the credits button
should send them to a new scene that shows the developer names and any free fonts or music used (give credit to all the creators of any assets


12/4/25 The teleporter time portal appears directly after the skeletons defeat and sends a console message when the player is near it.
that we used).


11/30/25 Added code so that the boss disappears when no more lives (completely destroyed from the game scene and plays a final death animation before being destroyed).
Next time add code so the teleporter time portal appears directly after the skeletons defeat.

11/29/25 Added the functionality for the hearts to disappear in sequential order (Reversed) when the skeleton is hit by blue flame from the dinosaur.
Also added a custom property called currentNum for each heart in the tiled app, this may be useful later but you can delete it if it goes unused, that property would allow you
to control what happens to specific hearts (maybe change their color over time or make them play a custom animation?)

11/25/25 Added a custom boss skull icon to the bottom of the screen, as well as several hearts to indicate the health of the skeleton boss in level 4.
Next thing to work on is adding the functionality for the hearts to disappear when the skeleton is hit by blue flame from the dinosaur.

11/22/25 added randomized 'states' for the boss enemy to take on when he is teleporting in the level. Sometimes he will
attack with purple orbs or stand idle with his magic weapon. Also started working on boss health meter that will appear on the bottom of the screen
, the meter will show an icon of the boss's face and several hearts to indicate his health meter (think of lego star wars having hearts for
its characters).


11/20/25 added the pizza powerups and blue blocks in the boss level (lvl 4) and playtested it again. Also adjusted the movement code in levels 1,2,3 to match
the latest level's code.  

11/18/25 added the button component class objects into the main menu to see how they looked.  Also included
the overlay text 'play','options',and 'credits' on the specific buttons. For next time, go back to working on the boss stage since the menu has been mostly taken care of.


11/16/25 in piskel I worked on three colorful menu buttons that I will use to overlay 
on top of the space background for the title screen that I
had made a few days ago. I will most likely place the phaser3 text objects 
on top of these button images to simulate the buttons having names.

11/15 busy workweek, back to this project. I started working on the main menu / title screen piskel files for the game.
Implemented the new title screen into the game, next thing to work on is the buttons for play, options, and credits, I told rania to work on those if she has time
I can work on them too if she's too busy.  After all menu icons and buttons are made then place them on the title screen and allow
for mouse interactivity like in azetude game menu.  

11/9 started to implement the purple orbs to act as projectiles which emerge from the boss and target the player.  The orbs
follow/track the players position but do not act like constant homing missiles (although I did leave that code in the update method in case I change my mind).
They go to the players last known position at the time that the orbs spawned in.  
I adjusted the orb speed at which the orbs fire so the player can dodge them if they move fast enough but this can be adjusted again if needed.
Collision detected between orbs and player was completed as well.

The player in green form can take damage and die immediately if hit by the purple projectiles.  
If player is in blue form then they can survive one hit but a second hit will kill them when they revert to green form. 

Each time the player hits the boss with a blue fireball then the boss will lose health, the boss can take up to 10 hits before dying (adjust this number to your liking).  

Because a fireball is required to kill the boss, consider having at least one pizza powerup in the level that the player can collect so they can defeat the boss 
otherwise they’ll be stuck in this level forever. 


11/7 worked on boss attack animation positioning, deciding when to have the boss face left or face right when he teleports between various
positions in the castle stage level.

11/6 made time portal invisible and made boss skeleton NPC able to 'teleport' around the stage by adjusting the x and y position of the sprite on a timer.
Playtested level and adjusted x and y position values as needed.

11/4 improved jump animation for green dino and playtested level 4 with the improved jump and slightly changed run walk animations for green dino.
Also added the time portal into the level but I need to make it invisible until the boss is defeated (use a branch condition for this).

11/2 added treasures into level 4 (the sapphire,ruby,emerald and gold bars objects) on the tables

11/1 Added more frames to the idle and jump animations of the main character (Green dino form).  Included torches in the boss level (level 1-4)
and adjusted tiny platforms' tile width and tile height.  Added idle and teleport appear animations for the skeleton king boss as well as made him bigger.


10/30 started testing out early versions of level 4 with some of the objects implemented and the enemy boss included as well.
I still have to include the rest of the objects like the torches and add the rest of the skeleton king's animation sprite states
in the near future.

10/28 started importing the sprite sheets for the skeleton king into the level 4 code file. Keep working on filling out the level 4 code file
with correct initializations of sprite objects and tile maps and tilesets. make sure the level can load in first then slowly start adding everything
to it.


10/19 to 10/27 - Worked on sprite sheets for the magic skeleton boss fight via Piskel.com throughout these days

Description for Level 4:
This boss fight (against the king mecha boss) takes place in a room that is full of gold and treasures. 
Tables and cabinets full of chalices, jewelry, gold coins and gold bars.  
 While inside, the background will have giant windows (think of those glass windows with illustrations on them like in church), a throne for the king,
  red carpetry, and fancy furniture (Seats, tables, etc.).  

It will be a BOSS level meaning that there will be minimal platforming, and instead it will be
a fight against a big enemy that will require depleting their health points until they are destroyed.  After they're destroyed,
a time portal should appear to take the player to the next world.  

Maybe as a reward (within scope) you could provide:
1. several pizzas (in a triangle formation) to increase high score rapidly,
2. unlock a permanent map that contains all coordinates found so far,
3. unlock a one time use item (golden pizza pie?) that can be used in the later levels for a limited duration (maybe 20-30 seconds?) that 
allows complete invincibility (no collision) when colliding with enemies
and spikes.


* 10/10 to 10/19 - edited the 4th levels layout in Tiled (placing the sprites in the best spots and platform sprites that the boss will use to
traverse and swing his sword attacks from). Worked on skeleton king sprite in piskel, including the idle form with animations including sword swing
and glowing eyes with flies around the skeleton kings head


* 10/9 playtested levels 1,2,3 one more time and realized the blue dino form needs to have its collision box adjusted but I will revisit this later.
I also noticed some blocks that could be moved or removed entirely to make the platforming more smooth.  

I also started the 4th level file in Tiled (using the dusk sky background that Rania made), this level is smaller in size but it plays differently than
the previous platforming levels.  Created new red tile blocks for the inside of the mini castle and also 
will import the grass blocks from level 1 to reuse in this level's outside portion.   I created a castle wall background, castle torches, three gemstones, 
and goldbars sprites as well.





* 10/5 did another playtest of levels 1, 2 and 3 to check for unnecessary platform blocks and to review all enemy and spike collisions.
I fixed the issue regarding the blue powerup blocks and pizza items spawning correctly.  Next time try changing the main character's collision box size
to see if it affects the platforming in each level in a good way (or if its worse then keep the previous collision box size).

Start working on 4th level after you're done experimenting with the collision box of the main character.  The 4th level details
are in the google drive for the project.  It will be a BOSS level meaning that there will be minimal platforming, and instead it will be
a fight against a major big enemy that will require depleting their health points until they are destroyed.  After they're destroyed,
a time portal should appear to take the player to the next world.  Maybe as a reward (within scope) you could provide several pizzas (in a triangle formation) to
increase high score rapidly, unlock a permanent map that contains all coordinates found so far, and unlock a one time use item (golden pizza pie?) that
can be used in the later levels for a limited duration (maybe 20-30 seconds?) that allows complete invincibility (no collision) when colliding with enemies
and spikes.

* 10/4 did a playtest of levels 1,2,and 3 altogether.  Found an issue with the blue food blocks not spawning pizzas correctly in levels 1 and 2, must fix this.
Otherwise, all levels had no other issues that I noticed.  Just have to clean up the powerup layouts a little bit and optimize the collision box for the player 
a little bit.

* 9/28 Playtested the level 3 again after I implemented the correct NPCs into the end of the level.  The only thing left to do is enable
collision with ENEMIES (currently the dino can phase through all enemies) then play test one more time.  After this level has been completed,
either release a playable demo hosted by github pages OR work on 4th level (which will be a boss fight style level).

* 9/22 Worked on chatbot project between last time and now, also did some tutoring so I took a break from this project.  Today I implemented the 
beatles NPC dialoge speech and I made the time portal function properly so it takes the dino to the next level (currently main menu).
Must work on Beatles NPC sprites (try to build them separately or together in a group with instruments) then playtest the entire level again.
Next level to work on is the first BOSS level with the Swordsman enemy.

* 9/16 yesterday I worked on a coding algorithm problem for my tutoring side job, now today I returned and finished implementing the food powerup spawn algorithm
from a few days ago.  added some more details to the final building sprite and then started working on
the npc dialog cloud for the band members (beatles) who will be standing together at the end of the level with their instruments.

rania still has to work on creating the beatles band members in pixel form but I will try to complete their dialogue at least.

* 9/14 reworked the algorithm for spawning the correct powerups at the correct food blocks throughout level 3 (this fix will also be applied to level 1 and 2 as well),
I need to finish implementing the algorithm in spawnSpecialPowerup in the utilFunctions file.

* 9/13 this line was written on my macbook air m2

* 9/13 cloned this project repo to my new mac mini computer, leaving this comment to see if it syncs with my other devices.

* 9/12 finished new building, placed it in the level and did some playtests with new platforms and spikes added.
Only things left to add are the active time portal to warp to LEVEL 4 (a boss fight) and placing the NPC characters
either throughout the level or all bunched up together at the end (must still think about this).

* 9/11 added new building at the end of the level 3 with time portal, must do a playtest of this next time
, waiting to hear back from some interviews so my time has been spent on that as well. 

* 9/10 spent the last few days starting my rule based chatbot (also being made with JS), now back to this
project.  started to work on the final building that will go at the end of level 3.
I still have to add a working time portal and the 4 npc beatles
with their custom quotes. 

* 9/7 playtested the level several times with more spike blocks, food items, and enemies added in. next time work on
adding the final building at the end of the level and any more obstacles needed.  last thing to add is NPCs (the four beatles musicians)
and a working version of the time portal.

* 9/6 added triceratops and pterosaurs robots into the level, changed platform block positions and
 added more spike blocks to make more challenging level 3.

* 9/5 added triceratops enemy sprite objects in Tiled and moved around/added new spike blocks into Tiled as well for level 3.
next time, add the code for the new enemy type into the level 3 js file and playtest the level again.  Then add the final
enemy type into level 3 with good level placements.

* 9/2 resized bus sprite, playtested the level a few times, adjusted some platform placements.

* 8/30 added blue food block (At least one), scattered food powerups, added robo t-rex to beginning of level 3.

* 8/29 started adding some food collectibles throughout the level. 
next time add the blue food blocks as well.

* 8/28 returned to project after busy week with job interviews and completing some projects at summer job with tight deadlines.
Added time portal into level 3 without the NPC detection but I will return to add the remaining code for the condition
( this.talkedToImportantNPC > 0) to work properly. 

* 8/24 imported animated shop signs and custom transparent guitar sprites into level 3. removed ceiling spikes.  
must still import enemies (carefully decide on their position in the level), time portal, npc characters (4 of them),
powerups and food collectibles throughout the level.

* 8/23 imported several tile layers from the tiled app into the level 3 code file. must still import the guitars (five of them)
then start importing the object layers (already did the spikes).

* 8/20-8/21 worked on sprites in piskel
* 8/18 - 8/19 started new building (that sells guitars) which I will implement into the level 3 later.  Also worked on importing the tilemap and some tilesets into a level 3 JS file and
did a quick test run of the level (barebones right now but will be filled later).

* 8/14 - 8/16 worked on creating and adding signs (sprites) that will attach to the first building in the background of level 3.  I decided the barber pole
worked well with the barber shop building but the signs didn't make sense to be placed there so next time I have to create two more buildings that I can attach
the pizza sign and the bar or music shop sign to.

* 8/11 worked on the barbershop building sprite for level 3 along with smaller pole item that connects to the building.

* 8/9 and 8/10 Added new sprites for level 3 and improved/resized the ones initially made by Rania. Will continue working on level 3 this month august.

* 8/8 implemented the solution below within the second level of the game, and started a new file in Tiled for the upcoming third level. Imported rania's
red bus and traffic light for the third level and created a basic road tileset to use until improved one can be imported later.  Must resize rania's sprites
to be bigger because in Tiled they appear to be too small for the level.

* 8/6 implement solution for level 2

* 8/5  Turned off  the enemies physics body upon being hit by fireball so the player (in blue form) can keep moving past them and wont 
lose their powered up form. Next time I must apply the code from level 1 into level 2 so that level 2 can have the same implemented solution.

* 8/2 to 8/3 uploaded my june and july progress videos onto my youtube channel video archive and to my linkedin project showcase folder as well.

* 8/1 tested first and second levels, seemed to be no issues but I may change the layout of the platforming blocks
after my testers give me their feedback about it.  

* 7/31 added the nikola tesla sprite into the second level successfully!

* 7/26 to 7/29 Rania was able to finish the nikola tesla sprite, and I made adjustments to the barn background wall with window cutouts, 
and moved the text cloud above the spot where Nikola Tesla will stand and talk. I still need to import the sprite of Tesla.

* 7/25 Added new main menu screen image (will modify it more later and add the various buttons later)

* 7/23 added a flag/counter var that will activate after the player has talked to the current level NPC at least once then when its activated, the player can use the portal.  
Added for ALL levels (level 1 and 2 so far).

* 7/21 Added background to the barn structure in the second level. 

* 7/10 - 7/19 worked on creating dialog text for the nikola tesla character (rania will finish the sprite) and slowly implemented the text into the second level
so the player can talk to the NPC and receive the next piece of coordinate information for final level.  Must still import the tesla sprite next then playtest the whole level.

* 7/8/25 added new custom tesla clock object into the level and redesigned the roof for the 'barn' structure. also redid some blocks that make up the walls.

* 7/6/25 changed block placements in first level and playtested level with team members. 
I must add world counter and food counter at the top of the screen (like original mario game).

* 7/5/25 Added A and D left right movement as extra movement keys because it turned out to be easier than I thought to implement.  Added new barn blocks and reconfigured placement
of different sprites throughout the level.  Added placeholder george washington and dialog cloud, will update these to tesla and new dialog next time.  Fixed jump glitch that was causing
idle animation to play when dinosaur jumped, now it correctly plays jump animation only.  

* 7/4/25 optimized enemy collision boxes and their sizes for second level, changed position of blue block powerups, deleted old items, adjusted speed of enemies, added functionality for
fireballs to disappear when they leave the left border screen via update method...next time I need to add the code for when the fireballs go past the right border screen.

* 7/1/25 added the 3 main robot enemy types.   Still have to add NPCs (nikola tesla at least) and conversation dialog cloud.

* 6/30 implemented more variety of spikes, all the main food items, the blue food powerup blocks, more variety of platform blocks.
Still have to add NPCs (nikola tesla at least), dialog cloud, and the 3 main robot enemy types (make sure to adjust the code for them because the second level 
will have the enemies in different x/y positions compared to the first level enemy placements).

* 6/28 Implemented nikola tesla related items into the second level, as well as spikes, platform blocks, and playtested the second level.
Must keep working on finishing second level (will be done soon) by importing enemies and food powerups as well.

* 6/27 organized all reusable code into a separate utilities file so each level file won't have the same function code being repeated like before.
added new blocks to the second level, added ability to warp from first level to second level, added ability to carry over HIGH SCORE and active TRANSFORMATION STATE 
from first level to next levels using phaser3 registry data manager (super useful!)

* 6/26 final playtest of the first level and finally started working on second level code (as well as placement of sprites and tilemap in Tiled)
I have brought in some sprite,tilesets,new tilemap in Tiled, and new background.  I have to find a way to make a global high scores variable
that will carry over between levels and continue working on level 2 and create a transition from level 1 to level 2.

* 6/24-6/25 Worked on improving my website code and playtested the first level of my game as well during these days

* 6/23 Implemeneted the robo triceratops and robo ptero death anims as well as the BLUE dino teleport animation. Fixed the long time font error that kept appearing in the console (
it turns out that I had initialized the same font with the same line of code in the Boot.js file and Preloader.js so I deleted the line in the preloader file and kept the line
in the boot file).  I also playtested the level but I will have to play test it again tomorrow.

* 6/22 implemented the new blue flame projectile pixel art, the robo t-rex death animation, and the GREEN dino teleporation animation that plays when the player is directly under the time portal at the end of the level.

* 6/18 to 6/21 Worked on death sprite animations for robot dinos and teleport animations for the green and blue dino characters when they reach the time portal
at the end of the level. Next step is to implement them into the levels.

* 6/16 Continued testing and making small changes to the food block jump hit mechanic

* 6/15 tested the dino hitting the food block to get a pizza out of the block, adjusted velocity, physics collision boxes, and body collision comparisons for block and player
Continue testing this week

In between I took a short break due to work getting crazy and also focusing on other hobbies for a few days

* 6/11 continued working on the jump-hit block mechanic and also implemented the pizza to fit inside the block, tested it out, will continue
making improvements later this week

* 6/10 I implemented a basic jump-hit block mechanic in the game so the player can collide with an item block sprite that will have food come out of it.
For next time I will work on adding the food sprite inside the block and have it emerge after the block is hit.

* 6/9 Rania created several new pixel art sprites that I will be putting into the game for LEVEL 2!

* 6/7 - 6/8 worked on speech cloud dialogue for the carl character, he gives the player the guide on controls for the game. also started working on creating the blue block
that the player can hit (like mario hitting the question block) to get a pizza power up (I did this in Piskel).

* 6/1 to 6/6 took a break from working on the game 

* 5/31 Finished implementing the speech dialogue cloud animation for washington and started adding a second one for the Carl character who will explain the controls how to play the game).

* 5/25 to 5/27 finished up the new pixel art TEXT that will get printed in the little speech cloud above george washington sprite's head.
I implemented the text spritesheet into the game and it does load properly. The new challenge is to properly implement the text to appear at the
correct time and also revert back to the other text sprite sheet (go from speechPlaying to speechLoading and vice versa).

* 5/19 to 5/24 worked on remaining platforming blocks and spike blocks, finally completed them , added them into the game, and tested them in the game

* 5/18 Added revised new pixel style blocks for VERTICAL and HORIZONTAL platforming blocks. Next thing to do is the spike blocks.

* 4/16 to 5/10 I worked on the following during these past weeks: blue dino, and all THREE robot enemies sprite sheets (this took a lot of time and I also started a new job
during these weeks so that's why I didn't update this project file in a while but I was working on the sprite art on a website called piskel which is amazing.)
I added the new enemy PIXEL style sprites into the game today on 5/10/25. I also added new platforming blocks and the pole sprite remade too.
Next things to work on are converting the remaining house sprites and platform sprites and spike sprites into pixel style.

* 4/12-4/14 I worked on all blue dino sprite sheets (walk, idle, jump) as well as transformation between green and blue dinos.
I have to finish the blue jump sprite sheet then I can move on to enemies and background objects.

* Between 4/2 and 4/11 I redid several sprites in pixel graphics including (Farmers, soldiers, george washington) and green dino.
I will continue this  conversion with the background objects and enemies and blue dino.

* 4/1 and 4/2 added new house and flag sprites in pixel graphics style to replace the old ones.

* 3/31 added new dinosaur walk and run animation spritesheets (in pixel art style!).
will return to finish the npc conversation code at a later time and continue with the process of converting all concept art images into pixel style sprites!!!

* 3/29 uploaded progress videos to youtube and linkedin
* 3/28 added new dinosaur idle and jump animation spritesheets (in pixel style).

* 3/27 added new grass sprite texture for the ground in the first level (in pixel style). 

* 3/26 implemented basic time portal spritesheet and animation and still working on npc conversation code but almost finished with it.

* 3/25 Continue working on conversation algorithm code in UPDATE() method

* 3/24 reconfigure cloud sprite size, continue building speech text npc algorithm

* 3/23 I rebuilt the speech dialog cloud sprite into an entire spritesheet to make it play an animation.  

* 3/22 added new food sprites into the game, and I decided to rebuild my npc dialog box algorithm from scratch (and button trigger).  
I need to test it out later sessions, continue from the update() method

* 3/19- 3/20 still working on npc dialog box. implemented new font called for the high score and speech dialogue text strings in the first level. The font is called 'PressStart2P.ttf' and I used
a plugin from the following github repo: hywax/phaser-font-plugin. Credits for that code goes to hywax.
Implemented new ice cream flavor(s) into the level by making new flavor sprites in piskel (maybe Rania can create her own ice cream sprites later).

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