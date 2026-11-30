gdjs.ClearSaveMenuCode = {};
gdjs.ClearSaveMenuCode.localVariables = [];
gdjs.ClearSaveMenuCode.idToCallbackMap = new Map();
gdjs.ClearSaveMenuCode.GDTitleTextObjects1= [];
gdjs.ClearSaveMenuCode.GDTitleTextObjects2= [];
gdjs.ClearSaveMenuCode.GDTitleTextObjects3= [];
gdjs.ClearSaveMenuCode.GDTitleTextObjects4= [];
gdjs.ClearSaveMenuCode.GDBlueFlameObjects1= [];
gdjs.ClearSaveMenuCode.GDBlueFlameObjects2= [];
gdjs.ClearSaveMenuCode.GDBlueFlameObjects3= [];
gdjs.ClearSaveMenuCode.GDBlueFlameObjects4= [];
gdjs.ClearSaveMenuCode.GDWarningTextObjects1= [];
gdjs.ClearSaveMenuCode.GDWarningTextObjects2= [];
gdjs.ClearSaveMenuCode.GDWarningTextObjects3= [];
gdjs.ClearSaveMenuCode.GDWarningTextObjects4= [];
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects1= [];
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects2= [];
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects3= [];
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects4= [];
gdjs.ClearSaveMenuCode.GDyesTextObjects1= [];
gdjs.ClearSaveMenuCode.GDyesTextObjects2= [];
gdjs.ClearSaveMenuCode.GDyesTextObjects3= [];
gdjs.ClearSaveMenuCode.GDyesTextObjects4= [];
gdjs.ClearSaveMenuCode.GDnoTextObjects1= [];
gdjs.ClearSaveMenuCode.GDnoTextObjects2= [];
gdjs.ClearSaveMenuCode.GDnoTextObjects3= [];
gdjs.ClearSaveMenuCode.GDnoTextObjects4= [];
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1= [];
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects2= [];
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects3= [];
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects4= [];
gdjs.ClearSaveMenuCode.GDCursorObjects1= [];
gdjs.ClearSaveMenuCode.GDCursorObjects2= [];
gdjs.ClearSaveMenuCode.GDCursorObjects3= [];
gdjs.ClearSaveMenuCode.GDCursorObjects4= [];
gdjs.ClearSaveMenuCode.GDTransitionObjObjects1= [];
gdjs.ClearSaveMenuCode.GDTransitionObjObjects2= [];
gdjs.ClearSaveMenuCode.GDTransitionObjObjects3= [];
gdjs.ClearSaveMenuCode.GDTransitionObjObjects4= [];
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects1= [];
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects2= [];
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects3= [];
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects4= [];
gdjs.ClearSaveMenuCode.GDYesBtnObjects1= [];
gdjs.ClearSaveMenuCode.GDYesBtnObjects2= [];
gdjs.ClearSaveMenuCode.GDYesBtnObjects3= [];
gdjs.ClearSaveMenuCode.GDYesBtnObjects4= [];
gdjs.ClearSaveMenuCode.GDNoBtnObjects1= [];
gdjs.ClearSaveMenuCode.GDNoBtnObjects2= [];
gdjs.ClearSaveMenuCode.GDNoBtnObjects3= [];
gdjs.ClearSaveMenuCode.GDNoBtnObjects4= [];


gdjs.ClearSaveMenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.ClearSaveMenuCode.GDTransitionObjObjects2);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDTransitionObjObjects2.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDTransitionObjObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Backward", 0, null);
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


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("areYouSureText"), gdjs.ClearSaveMenuCode.GDareYouSureTextObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDareYouSureTextObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDareYouSureTextObjects1[i].getBehavior("Text").setText("Are you sure you want to DELETE " + runtimeScene.getGame().getVariables().getFromIndex(4).getAsString() + "?");
}
}
}

}


};gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorBoundariesObjects1Objects = Hashtable.newFrom({"CursorBoundaries": gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1});
gdjs.ClearSaveMenuCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30591996);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects3);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects3.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects3[i].activateBehavior("SmoothCamera", true);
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


};gdjs.ClearSaveMenuCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30595204);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30596388);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("keyboard");
}
}

}


};gdjs.ClearSaveMenuCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "keyboard");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.ClearSaveMenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "mouse");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].setCenterPositionInScene(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{gdjs.evtsExt__EdgeScrollCamera__EnableEdgeScrollCamera.func(runtimeScene, true, null);
}
{gdjs.evtsExt__EdgeScrollCamera__ConfigureEdgeScrollCamera.func(runtimeScene, 100, 600, "", 1, "Constant speed", null);
}

{ //Subevents
gdjs.ClearSaveMenuCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.ClearSaveMenuCode.GDCursorObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDYesBtnObjects2Objects = Hashtable.newFrom({"YesBtn": gdjs.ClearSaveMenuCode.GDYesBtnObjects2});
gdjs.ClearSaveMenuCode.asyncCallback30601764 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.ClearSaveMenuCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "SaveSlotSelectMenu", false);
}
gdjs.ClearSaveMenuCode.localVariables.length = 0;
}
gdjs.ClearSaveMenuCode.idToCallbackMap.set(30601764, gdjs.ClearSaveMenuCode.asyncCallback30601764);
gdjs.ClearSaveMenuCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.ClearSaveMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.ClearSaveMenuCode.asyncCallback30601764(runtimeScene, asyncObjectsList)), 30601764, asyncObjectsList);
}
}

}


};gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.ClearSaveMenuCode.GDCursorObjects1});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDNoBtnObjects1Objects = Hashtable.newFrom({"NoBtn": gdjs.ClearSaveMenuCode.GDNoBtnObjects1});
gdjs.ClearSaveMenuCode.asyncCallback30604500 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.ClearSaveMenuCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "SaveSlotSelectMenu", false);
}
gdjs.ClearSaveMenuCode.localVariables.length = 0;
}
gdjs.ClearSaveMenuCode.idToCallbackMap.set(30604500, gdjs.ClearSaveMenuCode.asyncCallback30604500);
gdjs.ClearSaveMenuCode.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.ClearSaveMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.ClearSaveMenuCode.asyncCallback30604500(runtimeScene, asyncObjectsList)), 30604500, asyncObjectsList);
}
}

}


};gdjs.ClearSaveMenuCode.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("YesBtn"), gdjs.ClearSaveMenuCode.GDYesBtnObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects, gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDYesBtnObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).getChild("currentSaveSlot").setString(runtimeScene.getGame().getVariables().getFromIndex(5).getAsString());
}
{gdjs.evtTools.storage.writeStringInJSONFile("SavingLoading", runtimeScene.getGame().getVariables().getFromIndex(2).getChild("currentSaveSlot").getAsString(), gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(1).getChild("gameState")));
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.ClearSaveMenuCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("NoBtn"), gdjs.ClearSaveMenuCode.GDNoBtnObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects1Objects, gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDNoBtnObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.ClearSaveMenuCode.eventsList5(runtimeScene);} //End of subevents
}

}


};gdjs.ClearSaveMenuCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("XBox").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_pressed.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("Playstation").getChild("jumpButton").getAsString(), null);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30600804);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.ClearSaveMenuCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.ClearSaveMenuCode.GDCursorObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDyesTextObjects2Objects = Hashtable.newFrom({"yesText": gdjs.ClearSaveMenuCode.GDyesTextObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.ClearSaveMenuCode.GDCursorObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDyesTextObjects2Objects = Hashtable.newFrom({"yesText": gdjs.ClearSaveMenuCode.GDyesTextObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.ClearSaveMenuCode.GDCursorObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDnoTextObjects2Objects = Hashtable.newFrom({"noText": gdjs.ClearSaveMenuCode.GDnoTextObjects2});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.ClearSaveMenuCode.GDCursorObjects1});
gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDnoTextObjects1Objects = Hashtable.newFrom({"noText": gdjs.ClearSaveMenuCode.GDnoTextObjects1});
gdjs.ClearSaveMenuCode.eventsList8 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("yesText"), gdjs.ClearSaveMenuCode.GDyesTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects, gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDyesTextObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.ClearSaveMenuCode.GDyesTextObjects2 */
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDyesTextObjects2.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDyesTextObjects2[i].setColor("59;255;6");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("yesText"), gdjs.ClearSaveMenuCode.GDyesTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects, gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDyesTextObjects2Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.ClearSaveMenuCode.GDyesTextObjects2 */
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDyesTextObjects2.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDyesTextObjects2[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("noText"), gdjs.ClearSaveMenuCode.GDnoTextObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects2Objects, gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDnoTextObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.ClearSaveMenuCode.GDnoTextObjects2 */
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDnoTextObjects2.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDnoTextObjects2[i].setColor("59;255;6");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("noText"), gdjs.ClearSaveMenuCode.GDnoTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorObjects1Objects, gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDnoTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.ClearSaveMenuCode.GDnoTextObjects1 */
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDnoTextObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDnoTextObjects1[i].setColor("255;255;255");
}
}
}

}


};gdjs.ClearSaveMenuCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.ClearSaveMenuCode.GDCursorObjects1.length !== 0 ? gdjs.ClearSaveMenuCode.GDCursorObjects1[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].hide();
}
}

{ //Subevents
gdjs.ClearSaveMenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BlueFlame"), gdjs.ClearSaveMenuCode.GDBlueFlameObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 1080, "", 0);
}
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].separateFromObjectsList(gdjs.ClearSaveMenuCode.mapOfGDgdjs_9546ClearSaveMenuCode_9546GDCursorBoundariesObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDBlueFlameObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDBlueFlameObjects1[i].setPosition((( gdjs.ClearSaveMenuCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.ClearSaveMenuCode.GDCursorObjects1[0].getCenterXInScene()),(( gdjs.ClearSaveMenuCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.ClearSaveMenuCode.GDCursorObjects1[0].getCenterYInScene()) + 10);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Gamepads__C_Axis_pushed.func(runtimeScene, 1, "Left", "Any", null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateStick(gdjs.evtsExt__Gamepads__StickAngle.func(runtimeScene, 1, "Left", null), gdjs.evtsExt__Gamepads__StickForce.func(runtimeScene, 1, "Left", null));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateUpKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateDownKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.ClearSaveMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.ClearSaveMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.ClearSaveMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


gdjs.ClearSaveMenuCode.eventsList3(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("XBox").getChild("jumpButton").getAsString(), null);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_Button_released.func(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Player").getChild("controllerScheme").getChild("Playstation").getChild("jumpButton").getAsString(), null);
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


gdjs.ClearSaveMenuCode.eventsList7(runtimeScene);
}


{


gdjs.ClearSaveMenuCode.eventsList8(runtimeScene);
}


};

gdjs.ClearSaveMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ClearSaveMenuCode.GDTitleTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDTitleTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDTitleTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDTitleTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects4.length = 0;

gdjs.ClearSaveMenuCode.eventsList9(runtimeScene);
gdjs.ClearSaveMenuCode.GDTitleTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDTitleTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDTitleTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDTitleTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDBlueFlameObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDWarningTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDareYouSureTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDyesTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDnoTextObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDCursorBoundariesObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDCursorObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDTransitionObjObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDdelSlotBGObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDYesBtnObjects4.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects1.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects2.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects3.length = 0;
gdjs.ClearSaveMenuCode.GDNoBtnObjects4.length = 0;


return;

}

gdjs['ClearSaveMenuCode'] = gdjs.ClearSaveMenuCode;
