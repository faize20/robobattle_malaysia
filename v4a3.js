// ROBOT ID  : FEnu10UseUp2PN35
// ROBOT KEY : 14246ae0aaa4737dd768b495a91b76500830415fd972b6069111579ed2f991c1

//plan 1-sniper v4.2(ada memory,tak tembak kawan,ada list kawan)
context.action.desiredScan = 360;

var closeone = context.state.proximity[0] || false;
var front = context.state.scanner.robot[0] || false;
var front2 = context.state.scanner.robot[1] || false;
let nama = ["nothingbot","Debug 1", "RIG_ALPHA", "RIG_Ten"];

// create a persistent frame counter in memory
// runs once per frame of simulation
if (!('counter' in context.memory)) context.memory.counter = 0;
context.memory.counter++;

// persistent memory for first sighting
if (!('noEnemy' in context.memory)) context.memory.noEnemy = null;

// move forward towards center of arena for first 50 frame ...
if (context.memory.counter < 50) {
    context.action.desiredAngle = context.state.angleToCenter + 1.56;
    context.action.desiredForce = 0.0005;   
    
} else if (context.memory.counter > 60 && context.memory.counter < 2000) {
    // --- PROXIMITY: avoid wall/slow down near entities (guard for closeone=false) ---
    // if (closeone > 0) {
    //     if (closeone.entityType == "robot") {
    //         context.action.desiredAngle = context.state.angleToCenter;
    //         context.action.desiredForce = 0.001;
    //     } else if (closeone.entityType == "wall") {
    //         context.action.desiredAngle = context.state.angleToCenter;
    //         context.action.desiredForce = 0.0008;
    //     }
    // }
 
    //sensor scanner
    if (context.state.scanner.robot.length > 0) {
        if (front.active == true || front2.active == true) {
            if (nama.includes(front.name)) {
                context.action.desiredLaunch = false;
                context.action.desiredAngle = context.state.angle + 0.09;
            }else{
                if (front.range > 350){
                    context.action.desiredForce = 0.0003;
                }else if (front.range > 400){
                    context.action.desiredForce = -0.0003; 
                }else {
                    context.action.desiredAngle = (context.state.angle - (context.state.angle - front.angleFromRobot));
                    context.action.desiredLaunch = true;
                }
            }

        }else if (front.active == false) {
            context.action.desiredLaunch = false;
            context.action.desiredAngle = context.state.angle + 0.04;   
        }
    }else {
        context.action.desiredAngle = context.state.angle + 0.09;
    }
} else {
    if (context.round.remaining > 57.5) {
        context.action.desiredAngle = context.state.angleToCenter;
        context.action.desiredForce = 0.0008;
    }

    // --- PROXIMITY: avoid wall/slow down near entities (guard for closeone=false) ---
    if (closeone > 0) {
        if (closeone.entityType == "robot") {
            context.action.desiredAngle = context.state.angleToCenter;
            context.action.desiredForce = 0.001;
        } else if (closeone.entityType == "wall") {
            context.action.desiredAngle = context.state.angleToCenter;
            context.action.desiredForce = 0.0005;
        }
    }
 
    //sensor scanner
    if (context.state.scanner.robot.length > 0) {
        if (front.active == true) {
            if (nama.includes(front.name)) {
                if (context.round.active > 2) {
                    context.action.desiredLaunch = false;
                    context.action.desiredAngle = context.state.angle + 0.09;
                }else {
                    context.action.desiredLaunch = true;
                    context.action.desiredAngle = (context.state.angle - (context.state.angle - front.angleFromRobot));
                } 
            }else{
                if (front.range > 350){
                    context.action.desiredForce = 0.0003;
                }else if (front.range > 400){
                    context.action.desiredForce = -0.0003; 
                }else {
                    context.action.desiredAngle = (context.state.angle - (context.state.angle - front.angleFromRobot));
                    context.action.desiredLaunch = true;
                }
            }

        }else if (front.active == false) {
            context.action.desiredLaunch = false;
            context.action.desiredAngle = context.state.angle + 0.04;   
        }
    } else {
        context.memory.noEnemy++;
        if (context.memory.noEnemy < 90) {
            context.action.desiredAngle = context.state.angle + 0.09;
        } else if (context.memory.noEnemy > 100) {
            context.action.desiredAngle = context.state.angleToCenter;
            context.action.desiredForce = 0.0006;
            if (context.memory.noEnemy > 125) { 
                context.memory.noEnemy = 0;
            }
        }
    }
}