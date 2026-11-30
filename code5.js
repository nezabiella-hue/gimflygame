gdjs.PauseMenuCode = {};
gdjs.PauseMenuCode.localVariables = [];
gdjs.PauseMenuCode.idToCallbackMap = new Map();
gdjs.PauseMenuCode.GDCursorObjects1= [];
gdjs.PauseMenuCode.GDCursorObjects2= [];
gdjs.PauseMenuCode.GDCursorObjects3= [];
gdjs.PauseMenuCode.GDCursorObjects4= [];
gdjs.PauseMenuCode.GDCursorBoundariesObjects1= [];
gdjs.PauseMenuCode.GDCursorBoundariesObjects2= [];
gdjs.PauseMenuCode.GDCursorBoundariesObjects3= [];
gdjs.PauseMenuCode.GDCursorBoundariesObjects4= [];
gdjs.PauseMenuCode.GDBlueFlameObjects1= [];
gdjs.PauseMenuCode.GDBlueFlameObjects2= [];
gdjs.PauseMenuCode.GDBlueFlameObjects3= [];
gdjs.PauseMenuCode.GDBlueFlameObjects4= [];
gdjs.PauseMenuCode.GDTransitionObjObjects1= [];
gdjs.PauseMenuCode.GDTransitionObjObjects2= [];
gdjs.PauseMenuCode.GDTransitionObjObjects3= [];
gdjs.PauseMenuCode.GDTransitionObjObjects4= [];
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1= [];
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects2= [];
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects3= [];
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects4= [];
gdjs.PauseMenuCode.GDResumeTextObjects1= [];
gdjs.PauseMenuCode.GDResumeTextObjects2= [];
gdjs.PauseMenuCode.GDResumeTextObjects3= [];
gdjs.PauseMenuCode.GDResumeTextObjects4= [];
gdjs.PauseMenuCode.GDPauseTextObjects1= [];
gdjs.PauseMenuCode.GDPauseTextObjects2= [];
gdjs.PauseMenuCode.GDPauseTextObjects3= [];
gdjs.PauseMenuCode.GDPauseTextObjects4= [];
gdjs.PauseMenuCode.GDLevelSelectTextObjects1= [];
gdjs.PauseMenuCode.GDLevelSelectTextObjects2= [];
gdjs.PauseMenuCode.GDLevelSelectTextObjects3= [];
gdjs.PauseMenuCode.GDLevelSelectTextObjects4= [];
gdjs.PauseMenuCode.GDFPSObjects1= [];
gdjs.PauseMenuCode.GDFPSObjects2= [];
gdjs.PauseMenuCode.GDFPSObjects3= [];
gdjs.PauseMenuCode.GDFPSObjects4= [];
gdjs.PauseMenuCode.GDPauseTitleObjects1= [];
gdjs.PauseMenuCode.GDPauseTitleObjects2= [];
gdjs.PauseMenuCode.GDPauseTitleObjects3= [];
gdjs.PauseMenuCode.GDPauseTitleObjects4= [];
gdjs.PauseMenuCode.GDPauseBGObjects1= [];
gdjs.PauseMenuCode.GDPauseBGObjects2= [];
gdjs.PauseMenuCode.GDPauseBGObjects3= [];
gdjs.PauseMenuCode.GDPauseBGObjects4= [];


gdjs.PauseMenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.PauseMenuCode.GDTransitionObjObjects2);
{for(var i = 0, len = gdjs.PauseMenuCode.GDTransitionObjObjects2.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDTransitionObjObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Backward", 0, null);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) - (70));
}
}

}


};gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorBoundariesObjects1Objects = Hashtable.newFrom({"CursorBoundaries": gdjs.PauseMenuCode.GDCursorBoundariesObjects1});
gdjs.PauseMenuCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30995076);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects3);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects3.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects3[i].activateBehavior("SmoothCamera", true);
}
}
{gdjs.evtsExt__EdgeScrollCamera__EnableEdgeScrollCamera.func(runtimeScene, false, null);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("mouse");
}
}

}


};gdjs.PauseMenuCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30998244);
}
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Axis_pushed.func(runtimeScene, 1, "Left", "Any", null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Any_Button_pressed.func(runtimeScene, 1, null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30999428);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("keyboard");
}
}

}


};gdjs.PauseMenuCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "keyboard");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.PauseMenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "mouse");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].setCenterPositionInScene(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{gdjs.evtsExt__EdgeScrollCamera__EnableEdgeScrollCamera.func(runtimeScene, true, null);
}
{gdjs.evtsExt__EdgeScrollCamera__ConfigureEdgeScrollCamera.func(runtimeScene, 100, 600, "", 1, "Constant speed", null);
}

{ //Subevents
gdjs.PauseMenuCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.PauseMenuCode.GDCursorObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDResumeTextObjects1Objects = Hashtable.newFrom({"ResumeText": gdjs.PauseMenuCode.GDResumeTextObjects1});
gdjs.PauseMenuCode.asyncCallback31006172 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.PauseMenuCode.localVariables);
{gdjs.evtTools.window.setGameResolutionSize(runtimeScene, 640, 360);
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, gdjs.evtTools.sound.getMusicOnChannelVolume(runtimeScene, 1) + (70));
}
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}
gdjs.PauseMenuCode.localVariables.length = 0;
}
gdjs.PauseMenuCode.idToCallbackMap.set(31006172, gdjs.PauseMenuCode.asyncCallback31006172);
gdjs.PauseMenuCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.PauseMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.PauseMenuCode.asyncCallback31006172(runtimeScene, asyncObjectsList)), 31006172, asyncObjectsList);
}
}

}


};gdjs.PauseMenuCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("Playstation").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("XBox").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(31004764);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.PauseMenuCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.PauseMenuCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.PauseMenuCode.GDCursorObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDResumeTextObjects1Objects = Hashtable.newFrom({"ResumeText": gdjs.PauseMenuCode.GDResumeTextObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.PauseMenuCode.GDCursorObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDLevelSelectTextObjects1Objects = Hashtable.newFrom({"LevelSelectText": gdjs.PauseMenuCode.GDLevelSelectTextObjects1});
gdjs.PauseMenuCode.asyncCallback31011980 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.PauseMenuCode.localVariables);
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelSelect", true);
}
gdjs.PauseMenuCode.localVariables.length = 0;
}
gdjs.PauseMenuCode.idToCallbackMap.set(31011980, gdjs.PauseMenuCode.asyncCallback31011980);
gdjs.PauseMenuCode.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.PauseMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.PauseMenuCode.asyncCallback31011980(runtimeScene, asyncObjectsList)), 31011980, asyncObjectsList);
}
}

}


};gdjs.PauseMenuCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("Playstation").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("XBox").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(31010132);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.PauseMenuCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("timeStamp").setString(gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "mon") + 1) + "/" + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "mday")) + "/" + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "year") + 1900) + " " + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "hour")) + ":" + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "min")));
}
{gdjs.evtTools.storage.writeStringInJSONFile("SavingLoading", runtimeScene.getGame().getVariables().getFromIndex(2).getChild("currentSaveSlot").getAsString(), gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.PauseMenuCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.PauseMenuCode.GDCursorObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDLevelSelectTextObjects1Objects = Hashtable.newFrom({"LevelSelectText": gdjs.PauseMenuCode.GDLevelSelectTextObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.PauseMenuCode.GDCursorObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDQuitToTitleScreenTextObjects1Objects = Hashtable.newFrom({"QuitToTitleScreenText": gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1});
gdjs.PauseMenuCode.eventsList8 = function(runtimeScene, asyncObjectsList) {

{


let isConditionTrue_0 = false;
{
}

}


};gdjs.PauseMenuCode.asyncCallback31018732 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.PauseMenuCode.localVariables);
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 1);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "TitleScreen", true);
}

{ //Subevents
gdjs.PauseMenuCode.eventsList8(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.PauseMenuCode.localVariables.length = 0;
}
gdjs.PauseMenuCode.idToCallbackMap.set(31018732, gdjs.PauseMenuCode.asyncCallback31018732);
gdjs.PauseMenuCode.eventsList9 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.PauseMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.PauseMenuCode.asyncCallback31018732(runtimeScene, asyncObjectsList)), 31018732, asyncObjectsList);
}
}

}


};gdjs.PauseMenuCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("Playstation").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("XBox").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(31015156);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.PauseMenuCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("timeStamp").setString(gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "mon") + 1) + "/" + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "mday")) + "/" + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "year") + 1900) + " " + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "hour")) + ":" + gdjs.evtTools.common.toString(gdjs.evtTools.runtimeScene.getTime(runtimeScene, "min")));
}
{gdjs.evtTools.storage.writeStringInJSONFile("SavingLoading", runtimeScene.getGame().getVariables().getFromIndex(2).getChild("currentSaveSlot").getAsString(), gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.PauseMenuCode.eventsList9(runtimeScene);} //End of subevents
}

}


};gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.PauseMenuCode.GDCursorObjects1});
gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDQuitToTitleScreenTextObjects1Objects = Hashtable.newFrom({"QuitToTitleScreenText": gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1});
gdjs.PauseMenuCode.eventsList11 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.PauseMenuCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.PauseMenuCode.GDCursorObjects1.length !== 0 ? gdjs.PauseMenuCode.GDCursorObjects1[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorBoundariesObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorBoundariesObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].hide();
}
}
{gdjs.evtTools.window.setGameResolutionSize(runtimeScene, 1920, 1080);
}

{ //Subevents
gdjs.PauseMenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BlueFlame"), gdjs.PauseMenuCode.GDBlueFlameObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.PauseMenuCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 1080, "", 0);
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].separateFromObjectsList(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorBoundariesObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.PauseMenuCode.GDBlueFlameObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDBlueFlameObjects1[i].setPosition((( gdjs.PauseMenuCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.PauseMenuCode.GDCursorObjects1[0].getCenterXInScene()),(( gdjs.PauseMenuCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.PauseMenuCode.GDCursorObjects1[0].getCenterYInScene()) + 10);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Gamepads__C_Axis_pushed.func(runtimeScene, 1, "Left", "Any", null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateStick(gdjs.evtsExt__Gamepads__StickAngle.func(runtimeScene, 1, "Left", null), gdjs.evtsExt__Gamepads__StickForce.func(runtimeScene, 1, "Left", null));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateDownKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateUpKey();
}
}
}

}


{


gdjs.PauseMenuCode.eventsList3(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("FPS"), gdjs.PauseMenuCode.GDFPSObjects1);
{for(var i = 0, len = gdjs.PauseMenuCode.GDFPSObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDFPSObjects1[i].getBehavior("Text").setText("FPS:" + gdjs.evtTools.common.toString(Math.round(1 / gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("Playstation").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("XBox").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResumeText"), gdjs.PauseMenuCode.GDResumeTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects, gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDResumeTextObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PauseMenuCode.GDResumeTextObjects1 */
{for(var i = 0, len = gdjs.PauseMenuCode.GDResumeTextObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDResumeTextObjects1[i].setColor("255;198;0");
}
}

{ //Subevents
gdjs.PauseMenuCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResumeText"), gdjs.PauseMenuCode.GDResumeTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects, gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDResumeTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PauseMenuCode.GDResumeTextObjects1 */
{for(var i = 0, len = gdjs.PauseMenuCode.GDResumeTextObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDResumeTextObjects1[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSelectText"), gdjs.PauseMenuCode.GDLevelSelectTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects, gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDLevelSelectTextObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PauseMenuCode.GDLevelSelectTextObjects1 */
{for(var i = 0, len = gdjs.PauseMenuCode.GDLevelSelectTextObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDLevelSelectTextObjects1[i].setColor("255;198;0");
}
}

{ //Subevents
gdjs.PauseMenuCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("LevelSelectText"), gdjs.PauseMenuCode.GDLevelSelectTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects, gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDLevelSelectTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PauseMenuCode.GDLevelSelectTextObjects1 */
{for(var i = 0, len = gdjs.PauseMenuCode.GDLevelSelectTextObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDLevelSelectTextObjects1[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuitToTitleScreenText"), gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects, gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDQuitToTitleScreenTextObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1 */
{for(var i = 0, len = gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1[i].setColor("255;198;0");
}
}

{ //Subevents
gdjs.PauseMenuCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.PauseMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuitToTitleScreenText"), gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDCursorObjects1Objects, gdjs.PauseMenuCode.mapOfGDgdjs_9546PauseMenuCode_9546GDQuitToTitleScreenTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1 */
{for(var i = 0, len = gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1.length ;i < len;++i) {
    gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1[i].setColor("255;255;255");
}
}
}

}


};

gdjs.PauseMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.PauseMenuCode.GDCursorObjects1.length = 0;
gdjs.PauseMenuCode.GDCursorObjects2.length = 0;
gdjs.PauseMenuCode.GDCursorObjects3.length = 0;
gdjs.PauseMenuCode.GDCursorObjects4.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects1.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects2.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects3.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects4.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects1.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects2.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects3.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects4.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects1.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects2.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects3.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects4.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects2.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects3.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects4.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects1.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects2.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects3.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects4.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects1.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects2.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects3.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects4.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects1.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects2.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects3.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects4.length = 0;
gdjs.PauseMenuCode.GDFPSObjects1.length = 0;
gdjs.PauseMenuCode.GDFPSObjects2.length = 0;
gdjs.PauseMenuCode.GDFPSObjects3.length = 0;
gdjs.PauseMenuCode.GDFPSObjects4.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects1.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects2.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects3.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects4.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects1.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects2.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects3.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects4.length = 0;

gdjs.PauseMenuCode.eventsList11(runtimeScene);
gdjs.PauseMenuCode.GDCursorObjects1.length = 0;
gdjs.PauseMenuCode.GDCursorObjects2.length = 0;
gdjs.PauseMenuCode.GDCursorObjects3.length = 0;
gdjs.PauseMenuCode.GDCursorObjects4.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects1.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects2.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects3.length = 0;
gdjs.PauseMenuCode.GDCursorBoundariesObjects4.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects1.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects2.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects3.length = 0;
gdjs.PauseMenuCode.GDBlueFlameObjects4.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects1.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects2.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects3.length = 0;
gdjs.PauseMenuCode.GDTransitionObjObjects4.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects1.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects2.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects3.length = 0;
gdjs.PauseMenuCode.GDQuitToTitleScreenTextObjects4.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects1.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects2.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects3.length = 0;
gdjs.PauseMenuCode.GDResumeTextObjects4.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects1.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects2.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects3.length = 0;
gdjs.PauseMenuCode.GDPauseTextObjects4.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects1.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects2.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects3.length = 0;
gdjs.PauseMenuCode.GDLevelSelectTextObjects4.length = 0;
gdjs.PauseMenuCode.GDFPSObjects1.length = 0;
gdjs.PauseMenuCode.GDFPSObjects2.length = 0;
gdjs.PauseMenuCode.GDFPSObjects3.length = 0;
gdjs.PauseMenuCode.GDFPSObjects4.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects1.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects2.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects3.length = 0;
gdjs.PauseMenuCode.GDPauseTitleObjects4.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects1.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects2.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects3.length = 0;
gdjs.PauseMenuCode.GDPauseBGObjects4.length = 0;


return;

}

gdjs['PauseMenuCode'] = gdjs.PauseMenuCode;
