gdjs.TitleScreenCode = {};
gdjs.TitleScreenCode.localVariables = [];
gdjs.TitleScreenCode.idToCallbackMap = new Map();
gdjs.TitleScreenCode.GDCursorObjects1= [];
gdjs.TitleScreenCode.GDCursorObjects2= [];
gdjs.TitleScreenCode.GDCursorObjects3= [];
gdjs.TitleScreenCode.GDCursorBoundariesObjects1= [];
gdjs.TitleScreenCode.GDCursorBoundariesObjects2= [];
gdjs.TitleScreenCode.GDCursorBoundariesObjects3= [];
gdjs.TitleScreenCode.GDTitleTextObjects1= [];
gdjs.TitleScreenCode.GDTitleTextObjects2= [];
gdjs.TitleScreenCode.GDTitleTextObjects3= [];
gdjs.TitleScreenCode.GDBlueFlameObjects1= [];
gdjs.TitleScreenCode.GDBlueFlameObjects2= [];
gdjs.TitleScreenCode.GDBlueFlameObjects3= [];
gdjs.TitleScreenCode.GDTransitionObjObjects1= [];
gdjs.TitleScreenCode.GDTransitionObjObjects2= [];
gdjs.TitleScreenCode.GDTransitionObjObjects3= [];
gdjs.TitleScreenCode.GDAnyButtonTextObjects1= [];
gdjs.TitleScreenCode.GDAnyButtonTextObjects2= [];
gdjs.TitleScreenCode.GDAnyButtonTextObjects3= [];
gdjs.TitleScreenCode.GDPlayer2Objects1= [];
gdjs.TitleScreenCode.GDPlayer2Objects2= [];
gdjs.TitleScreenCode.GDPlayer2Objects3= [];
gdjs.TitleScreenCode.GDFPSObjects1= [];
gdjs.TitleScreenCode.GDFPSObjects2= [];
gdjs.TitleScreenCode.GDFPSObjects3= [];
gdjs.TitleScreenCode.GDMenuBackgroundObjects1= [];
gdjs.TitleScreenCode.GDMenuBackgroundObjects2= [];
gdjs.TitleScreenCode.GDMenuBackgroundObjects3= [];
gdjs.TitleScreenCode.GDNewSpriteObjects1= [];
gdjs.TitleScreenCode.GDNewSpriteObjects2= [];
gdjs.TitleScreenCode.GDNewSpriteObjects3= [];


gdjs.TitleScreenCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.TitleScreenCode.GDTransitionObjObjects2);
{for(var i = 0, len = gdjs.TitleScreenCode.GDTransitionObjObjects2.length ;i < len;++i) {
    gdjs.TitleScreenCode.GDTransitionObjObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 1.5, "Flash", "Backward", 0, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 1));
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "TitleScreen Theme Loopable.mp3", 1, true, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber(), 1);
}
}

}


};gdjs.TitleScreenCode.asyncCallback30246724 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.TitleScreenCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "SaveSlotSelectMenu", false);
}
gdjs.TitleScreenCode.localVariables.length = 0;
}
gdjs.TitleScreenCode.idToCallbackMap.set(30246724, gdjs.TitleScreenCode.asyncCallback30246724);
gdjs.TitleScreenCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.TitleScreenCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.TitleScreenCode.asyncCallback30246724(runtimeScene, asyncObjectsList)), 30246724, asyncObjectsList);
}
}

}


};gdjs.TitleScreenCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.TitleScreenCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.TitleScreenCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.TitleScreenCode.GDCursorObjects1.length !== 0 ? gdjs.TitleScreenCode.GDCursorObjects1[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.TitleScreenCode.GDCursorBoundariesObjects1.length ;i < len;++i) {
    gdjs.TitleScreenCode.GDCursorBoundariesObjects1[i].hide();
}
}
{gdjs.evtTools.window.setGameResolutionSize(runtimeScene, 1920, 1080);
}

{ //Subevents
gdjs.TitleScreenCode.eventsList0(runtimeScene);} //End of subevents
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
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Any_Button_pressed.func(runtimeScene, 1, null);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30241284);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("keyboard");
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
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30243732);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("mouse");
}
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
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Any_Button_pressed.func(runtimeScene, 1, null);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30245716);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.TitleScreenCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{for(var i = 0, len = gdjs.TitleScreenCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.TitleScreenCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.5, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.TitleScreenCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_any_button_released.func(runtimeScene, 1, null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyReleased(runtimeScene);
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


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("FPS"), gdjs.TitleScreenCode.GDFPSObjects1);
{for(var i = 0, len = gdjs.TitleScreenCode.GDFPSObjects1.length ;i < len;++i) {
    gdjs.TitleScreenCode.GDFPSObjects1[i].getBehavior("Text").setText("FPS:" + gdjs.evtTools.common.toString(Math.round(1 / gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene))));
}
}
}

}


};

gdjs.TitleScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.TitleScreenCode.GDCursorObjects1.length = 0;
gdjs.TitleScreenCode.GDCursorObjects2.length = 0;
gdjs.TitleScreenCode.GDCursorObjects3.length = 0;
gdjs.TitleScreenCode.GDCursorBoundariesObjects1.length = 0;
gdjs.TitleScreenCode.GDCursorBoundariesObjects2.length = 0;
gdjs.TitleScreenCode.GDCursorBoundariesObjects3.length = 0;
gdjs.TitleScreenCode.GDTitleTextObjects1.length = 0;
gdjs.TitleScreenCode.GDTitleTextObjects2.length = 0;
gdjs.TitleScreenCode.GDTitleTextObjects3.length = 0;
gdjs.TitleScreenCode.GDBlueFlameObjects1.length = 0;
gdjs.TitleScreenCode.GDBlueFlameObjects2.length = 0;
gdjs.TitleScreenCode.GDBlueFlameObjects3.length = 0;
gdjs.TitleScreenCode.GDTransitionObjObjects1.length = 0;
gdjs.TitleScreenCode.GDTransitionObjObjects2.length = 0;
gdjs.TitleScreenCode.GDTransitionObjObjects3.length = 0;
gdjs.TitleScreenCode.GDAnyButtonTextObjects1.length = 0;
gdjs.TitleScreenCode.GDAnyButtonTextObjects2.length = 0;
gdjs.TitleScreenCode.GDAnyButtonTextObjects3.length = 0;
gdjs.TitleScreenCode.GDPlayer2Objects1.length = 0;
gdjs.TitleScreenCode.GDPlayer2Objects2.length = 0;
gdjs.TitleScreenCode.GDPlayer2Objects3.length = 0;
gdjs.TitleScreenCode.GDFPSObjects1.length = 0;
gdjs.TitleScreenCode.GDFPSObjects2.length = 0;
gdjs.TitleScreenCode.GDFPSObjects3.length = 0;
gdjs.TitleScreenCode.GDMenuBackgroundObjects1.length = 0;
gdjs.TitleScreenCode.GDMenuBackgroundObjects2.length = 0;
gdjs.TitleScreenCode.GDMenuBackgroundObjects3.length = 0;
gdjs.TitleScreenCode.GDNewSpriteObjects1.length = 0;
gdjs.TitleScreenCode.GDNewSpriteObjects2.length = 0;
gdjs.TitleScreenCode.GDNewSpriteObjects3.length = 0;

gdjs.TitleScreenCode.eventsList2(runtimeScene);
gdjs.TitleScreenCode.GDCursorObjects1.length = 0;
gdjs.TitleScreenCode.GDCursorObjects2.length = 0;
gdjs.TitleScreenCode.GDCursorObjects3.length = 0;
gdjs.TitleScreenCode.GDCursorBoundariesObjects1.length = 0;
gdjs.TitleScreenCode.GDCursorBoundariesObjects2.length = 0;
gdjs.TitleScreenCode.GDCursorBoundariesObjects3.length = 0;
gdjs.TitleScreenCode.GDTitleTextObjects1.length = 0;
gdjs.TitleScreenCode.GDTitleTextObjects2.length = 0;
gdjs.TitleScreenCode.GDTitleTextObjects3.length = 0;
gdjs.TitleScreenCode.GDBlueFlameObjects1.length = 0;
gdjs.TitleScreenCode.GDBlueFlameObjects2.length = 0;
gdjs.TitleScreenCode.GDBlueFlameObjects3.length = 0;
gdjs.TitleScreenCode.GDTransitionObjObjects1.length = 0;
gdjs.TitleScreenCode.GDTransitionObjObjects2.length = 0;
gdjs.TitleScreenCode.GDTransitionObjObjects3.length = 0;
gdjs.TitleScreenCode.GDAnyButtonTextObjects1.length = 0;
gdjs.TitleScreenCode.GDAnyButtonTextObjects2.length = 0;
gdjs.TitleScreenCode.GDAnyButtonTextObjects3.length = 0;
gdjs.TitleScreenCode.GDPlayer2Objects1.length = 0;
gdjs.TitleScreenCode.GDPlayer2Objects2.length = 0;
gdjs.TitleScreenCode.GDPlayer2Objects3.length = 0;
gdjs.TitleScreenCode.GDFPSObjects1.length = 0;
gdjs.TitleScreenCode.GDFPSObjects2.length = 0;
gdjs.TitleScreenCode.GDFPSObjects3.length = 0;
gdjs.TitleScreenCode.GDMenuBackgroundObjects1.length = 0;
gdjs.TitleScreenCode.GDMenuBackgroundObjects2.length = 0;
gdjs.TitleScreenCode.GDMenuBackgroundObjects3.length = 0;
gdjs.TitleScreenCode.GDNewSpriteObjects1.length = 0;
gdjs.TitleScreenCode.GDNewSpriteObjects2.length = 0;
gdjs.TitleScreenCode.GDNewSpriteObjects3.length = 0;


return;

}

gdjs['TitleScreenCode'] = gdjs.TitleScreenCode;
