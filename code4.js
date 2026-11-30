gdjs.GameSettingsMenuCode = {};
gdjs.GameSettingsMenuCode.localVariables = [];
gdjs.GameSettingsMenuCode.idToCallbackMap = new Map();
gdjs.GameSettingsMenuCode.GDCursorObjects1= [];
gdjs.GameSettingsMenuCode.GDCursorObjects2= [];
gdjs.GameSettingsMenuCode.GDCursorObjects3= [];
gdjs.GameSettingsMenuCode.GDCursorObjects4= [];
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1= [];
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects2= [];
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects3= [];
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects4= [];
gdjs.GameSettingsMenuCode.GDBlueFlameObjects1= [];
gdjs.GameSettingsMenuCode.GDBlueFlameObjects2= [];
gdjs.GameSettingsMenuCode.GDBlueFlameObjects3= [];
gdjs.GameSettingsMenuCode.GDBlueFlameObjects4= [];
gdjs.GameSettingsMenuCode.GDTransitionObjObjects1= [];
gdjs.GameSettingsMenuCode.GDTransitionObjObjects2= [];
gdjs.GameSettingsMenuCode.GDTransitionObjObjects3= [];
gdjs.GameSettingsMenuCode.GDTransitionObjObjects4= [];
gdjs.GameSettingsMenuCode.GDSaveTextObjects1= [];
gdjs.GameSettingsMenuCode.GDSaveTextObjects2= [];
gdjs.GameSettingsMenuCode.GDSaveTextObjects3= [];
gdjs.GameSettingsMenuCode.GDSaveTextObjects4= [];
gdjs.GameSettingsMenuCode.GDCancelTextObjects1= [];
gdjs.GameSettingsMenuCode.GDCancelTextObjects2= [];
gdjs.GameSettingsMenuCode.GDCancelTextObjects3= [];
gdjs.GameSettingsMenuCode.GDCancelTextObjects4= [];
gdjs.GameSettingsMenuCode.GDSoundTextObjects1= [];
gdjs.GameSettingsMenuCode.GDSoundTextObjects2= [];
gdjs.GameSettingsMenuCode.GDSoundTextObjects3= [];
gdjs.GameSettingsMenuCode.GDSoundTextObjects4= [];
gdjs.GameSettingsMenuCode.GDMusicTextObjects1= [];
gdjs.GameSettingsMenuCode.GDMusicTextObjects2= [];
gdjs.GameSettingsMenuCode.GDMusicTextObjects3= [];
gdjs.GameSettingsMenuCode.GDMusicTextObjects4= [];
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1= [];
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2= [];
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects3= [];
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects4= [];
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1= [];
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2= [];
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects3= [];
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects4= [];
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1= [];
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects2= [];
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects3= [];
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects4= [];
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1= [];
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects2= [];
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects3= [];
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects4= [];
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1= [];
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects2= [];
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects3= [];
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects4= [];
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1= [];
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects2= [];
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects3= [];
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects4= [];
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects1= [];
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects2= [];
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects3= [];
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects4= [];
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects1= [];
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects2= [];
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects3= [];
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects4= [];
gdjs.GameSettingsMenuCode.GDSettingBGObjects1= [];
gdjs.GameSettingsMenuCode.GDSettingBGObjects2= [];
gdjs.GameSettingsMenuCode.GDSettingBGObjects3= [];
gdjs.GameSettingsMenuCode.GDSettingBGObjects4= [];
gdjs.GameSettingsMenuCode.GDSettingTitleObjects1= [];
gdjs.GameSettingsMenuCode.GDSettingTitleObjects2= [];
gdjs.GameSettingsMenuCode.GDSettingTitleObjects3= [];
gdjs.GameSettingsMenuCode.GDSettingTitleObjects4= [];
gdjs.GameSettingsMenuCode.GDSettingPanelObjects1= [];
gdjs.GameSettingsMenuCode.GDSettingPanelObjects2= [];
gdjs.GameSettingsMenuCode.GDSettingPanelObjects3= [];
gdjs.GameSettingsMenuCode.GDSettingPanelObjects4= [];
gdjs.GameSettingsMenuCode.GDPlusBtnObjects1= [];
gdjs.GameSettingsMenuCode.GDPlusBtnObjects2= [];
gdjs.GameSettingsMenuCode.GDPlusBtnObjects3= [];
gdjs.GameSettingsMenuCode.GDPlusBtnObjects4= [];
gdjs.GameSettingsMenuCode.GDminusBtnObjects1= [];
gdjs.GameSettingsMenuCode.GDminusBtnObjects2= [];
gdjs.GameSettingsMenuCode.GDminusBtnObjects3= [];
gdjs.GameSettingsMenuCode.GDminusBtnObjects4= [];
gdjs.GameSettingsMenuCode.GDSaveBtnObjects1= [];
gdjs.GameSettingsMenuCode.GDSaveBtnObjects2= [];
gdjs.GameSettingsMenuCode.GDSaveBtnObjects3= [];
gdjs.GameSettingsMenuCode.GDSaveBtnObjects4= [];
gdjs.GameSettingsMenuCode.GDCancelBtnObjects1= [];
gdjs.GameSettingsMenuCode.GDCancelBtnObjects2= [];
gdjs.GameSettingsMenuCode.GDCancelBtnObjects3= [];
gdjs.GameSettingsMenuCode.GDCancelBtnObjects4= [];


gdjs.GameSettingsMenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.GameSettingsMenuCode.GDTransitionObjObjects2);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDTransitionObjObjects2.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDTransitionObjObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Backward", 0, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.sound.isMusicOnChannelPlaying(runtimeScene, 2));
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Level Select.mp3", 2, true, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber(), 1);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("SoundPercentText"), gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() * 100)) + "%");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("MusicPercentText"), gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() * 100)) + "%");
}
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorBoundariesObjects1Objects = Hashtable.newFrom({"CursorBoundaries": gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1});
gdjs.GameSettingsMenuCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24367956);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects3);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects3.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects3[i].activateBehavior("SmoothCamera", true);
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


};gdjs.GameSettingsMenuCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16144956);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(27532780);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("keyboard");
}
}

}


};gdjs.GameSettingsMenuCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "keyboard");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "mouse");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].setCenterPositionInScene(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{gdjs.evtsExt__EdgeScrollCamera__EnableEdgeScrollCamera.func(runtimeScene, true, null);
}
{gdjs.evtsExt__EdgeScrollCamera__ConfigureEdgeScrollCamera.func(runtimeScene, 100, 600, "", 1, "Constant speed", null);
}

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSaveBtnObjects1Objects = Hashtable.newFrom({"SaveBtn": gdjs.GameSettingsMenuCode.GDSaveBtnObjects1});
gdjs.GameSettingsMenuCode.asyncCallback16105172 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameSettingsMenuCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelSelect", false);
}
gdjs.GameSettingsMenuCode.localVariables.length = 0;
}
gdjs.GameSettingsMenuCode.idToCallbackMap.set(16105172, gdjs.GameSettingsMenuCode.asyncCallback16105172);
gdjs.GameSettingsMenuCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameSettingsMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.GameSettingsMenuCode.asyncCallback16105172(runtimeScene, asyncObjectsList)), 16105172, asyncObjectsList);
}
}

}


};gdjs.GameSettingsMenuCode.eventsList5 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16310140);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.GameSettingsMenuCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{gdjs.evtTools.storage.writeStringInJSONFile("SavingLoading", runtimeScene.getGame().getVariables().getFromIndex(2).getChild("currentSaveSlot").getAsString(), gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 2, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber());
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSaveTextObjects1Objects = Hashtable.newFrom({"SaveText": gdjs.GameSettingsMenuCode.GDSaveTextObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCancelBtnObjects1Objects = Hashtable.newFrom({"CancelBtn": gdjs.GameSettingsMenuCode.GDCancelBtnObjects1});
gdjs.GameSettingsMenuCode.asyncCallback19100668 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameSettingsMenuCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelSelect", false);
}
gdjs.GameSettingsMenuCode.localVariables.length = 0;
}
gdjs.GameSettingsMenuCode.idToCallbackMap.set(19100668, gdjs.GameSettingsMenuCode.asyncCallback19100668);
gdjs.GameSettingsMenuCode.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameSettingsMenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.GameSettingsMenuCode.asyncCallback19100668(runtimeScene, asyncObjectsList)), 19100668, asyncObjectsList);
}
}

}


};gdjs.GameSettingsMenuCode.eventsList7 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16870292);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.GameSettingsMenuCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").setNumber(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)));
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 2, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber());
}
{gdjs.evtTools.storage.writeStringInJSONFile("SavingLoading", runtimeScene.getGame().getVariables().getFromIndex(2).getChild("currentSaveSlot").getAsString(), gdjs.evtTools.network.variableStructureToJSON(runtimeScene.getGame().getVariables().getFromIndex(0)));
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList6(runtimeScene);} //End of subevents
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCancelTextObjects1Objects = Hashtable.newFrom({"CancelText": gdjs.GameSettingsMenuCode.GDCancelTextObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects2});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDminusBtnObjects2Objects = Hashtable.newFrom({"minusBtn": gdjs.GameSettingsMenuCode.GDminusBtnObjects2});
gdjs.GameSettingsMenuCode.eventsList8 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10666060);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SoundPercentText"), gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").setNumber(gdjs.evtTools.common.roundTo(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() - 0.10, 2));
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() * 100)) + "%");
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSoundMinusTextObjects1Objects = Hashtable.newFrom({"SoundMinusText": gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1});
gdjs.GameSettingsMenuCode.eventsList9 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("minusBtn"), gdjs.GameSettingsMenuCode.GDminusBtnObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDminusBtnObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSettingsMenuCode.GDminusBtnObjects2.length;i<l;++i) {
    if ( gdjs.GameSettingsMenuCode.GDminusBtnObjects2[i].getVariableString(gdjs.GameSettingsMenuCode.GDminusBtnObjects2[i].getVariables().getFromIndex(0)) == "Sound" ) {
        isConditionTrue_0 = true;
        gdjs.GameSettingsMenuCode.GDminusBtnObjects2[k] = gdjs.GameSettingsMenuCode.GDminusBtnObjects2[i];
        ++k;
    }
}
gdjs.GameSettingsMenuCode.GDminusBtnObjects2.length = k;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("SoundMinusText"), gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSoundMinusTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1 */
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1[i].setColor("255;255;255");
}
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects2});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDPlusBtnObjects2Objects = Hashtable.newFrom({"PlusBtn": gdjs.GameSettingsMenuCode.GDPlusBtnObjects2});
gdjs.GameSettingsMenuCode.eventsList10 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19259004);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SoundPercentText"), gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").setNumber(gdjs.evtTools.common.roundTo(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() + 0.10, 2));
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() * 100)) + "%");
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSoundPlusTextObjects1Objects = Hashtable.newFrom({"SoundPlusText": gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1});
gdjs.GameSettingsMenuCode.eventsList11 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("PlusBtn"), gdjs.GameSettingsMenuCode.GDPlusBtnObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDPlusBtnObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSettingsMenuCode.GDPlusBtnObjects2.length;i<l;++i) {
    if ( gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[i].getVariableString(gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[i].getVariables().getFromIndex(0)) == "Sound" ) {
        isConditionTrue_0 = true;
        gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[k] = gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[i];
        ++k;
    }
}
gdjs.GameSettingsMenuCode.GDPlusBtnObjects2.length = k;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList10(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("SoundPlusText"), gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSoundPlusTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1 */
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1[i].setColor("255;255;255");
}
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects2});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDminusBtnObjects2Objects = Hashtable.newFrom({"minusBtn": gdjs.GameSettingsMenuCode.GDminusBtnObjects2});
gdjs.GameSettingsMenuCode.eventsList12 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(36119780);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MusicPercentText"), gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").setNumber(gdjs.evtTools.common.roundTo(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() - 0.10, 2));
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() * 100)) + "%");
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 2, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber());
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDMusicMinusTextObjects1Objects = Hashtable.newFrom({"MusicMinusText": gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1});
gdjs.GameSettingsMenuCode.eventsList13 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("minusBtn"), gdjs.GameSettingsMenuCode.GDminusBtnObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDminusBtnObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSettingsMenuCode.GDminusBtnObjects2.length;i<l;++i) {
    if ( gdjs.GameSettingsMenuCode.GDminusBtnObjects2[i].getVariableString(gdjs.GameSettingsMenuCode.GDminusBtnObjects2[i].getVariables().getFromIndex(0)) == "Music" ) {
        isConditionTrue_0 = true;
        gdjs.GameSettingsMenuCode.GDminusBtnObjects2[k] = gdjs.GameSettingsMenuCode.GDminusBtnObjects2[i];
        ++k;
    }
}
gdjs.GameSettingsMenuCode.GDminusBtnObjects2.length = k;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList12(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("MusicMinusText"), gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDMusicMinusTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1 */
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1[i].setColor("255;255;255");
}
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects2});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDPlusBtnObjects2Objects = Hashtable.newFrom({"PlusBtn": gdjs.GameSettingsMenuCode.GDPlusBtnObjects2});
gdjs.GameSettingsMenuCode.eventsList14 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20398628);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MusicPercentText"), gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").setNumber(gdjs.evtTools.common.roundTo(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() + 0.10, 2));
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() * 100)) + "%");
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 2, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber());
}
}

}


};gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.GameSettingsMenuCode.GDCursorObjects1});
gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDMusicPlusTextObjects1Objects = Hashtable.newFrom({"MusicPlusText": gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1});
gdjs.GameSettingsMenuCode.eventsList15 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("PlusBtn"), gdjs.GameSettingsMenuCode.GDPlusBtnObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects2Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDPlusBtnObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameSettingsMenuCode.GDPlusBtnObjects2.length;i<l;++i) {
    if ( gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[i].getVariableString(gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[i].getVariables().getFromIndex(0)) == "Music" ) {
        isConditionTrue_0 = true;
        gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[k] = gdjs.GameSettingsMenuCode.GDPlusBtnObjects2[i];
        ++k;
    }
}
gdjs.GameSettingsMenuCode.GDPlusBtnObjects2.length = k;
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList14(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("MusicPlusText"), gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDMusicPlusTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1 */
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1[i].setColor("255;255;255");
}
}
}

}


};gdjs.GameSettingsMenuCode.eventsList16 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.GameSettingsMenuCode.GDCursorObjects1.length !== 0 ? gdjs.GameSettingsMenuCode.GDCursorObjects1[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].hide();
}
}

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BlueFlame"), gdjs.GameSettingsMenuCode.GDBlueFlameObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 1080, "", 0);
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].separateFromObjectsList(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorBoundariesObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDBlueFlameObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDBlueFlameObjects1[i].setPosition((( gdjs.GameSettingsMenuCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.GameSettingsMenuCode.GDCursorObjects1[0].getCenterXInScene()),(( gdjs.GameSettingsMenuCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.GameSettingsMenuCode.GDCursorObjects1[0].getCenterYInScene()) + 10);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Gamepads__C_Axis_pushed.func(runtimeScene, 1, "Left", "Any", null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateStick(gdjs.evtsExt__Gamepads__StickAngle.func(runtimeScene, 1, "Left", null), gdjs.evtsExt__Gamepads__StickForce.func(runtimeScene, 1, "Left", null));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateDownKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateUpKey();
}
}
}

}


{


gdjs.GameSettingsMenuCode.eventsList3(runtimeScene);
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

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("SaveBtn"), gdjs.GameSettingsMenuCode.GDSaveBtnObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSaveBtnObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("SaveText"), gdjs.GameSettingsMenuCode.GDSaveTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDSaveTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameSettingsMenuCode.GDSaveTextObjects1 */
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSaveTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSaveTextObjects1[i].setColor("255;255;255");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("SceneVarCheckText"), gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects1);
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CancelBtn"), gdjs.GameSettingsMenuCode.GDCancelBtnObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCancelBtnObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameSettingsMenuCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CancelText"), gdjs.GameSettingsMenuCode.GDCancelTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.GameSettingsMenuCode.GDCursorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCursorObjects1Objects, gdjs.GameSettingsMenuCode.mapOfGDgdjs_9546GameSettingsMenuCode_9546GDCancelTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.GameSettingsMenuCode.GDCancelTextObjects1 */
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDCancelTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDCancelTextObjects1[i].setColor("255;255;255");
}
}
}

}


{


gdjs.GameSettingsMenuCode.eventsList9(runtimeScene);
}


{


gdjs.GameSettingsMenuCode.eventsList11(runtimeScene);
}


{


gdjs.GameSettingsMenuCode.eventsList13(runtimeScene);
}


{


gdjs.GameSettingsMenuCode.eventsList15(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume")) > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SoundPercentText"), gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").setNumber(1);
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() * 100)) + "%");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume")) < 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SoundPercentText"), gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").setNumber(0);
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber() * 100)) + "%");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume")) > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MusicPercentText"), gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").setNumber(1);
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() * 100)) + "%");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume")) < 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MusicPercentText"), gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").setNumber(0);
}
{for(var i = 0, len = gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1.length ;i < len;++i) {
    gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("musicVolume").getAsNumber() * 100)) + "%");
}
}
}

}


};

gdjs.GameSettingsMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameSettingsMenuCode.GDCursorObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCursorObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCursorObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCursorObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects4.length = 0;

gdjs.GameSettingsMenuCode.eventsList16(runtimeScene);
gdjs.GameSettingsMenuCode.GDCursorObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCursorObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCursorObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCursorObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCursorBoundariesObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDBlueFlameObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDTransitionObjObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSaveTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCancelTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPercentTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPercentTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundPlusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSoundMinusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicPlusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDMusicMinusTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSceneVarCheckTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDGameSettingsTextObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSettingBGObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSettingTitleObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSettingPanelObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDPlusBtnObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDminusBtnObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDSaveBtnObjects4.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects1.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects2.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects3.length = 0;
gdjs.GameSettingsMenuCode.GDCancelBtnObjects4.length = 0;


return;

}

gdjs['GameSettingsMenuCode'] = gdjs.GameSettingsMenuCode;
