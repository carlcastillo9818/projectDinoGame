export function touchMovingPlatformsHorizontal(currScene, playerDino, movingPlatform) {
    console.log("touching the moving block");

    // // Only move the player if they are standing on top of the platform
    if (playerDino.body.touching.down && movingPlatform.body.touching.up) {
        playerDino.x += movingPlatform.body.deltaX();

    }
}

// this function will increase the high score of the player character by using the registry data manager of phaser3 to get and set values
export function increaseHighScore(scene, score) {
    console.log(`the registry high score currently stored is : ${scene.registry.get('highScore')}`);
    console.log(`the type of registry high score is ${typeof scene.registry.get('highScore')}`)

    console.log(`the score is ${score}`);
    console.log(`the type of the score is ${typeof score}`);


    if (score > scene.registry.get('highScore')) {
        console.log(`the score is greater than the registry high score so the registry will be updated to ${score}`);
        // high score will be considered global data (to carry over to future levels) so use phaser3 data manager
        scene.registry.set('highScore', score);
    }
}


/* this function will cause a POWER-UP item to disappear when player interacts with that
specific powerup item (the other ones will still exist in the level until player touches them too).

Be careful how you use the food parameter vs using this.foodsGroup.  The parameter will let you
do operations on a SINGLE food powerup but bringing the entire arcade group will let you do operations
on all the food powerups at the same time...*/
export function touchPowerup(currScene, playerDino, food) {
    // if the player is dying or in the middle of reverting from its blue form to its green form or is changing from green to blue form then dont allow the powerup to be collected
    if (playerDino.isDead || currScene.isReverting || currScene.isEvolving) {
        return;
    }


    console.log("PLAYER TOUCHED A POWERUP....POWERUP NOW BEING DELETED");
    // my pseudocode (steps)
    // if player is in its green form then collect food powerup (and add a certain number of score points to score counter)
    // then food gets destroyed(disappears) after being collected,
    // then it starts a new animation (the transformation) turning into its blue dino form (like mario turning into SUPER mario).
    // player can move again after its in blue form
    if (!currScene.isTransformed) {
        food.destroy();
        currScene.highScore += 100;
        // high score will be considered global data (to carry over to future levels) so use phaser3 data manager
        increaseHighScore(currScene, currScene.highScore);
        currScene.HighScoreText.setText(`High Score\n${currScene.highScore}`);
        // only allow the player to transform if they collect the greatest food item (pizza)
        // for other food items, simply increase the high score and ignore transformation (beans, ice cream, etc).
        if (food.spriteName === "bean") {
            console.log("you collected a bean!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else if (food.spriteName === "mintIceCream") {
            console.log("you collected the mint ice cream!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else if (food.spriteName === "strwbIceCream") {
            console.log("you collected the strawberry ice cream!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else if (food.spriteName === "ChVanillaIceCream") {
            console.log("you collected the vanilla ice cream!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else {
            console.log("you collected a PIZZA, THE BEST FOOD!");
            console.log("dino is in its green form...turning to blue dino now...");
            console.log("stop playing current animation and switch to evolving animation");
            currScene.sound.play('powerUpCollectSound2', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

            playerDino.anims.stop();
            currScene.isTransformed = true; // determines if the player is currently in their blue form
            currScene.isEvolving = true; // determines if the player is in the middle of transforming from green to blue dino form, prevents the update method from overriding the evolveDino animation with other animations.

            // delete later if this doesnt work
            // all the steps below (before delayedCall) will ensure the player doesnt fall through the food block after collecting their pizza and becoming blue dino
            // enable gravity and collision for player body
            playerDino.body.allowGravity = true;
            playerDino.body.enable = true;

            // freeze horizontal movements
            playerDino.setVelocityX(0);
            playerDino.setDrag(2000,0);

            // lift player slightly before the resizing occurs, this prevents overlap with the block
            playerDino.y -= 22;

            // resize player hitbox now
            playerDino.setSize(50, 70); // original was 263,420 (width and height), I adjusted the physics size to account for the bigger dino size
            
            // play the evolve animation so the player becomes blue dino
            playerDino.play('evolveDino'); // play the evolving animation here


            // players idle animation and movement animations should now be based on the blue dinosaur spritesheet
            // I went in the update method and added the new dino blue form movement animations to take priority after player collects powerup 

            // delay player movement until animation is finished then resume the movement 
            // (and player dino should now be in their blue form)
            currScene.time.delayedCall(1000, () => {
                console.log("evolve animation finished playing, re-enabling movement..");
                currScene.isEvolving = false; // player dino is out of their 'transform' animation (finished evolving) so allow movement again
            }, [], currScene);
        }
    }
    else {
        // if player is already in its blue form then 
        // food gets destroyed after being collected
        // and collect the powerup, add score points to score counter
        // nothing about the players appearance changes
        console.log("dino is already in blue form so no transformation will occur!");
        if (food.spriteName === "bean") {
            console.log("you collected a bean!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else if (food.spriteName === "mintIceCream") {
            console.log("you collected the mint ice cream!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else if (food.spriteName === "strwbIceCream") {
            console.log("you collected the strawberry ice cream!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else if (food.spriteName === "ChVanillaIceCream") {
            console.log("you collected the vanilla ice cream!");
            currScene.sound.play('powerUpCollectSound1', { volume: 1 }); // play the powerup sound effect when the player collects a powerup

        }
        else {
            console.log("you collected a PIZZA, THE BEST FOOD!");
            currScene.sound.play('powerUpCollectSound2', { volume: 1 }); // play the powerup sound effect when the player collects a powerup
        }
        
        food.destroy();
        currScene.highScore += 100;
        // high score will be considered global data (to carry over to future levels) so use phaser3 data manager
        increaseHighScore(currScene, currScene.highScore);
        currScene.HighScoreText.setText(`High Score\n${currScene.highScore}`);

    }

}

// these two custom functions handle the player jump event
// when the player presses down on the spacebar, records the start time and sets the jump state to be active
export function handleSpaceDown(scene) {
    if (scene.playerDino.body.onFloor()) {
        scene.spaceDownTime = scene.time.now; // Record the time the spacebar is pressed 
        scene.isJumping = true; // Player has started jumping
        scene.playerDino.setVelocityY(-130); // Initial jump force 
        if (scene.isTransformed) {
            scene.sound.play('jumpSound', { volume: 1 }); // play the jump sound effect when the player jumps
            // play jump animation for blue dino form
            scene.playerDino.play('blueJump', true);
            // playing JUMPING sound
        }
        else {
            scene.sound.play('jumpSound2', { volume: 1 }); // play the jump sound effect when the player jumps

            scene.playerDino.play('jump', true); // play jump animation for green dino form
        }
    }
}

// when the player is done jumping and lets go of the spacebar bring them back down
export function handleSpaceUp(scene) {
    scene.isJumping = false; // Reset the jumping state 
}

// this function does a quick check for when the player is moving left with arrow keys, letter keys, or touch controls
export function isLeftPressed(cursors, wasd, touch) {
    return cursors?.left?.isDown || wasd?.left?.isDown || Boolean(touch?.left);
}

// this function does a quick check for when the player is moving right with arrow keys, letter keys, or touch controls
export function isRightPressed(cursors, wasd, touch) {
    return cursors?.right?.isDown || wasd?.right?.isDown || Boolean(touch?.right);
}

/* This function will control what happens when a player hits a block, specifically the FOOD block which contains
a food item inside of it that emerges after the block is hit. */
export function hitBlock(currScene, playerDino, foodBlock){

    // check if removing ''isReverting'' in this guard line will fix the issue with green dino falling through the block
    
    // if the player is dying or in the middle of reverting from its blue form to its green form or is changing from green to blue form then dont allow the block to get hit
    if (playerDino.isDead || currScene.isReverting || currScene.isEvolving) {
        return;
    }


    // each level  may have food block(s) with unique IDs so those specific IDs have to be mentioned in the conditions below
    // eg: block with ID 147 is the FIRST block in the first level, block with ID 24 is the FIRST block in the second level, etc...

    // FIRST BLOCKS IN EACH LEVEL (147 is id for block 1 in lvl 1, 24 is id for block 1 in lvl 2, 53 is for block 1 in lvl 3, 
    // 38 is for block 1 in lvl 4,124 is for block 1 in lvl 5, 7 is for block 1 in lvl 6, 26 is for block 1 in lvl 7)
    if (foodBlock.tiledID === 147 || foodBlock.tiledID === 24 || foodBlock.tiledID === 53 || foodBlock.tiledID === 38 || foodBlock.tiledID === 124 || 
        foodBlock.tiledID === 7 || foodBlock.tiledID === 26) {
        console.log("at the first block");
        if (currScene.firstBlockHit === true) {
            console.log("this particular block was already hit so no effect.");
        }
        else {
            console.log("this particular block has NOT been hit yet and now it will be.");


            // detect when player moved upwards and the player is directly underneath the block (when the collision really happens)
            if ( playerDino.body.top >= foodBlock.body.bottom - 4 &&   // small tolerance
                 playerDino.body.top <= foodBlock.body.bottom + 6 &&   // prevents false positives
                (playerDino.x + 28 > foodBlock.x && playerDino.x + 10 < foodBlock.x + 50)) {
                
                // when checking if a block was hit (and the special powerup was spawned), use the block ID number from Tiled for each block scenario
                spawnSpecialPowerup(currScene, foodBlock.tiledID);

                console.log(`\n\n\nplayerdino body.bottom value is ${playerDino.body.bottom} and foodblock body.bottom val is ${foodBlock.body.bottom}`);

                console.log("player velocity y is less than 0 and player is hitting block from below the block\n\n\n\n")
                foodBlock.setVelocity(0, -50); // move the block upwards a little bit to simulate that it was hit from the bottom

                // keep the block in place by waiting some time then stopping its movement and reseting its position
                currScene.time.delayedCall(400, () => {
                    foodBlock.setVelocity(0, 0); // stop all block movement
                    foodBlock.setY(foodBlock.initialYPos); // resets the block to its original y position (Custom property that was set earlier)
                    // now play the animation of the block turning into a dark blue block (now its useless and cant be hit again to spawn a pizza item)
                    foodBlock.setTexture('FoodBlockInactive');
                    //foodBlock.body.enable = true;
                });

                currScene.firstBlockHit = true;
                currScene.sound.play('hitFoodBlockSound', { volume: 1 }); // play the block hit sound effect when the player hits a block

            }
            else {
                console.log("\n\n\nYOU ARE NOT IN THE X and Y RANGE OF THE FOODBLOCK SO YOUR JUMP HIT DOESNT COUNT! TRY AGAIN!\n\n");
            }
        }
    }
    else {
        // SECOND BLOCKS IN EACH LEVEL
        console.log("at the second block");
        if (currScene.secondBlockHit === true) {
            console.log("this particular block was already hit so no effect.");
        }
        else {
            console.log("this particular block has NOT been hit yet and now it will be.");


            // detect when player moved upwards and the player is directly underneath the block (when the collision really happens)
            if (playerDino.body.top >= foodBlock.body.bottom - 4 &&   // small tolerance
                playerDino.body.top <= foodBlock.body.bottom + 6 &&   // prevents false positives
                (playerDino.x + 28 > foodBlock.x && playerDino.x + 10 < foodBlock.x + 50)) {
                
                // when checking if a block was hit (and the special powerup was spawned), use the block ID number from Tiled for each block scenario
                spawnSpecialPowerup(currScene, foodBlock.tiledID);

                console.log(`\n\n\nplayerdino body.bottom value is ${playerDino.body.bottom} and foodblock body.bottom val is ${foodBlock.body.bottom}`);

                console.log("player velocity y is less than 0 and player is hitting block from below the block\n\n\n\n")
                foodBlock.setVelocity(0, -50); // move the block upwards a little bit to simulate that it was hit from the bottom

                // keep the block in place by waiting some time then stopping its movement and reseting its position
                currScene.time.delayedCall(400, () => {
                    foodBlock.setVelocity(0, 0); // stop all block movement
                    foodBlock.setY(foodBlock.initialYPos); // resets the block to its original y position (Custom property that was set earlier)
                    // now play the animation of the block turning into a dark blue block (now its useless and cant be hit again to spawn a pizza item)
                    foodBlock.setTexture('FoodBlockInactive');
                    //foodBlock.body.enable = true;
                });

                currScene.secondBlockHit = true;
                currScene.sound.play('hitFoodBlockSound', { volume: 1 }); // play the block hit sound effect when the player hits a block

            }
            else {
                console.log("\n\n\nYOU ARE NOT IN THE X and Y RANGE OF THE FOODBLOCK SO YOUR JUMP HIT DOESNT COUNT! TRY AGAIN!\n\n");
            }
        }
    }



}



// this function will create the illusion of a pizza item (the special powerup) coming out of the top of a food block 
// (think of a mushroom coming out of a question mark block in a mario game)
export function spawnSpecialPowerup(scene, blockID){
    console.log("\n\ncurrently in spawn special powerup function");

    // holds the index of the pizza powerup element (-1 by default if none can be found) 
    let pizzaIdx = -1;

    // make sure to convert the food group (a physics arcade group is a 'Set' so while you can iterate with getChildren, 
    // you CANNOT use indexOf or findIndex unless you convert to basic array first)
    const childrenOfGroup = scene.foodsGroup.getChildren();

    // FIRST BLOCKS IN EACH LEVEL (147 is id for block 1 in lvl 1, 24 is id for block 1 in lvl 2, 53 is for block 1 in lvl 3, 38 is for block 1 in lvl 4,124 is for block 1 in lvl 5, 7 is for block 1 in lvl 6)
    if (blockID === 147 || blockID === 24 || blockID === 53 || blockID === 38 || blockID === 124 || blockID === 7 || blockID === 26) {
        console.log("will spawn pizza at the first block");
        
        // go through the list of foods and retrieve the index number for the food that is the FIRST PIZZA item
        pizzaIdx = childrenOfGroup.findIndex(currFood => currFood.isFirstPizza === true);
    }
    else if (blockID === 152 || blockID === 29 || blockID === 105 || blockID === 39 || blockID === 123 || blockID === 8 || blockID === 33) {
        // second blocks in Levels contains these block IDs
        console.log("will spawn pizza at the second block");

        // get the SECOND PIZZA's index number
        pizzaIdx = childrenOfGroup.findIndex(currFood => currFood.isSecondPizza === true);
    }


    // target the pizza food only , disable its body so it doesnt work until it finishes emerging from food block
    let pizzaItem = scene.foodsGroup.getChildren().at(pizzaIdx);

    // delete these later
    console.log(`spriteName:${pizzaItem.spriteName}`); // used to identify which pizza item this is
    console.log(`tiledID: ${pizzaItem.tiledID}`); // used to identify which pizza item this is
    console.log(`isFirstPizza: ${pizzaItem.isFirstPizza}`); // used to identify which pizza item this is
    console.log(`isSecondPizza: ${pizzaItem.isSecondPizza}`); // used to identify which pizza item this is


    // when physics body enabled then velocity can be adjusted, 
    // when disabled it cant move and is like a ghost item so player cant collect it
    console.log(`The pizzas physics enable condition is : ${pizzaItem.body.enable}`);
    pizzaItem.body.enable = false;

    // animate the pizza moving upwards (instead of changing velocity because that doesnt work if I disabled the body)
    scene.tweens.add({
        targets: pizzaItem,
        y: pizzaItem.y - 63,
        duration: 1000,
        ease: "Power2",
        onComplete: () => {
            // enable physics AFTER the animation is done
            pizzaItem.body.enable = true;
        }
    });

    console.log("leaving the function now\n\n");

}

// this function will handle the collision between the player and the spike obstacles in the levels
export function touchSpikes(currScene, playerDino){
    console.log("player collided with a set of spikes somewhere in the level");

    // Prevent re-running while already in the death sequence
    if (playerDino.isDead) {
        return;
    }

    // for the blue dino, initiate the blue death animation, otherwise just play the green dino animation as normal
    if (currScene.isTransformed) {
        playerDino.isDead = true;

        // Play the death sound once when death starts
        currScene.sound.play('playerDeathSound2', { volume: 1 });
        
        // blues dino death anim plays below
        if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key != 'blueDie') {
            // Disable collision on every side of the players collision box within the world bounds 
            playerDino.setCollideWorldBounds(false);
            playerDino.body.checkCollision.up = false;
            playerDino.body.checkCollision.down = false;
            playerDino.body.checkCollision.left = false;
            playerDino.body.checkCollision.right = false;

            playerDino.anims.stop(); // stop the current animation
            playerDino.play('blueDie', true); // play death animation

            // make player rise up a little bit  then drop by using velocity and gravity during their death animation
            playerDino.setVelocityY(-275);

            // make spikes non physical so the player can pass through them and not bounce on them a second time (for any spikes that the player falls on top of)
            passThroughSpikes(currScene);

            //keyboard will not work during this time until game restarts   
            currScene.input.keyboard.enabled = false;

            // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
            currScene.cursors.left.isDown = false;
            currScene.cursors.right.isDown = false;

            currScene.time.delayedCall(2000, () => {
                // during delay...the scene restarts, 
                // and then the player can be moved once again with keyboard controls
                playerDino.isDead = false;

                currScene.scene.restart();

                currScene.registry.set('isTransformed', false);
                currScene.input.keyboard.enabled = true
            });

        }
    }
    else {
        // green dino death anim plays below
        if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key != 'die') {
            playerDino.isDead = true;

            // Play the death sound once when death starts
            currScene.sound.play('playerDeathSound2', { volume: 1 });
        
            // Disable collision on every side of the players collision box within the world bounds 
            playerDino.setCollideWorldBounds(false);
            playerDino.body.checkCollision.up = false;
            playerDino.body.checkCollision.down = false;
            playerDino.body.checkCollision.left = false;
            playerDino.body.checkCollision.right = false;

            playerDino.anims.stop(); // stop the current animation
            playerDino.play('die', true); // play death animation


            // make player rise up a little bit  then drop by using velocity and gravity during their death animation
            playerDino.setVelocityY(-275);

            // make spikes non physical so the player can pass through them and not bounce on them a second time (for any spikes that the player falls on top of)
            passThroughSpikes(currScene);

            //keyboard will not work during this time until game restarts   
            currScene.input.keyboard.enabled = false;

            // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
            currScene.cursors.left.isDown = false;
            currScene.cursors.right.isDown = false;

            currScene.time.delayedCall(2000, () => {
                playerDino.isDead = false;

                // during delay...the scene restarts, 
                // and then the player can be moved once again with keyboard controls
                currScene.scene.restart();
                currScene.input.keyboard.enabled = true
            });

        }
    }
}

// this function handles the event in which player (blue or green form) collides with any robot enemies (3 different enemies)
export function hitEnemy(currScene, playerDino, enemy) {
    // enemy tiled ID property is linked to the object ID property in the Tiled app
    // for example, if it says enemy 49 then it really means the first triceratops in the level
    // which has ID number 49 assigned to it in the properties page on the Tiled application.

    // if the player is dying or in the middle of reverting from its blue form to its green form or is changing from green to blue form then dont allow the enemey to collilde with player
    if (playerDino.isDead || currScene.isReverting || currScene.isEvolving) {
        return;
    }

    if (enemy.tiledID){
        console.log(`Player collided with tiled enemy #${enemy.tiledID}!`);// Debugging statement to verify custom property has an actual value (if it doesnt exist then its undefined and will be skipped)
    }

    if (enemy.tiledName){
        console.log(`Player collided with enemy named:${enemy.tiledName}!`); // Debugging statement to verify custom property has an actual value (if it doesnt exist then its undefined and will be skipped)
    }

    /* blue dino logic
    Player dino (blue form) can take a hit from enemies if the blue dino 
    is hit from left side or right side which will cause it to 
    revert to its green form. 
    */
    if (currScene.isTransformed) {
        console.log("dino is in BLUE FORM");

        // quick update 3/3/25 at 5:57pm, I added a second condition here to make sure that the player doesnt KILL an enemy while its in the middle of dying and falling down the level
        if ((playerDino.y < enemy.y - 50) && (playerDino.anims.currentAnim.key != 'blueDie')) {
            console.log("player has landed on top of the enemy");
            console.log(`players y height value was ${playerDino.y} and enemy y height value was ${enemy.y}`)
            currScene.sound.play('crushEnemySound', { volume: 1 }); // stomp sound effect is played when blue form dino lands on top of an enemy directly.

            enemy.destroy();
            currScene.highScore += 300;
            // high score will be considered global data (to carry over to future levels) so use phaser3 data manager
            increaseHighScore(currScene, currScene.highScore);
            currScene.HighScoreText.setText(`High Score\n${currScene.highScore}`);
        }
        else {
            console.log("dino has collided with some enemy from either the right or left side");
            currScene.invincibleDinoState = true; // set player dino's invincible state to be active (to take a free hit from enemies)
            currScene.isReverting = true; // player dino is in the middle of reverting from blue to green form (to prevent update method from overriding the revertDino animation with other animations)
            
            if (currScene.sound.get('playerRevertFormSound') && currScene.sound.get('playerRevertFormSound').isPlaying) {
                console.log("playerRevertFormSound is already playing, so dont play it again");
            }
            else{    
                currScene.sound.play('playerRevertFormSound', { volume: 1 }); // reverting sound effect is played when player goes from blue to green dino form
            }

            // allows the player dino to move left and right through the enemy while they're reverting to green form (temporarily) 
            playerDino.body.checkCollision.left = false;
            playerDino.body.checkCollision.right = false;

            // delay player movement until animation is finished then resume the movement 
            // (and player dino should now be in their green form)
            currScene.time.delayedCall(900, () => {
                if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key !== 'dinoRevertAnim') {
                    playerDino.play('dinoRevertAnim'); // play the reverting animation here
                }

                console.log("revert form animation finished playing, re-enabling movement..");
                currScene.isTransformed = false; // player is no longer be in its transformed state
                currScene.invincibleDinoState = false; // players invincible state has finished

                playerDino.body.checkCollision.left = true;
                playerDino.body.checkCollision.right = true;
                playerDino.setSize(28, 50); // original was 263,420 (width and height)
            });
            currScene.isReverting = false; // player dino is out of their 'revert' animation (finished reverting) so allow movement again    
        }
    }
    else {
        // Green dino logic
        // check if the current animation key isnt the death animation ( walking, standing still, or something else)
        if (playerDino.anims.currentAnim && playerDino.anims.currentAnim.key !== 'die') {
            playerDino.isDead = true; // dead flag is true at this point

            currScene.sound.play('playerDeathSound2', { volume: 1 }); // death sound is played when the player is green form

            stopAllMovement(currScene); // shut down all movements between player and enemy

            // Disable collision on every side of the players collision box (within world bounds)
            playerDino.setCollideWorldBounds(false);
            playerDino.body.checkCollision.up = false;
            playerDino.body.checkCollision.down = false;
            playerDino.body.checkCollision.left = false;
            playerDino.body.checkCollision.right = false;

            playerDino.anims.stop(); // stop the current animation
            playerDino.play('die', true); // play death animation

            // make player rise up a little bit  then drop by using velocity and gravity during their death animation
            playerDino.setVelocityY(-375);

            //keyboard will not work during this time until game restarts
            currScene.input.keyboard.enabled = false;

            // Reset left and right arrow key cursor inputs (to avoid any keys continuing to be registered during player collision / death)
            currScene.cursors.left.isDown = false;
            currScene.cursors.right.isDown = false;


            // Add a delay before stopping the player's movement 
            currScene.time.delayedCall(2000, () => {
                // during delay the players body wont be able to move anymore, the scene restarts, 
                // and then the player can be moved once again with keyboard controls
                playerDino.body.moves = false;
                currScene.scene.restart();
                currScene.input.keyboard.enabled = true
                playerDino.isDead = false;
            });
        }
    }
}


// this function shuts down all player and enemy movements (to be used with hitEnemy overlap function)
export function stopAllMovement(scene) {
    // Stop player movement 
    scene.playerDino.setVelocity(0);

    // Stop all enemies movement
    // the filter condition ensures that only enemy groups that actually exist will be cycled through (to prevent the game from crashing if certain enemy groups are not included in certain levels like the moon level for example)
    let enemyGroups = [scene.enemies, scene.enemies2, scene.enemies3].filter(group => group);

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
export function passThroughSpikes(scene){
    console.log("calling passThroughSpikes method");
    scene.spikesGroup.children.iterate(function (currentSpike) {
        if (currentSpike) {
            console.log("disabling spike physical body so player can go through it (if its a bottom spike obstacle)");
            currentSpike.body.checkCollision.up = false;
            currentSpike.body.checkCollision.down = false;
            currentSpike.body.checkCollision.right = false;
            currentSpike.body.checkCollision.left = false;

        }
        else {
            console.log("current spike obj does not exist");
        }
    }, this);
}



// this function handles when the fireball projectiles emerge from the player and moves in a certain direction
export function shootFireBalls(scene){
    console.log("firing fireballs from blue dino now!");

    // play the fireball sound effect when the player shoots a fireball
    scene.sound.play('fireBallSound', { volume: 1 });

    const fire = scene.fireBreathGroup.create(scene.playerDino.x, scene.playerDino.y, 'blueFireBall');
    
    // adjust properties of the projectile below..
    fire.setScale(0.2, 0.2);
    
    // special animation for the fireball to look like its scorching sizzling after being shot out
    fire.play('fireBallShoot');

    // a check to ensure the fireball goes in the same direction the player last moved
    if (scene.playerDino.facing === 'left') {
        fire.setFlipX(true);
        // if the player is holding shift down then make the fireball shoot out faster than the player is running.
        if (scene.cursors.shift.isDown) {
            fire.setVelocityX(-800);
        }
        else {
            // player isnt holding shift down (so they must be walking instead..)
            fire.setVelocityX(-700);
        }

        
    }
    else {
        // player is facing right (or some other direction that isnt 'left')
        fire.setFlipX(false);
        // if the player is holding shift down then make the fireball shoot out faster than the player is running.
        if (scene.cursors.shift.isDown) {
            fire.setVelocityX(800);
        }
        else {
            // player isnt holding shift down (so they must be walking instead..)
            fire.setVelocityX(700);
        }
    }

}

// this function handles when fireballs collide with the enemies and score will increase
export function fireHitsEnemy(scene,fireBall, enemy){
    fireBall.destroy();

    if (enemy.tiledID) {
        console.log(`Fireball collided with tiled enemy #${enemy.tiledID}!`);// Debugging statement to verify custom property has an actual value (if it doesnt exist then its undefined and will be skipped)
    }

    if (enemy.tiledName) {
        console.log(`Fireball collided with enemy named:${enemy.tiledName}!`); // Debugging statement to verify custom property has an actual value (if it doesnt exist then its undefined and will be skipped)
    }


    // stop all movement of the enemy
    enemy.body.moves = false;

    console.log(`\n\n\nTHE CURRENT ENEMY  NAME IS ${enemy.tiledName}!!!!!!!\n\n\n`);
    console.log(`\n\n\nTHE CURRENT ENEMY  NAME IS ${enemy.tiledName}!!!!!!!\n\n\n`);
    console.log(`\n\n\nTHE CURRENT ENEMY  NAME IS ${enemy.tiledName}!!!!!!!\n\n\n`);

    // this special animation plays only when the fireball makes contact with the enemy (could be a robot t-rex,triceratops,or pterosaur)
    if (enemy.tiledName === 'trex') {
        enemy.play("robotrexdeath", true);
        enemy.body.enable = false;// turn off physics in the sprite object so player can pass through the enemy as they're dying.
    } else if (enemy.tiledName === 'tcera') {
        enemy.play("robotriceradeath", true);
        enemy.body.enable = false;
    }
    else if (enemy.tiledName === 'pteros') {
        enemy.play("robopterodeath", true);
        enemy.body.enable = false;
    }

    // after a time delay, completely destroy the enemy object and update the high score
    scene.time.delayedCall(2000, () => {
        enemy.destroy();
        
        scene.sound.play('crushEnemySound', { volume: 1 }); // stomp sound effect is played when enemies are hit with the fireballs from the player (reusing the same sound effect)

        scene.highScore += 100;
        // high score will be considered global data (to carry over to future levels) so use phaser3 data manager
        increaseHighScore(scene, scene.highScore);

        scene.HighScoreText.setText(`High Score\n${scene.highScore}`);
        console.log("fireball HIT an enemy");
    }, [], scene);
}

/* this function handles the purple orbs that act as projectiles which emerge from the boss and target the player.The orbs have a slight speed delay and are set to various sizes
to provide a challenging boss fight experience. */
export function shootSkeletonMagicOrbs(scene) {
    // console.log("firing magic purple orbs from the skeleton king now!");
    const magiOrb = scene.evilOrbsGroup.create(scene.skeletonBossEnemy.x, scene.skeletonBossEnemy.y, 'purpleMagicOrb');

    // adjust properties of the projectile below..
    magiOrb.body.allowGravity = false;
    magiOrb.body.immovable = true;

    // use this flag var to allow the magic orb projectiles to actually follow the player (as long as its set to true) at every frame via the update() method
    // magiOrb.isHoming = true;

    // generate a list of various sizes that the magic orbs can spawn as (their scale size)
    // each orb will be generated with one of these random sizes so they may be big or small orbs
    const variousOrbSizes = [[1, 1], [0.8, 0.8], [0.5, 0.5]];
    let randomSizeChoice = Phaser.Utils.Array.GetRandom(variousOrbSizes);
    magiOrb.setScale(randomSizeChoice[0], randomSizeChoice[1]);
    console.log(`${randomSizeChoice[0]} and ${randomSizeChoice[1]}`)

    // special animation for the purple magic orbs that are summoned by the skeleton king NPC
    magiOrb.play('magicOrbShoot');

    // testing out various velocity vals, delete this later and replace with a more precise velocity val
    // magiOrb.setVelocityX(-400);

    scene.sound.play('boss1MagicOrbSoundPlay', { volume: 1 }); // play the magic orb sound effect when the skeleton boss shoots a magic orb


    // calculate a custom angle and velocity for the magic orb projectile to follow the player correctly
    const orbAngle = Phaser.Math.Angle.Between(magiOrb.x, magiOrb.y, scene.playerDino.x, scene.playerDino.y);
    const orbSpeed = 400;

    magiOrb.setVelocity(Math.cos(orbAngle) * orbSpeed, Math.sin(orbAngle) * orbSpeed);

}


// this function handles when any projectile from any boss collides with the player 
export function projectilesHitPlayer(currScene,  player, projectileEvil) {
    console.log("a projectile has collided with player and was destroyed.");
    console.log(`Player x position is ${player.x} after colliding with magic orb`);
    projectileEvil.destroy();

    // if the player is dying or in the middle of reverting from its blue form to its green form or is changing from green to blue form then ignore further hits
    if (player.isDead || currScene.isReverting || currScene.isEvolving) {
        return;
    }

    // Scenario where the blue dino form gets hit by any sort of projectile
    if (currScene.isTransformed) {
        console.log("Blue dino was hit by an projectile! Player will revert to green form and get one more chance at life");

        // currScene.powerUpBlockCollider.active = false; maybe add this later? or delete it if not used
        currScene.invincibleDinoState = true;
        // set the reverting flag to true (this will help avoid the animation from being missed)
        currScene.isReverting = true;

        // active gravity and collisions
        player.body.allowGravity = true;
        player.body.enable = true;

        // freeze horizontal movement
        player.setVelocity(0,0);
        player.setDrag(2000,0);
        
        // disable block collider so the resizing of the dino doesnt cause any sinking (if player is standing on top of a block)
        // currScene.powerUpBlockCollider.active = false;

        // Play revert to green dino form animation
        player.play('dinoRevertAnim', true);

        // After animation finishes, revert to green form
        currScene.time.delayedCall(1000, () => {

            // resize green dino's physics body hitbox  correctly
            player.setSize(28, 50);

            // lift the player slightly to avoid the overlap with any blocks below them
            player.y -= 24;

            // restore the player to block collider at this point
            // currScene.powerUpBlockCollider.active = true;

            // reset flag vars
            currScene.isReverting = false;
            currScene.isTransformed = false;
            currScene.invincibleDinoState = false;
        });

        return; // IMPORTANT: stop here so green-dino death code doesn't run
    }

    // -------------------------
    // GREEN DINO GETS HIT BY PROJECTILE
    // -------------------------
    console.log("Green dino was hit by a projectile - instant death.");

    player.isDead = true;

    // disable the hitBlock function through the collider var
    // currScene.powerUpBlockCollider.active = false;
    
    // Disable collision on all sides
    player.setCollideWorldBounds(false);
    player.body.checkCollision.up = false;
    player.body.checkCollision.down = false;
    player.body.checkCollision.left = false;
    player.body.checkCollision.right = false;


    // freeze horizontal movement
    player.setVelocity(0, 0);
    player.setDrag(2000, 0);
    
    // Stop current animation and play death animation
    player.anims.stop();
    player.play('die', true);

    // Make player rise up then fall
    player.y -= 24;

    // Add bounce impulse when the player dies after being hit by any magic orb
    player.setVelocityY(-250); 

    // Disable keyboard input
    currScene.input.keyboard.enabled = false;
    currScene.cursors.left.isDown = false;
    currScene.cursors.right.isDown = false;

    // Restart scene after delay
    currScene.time.delayedCall(2000, () => {
        player.body.enable = false; // ensure the dead player cant interact with any objects while dying and falling

        // player.body.moves = false;
        currScene.scene.restart();
        player.isDead = false;
        currScene.input.keyboard.enabled = true;
        // currScene.powerUpBlockCollider.active = true;

    });


}

/*this function plays looping background music for the scene (any of the levels or the title menu)
and automatically stop it when the scene shuts dow*/
export function playLoopingMusic(scene, audioKey, volume = 0.6) {
    // Do a check to Ensure the browser's audio context is active (bypasses autoplay lock if a click just happened)
    if (scene.sound.context && scene.sound.context.state === 'suspended') {
        console.log("Resuming audio context to bypass autoplay lock");
        scene.sound.context.resume();
    }

    // Create and play the music
    const music = scene.sound.add(audioKey, {
        loop: true,
        volume: volume
    });
    console.log(`Playing looping music: ${audioKey} at volume: ${volume}`);
    music.play();
    
    //  Stop music when scene shuts down
    scene.events.once('shutdown', () => {
        music.stop();
    });

    return music;
}