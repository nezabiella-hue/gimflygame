gdjs.LevelSelectCode = {};
gdjs.LevelSelectCode.localVariables = [];
gdjs.LevelSelectCode.idToCallbackMap = new Map();
gdjs.LevelSelectCode.forEachCount0_2 = 0;

gdjs.LevelSelectCode.forEachCount1_2 = 0;

gdjs.LevelSelectCode.forEachCount2_2 = 0;

gdjs.LevelSelectCode.forEachIndex2 = 0;

gdjs.LevelSelectCode.forEachObjects2 = [];

gdjs.LevelSelectCode.forEachTotalCount2 = 0;

gdjs.LevelSelectCode.GDCursorObjects1= [];
gdjs.LevelSelectCode.GDCursorObjects2= [];
gdjs.LevelSelectCode.GDCursorObjects3= [];
gdjs.LevelSelectCode.GDCursorObjects4= [];
gdjs.LevelSelectCode.GDCursorBoundariesObjects1= [];
gdjs.LevelSelectCode.GDCursorBoundariesObjects2= [];
gdjs.LevelSelectCode.GDCursorBoundariesObjects3= [];
gdjs.LevelSelectCode.GDCursorBoundariesObjects4= [];
gdjs.LevelSelectCode.GDLevelSelectTextObjects1= [];
gdjs.LevelSelectCode.GDLevelSelectTextObjects2= [];
gdjs.LevelSelectCode.GDLevelSelectTextObjects3= [];
gdjs.LevelSelectCode.GDLevelSelectTextObjects4= [];
gdjs.LevelSelectCode.GDBlueFlameObjects1= [];
gdjs.LevelSelectCode.GDBlueFlameObjects2= [];
gdjs.LevelSelectCode.GDBlueFlameObjects3= [];
gdjs.LevelSelectCode.GDBlueFlameObjects4= [];
gdjs.LevelSelectCode.GDTransitionObjObjects1= [];
gdjs.LevelSelectCode.GDTransitionObjObjects2= [];
gdjs.LevelSelectCode.GDTransitionObjObjects3= [];
gdjs.LevelSelectCode.GDTransitionObjObjects4= [];
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1= [];
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects2= [];
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects3= [];
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects4= [];
gdjs.LevelSelectCode.GDGameSettingsTextObjects1= [];
gdjs.LevelSelectCode.GDGameSettingsTextObjects2= [];
gdjs.LevelSelectCode.GDGameSettingsTextObjects3= [];
gdjs.LevelSelectCode.GDGameSettingsTextObjects4= [];
gdjs.LevelSelectCode.GDLevel1ImageObjects1= [];
gdjs.LevelSelectCode.GDLevel1ImageObjects2= [];
gdjs.LevelSelectCode.GDLevel1ImageObjects3= [];
gdjs.LevelSelectCode.GDLevel1ImageObjects4= [];
gdjs.LevelSelectCode.GDLevel1CardObjects1= [];
gdjs.LevelSelectCode.GDLevel1CardObjects2= [];
gdjs.LevelSelectCode.GDLevel1CardObjects3= [];
gdjs.LevelSelectCode.GDLevel1CardObjects4= [];
gdjs.LevelSelectCode.GDLevel1TitleObjects1= [];
gdjs.LevelSelectCode.GDLevel1TitleObjects2= [];
gdjs.LevelSelectCode.GDLevel1TitleObjects3= [];
gdjs.LevelSelectCode.GDLevel1TitleObjects4= [];
gdjs.LevelSelectCode.GDLevel1CoinsObjects1= [];
gdjs.LevelSelectCode.GDLevel1CoinsObjects2= [];
gdjs.LevelSelectCode.GDLevel1CoinsObjects3= [];
gdjs.LevelSelectCode.GDLevel1CoinsObjects4= [];
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects1= [];
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2= [];
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects3= [];
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects4= [];
gdjs.LevelSelectCode.GDLevel2CardObjects1= [];
gdjs.LevelSelectCode.GDLevel2CardObjects2= [];
gdjs.LevelSelectCode.GDLevel2CardObjects3= [];
gdjs.LevelSelectCode.GDLevel2CardObjects4= [];
gdjs.LevelSelectCode.GDLevel2ImageObjects1= [];
gdjs.LevelSelectCode.GDLevel2ImageObjects2= [];
gdjs.LevelSelectCode.GDLevel2ImageObjects3= [];
gdjs.LevelSelectCode.GDLevel2ImageObjects4= [];
gdjs.LevelSelectCode.GDLevel2TitleObjects1= [];
gdjs.LevelSelectCode.GDLevel2TitleObjects2= [];
gdjs.LevelSelectCode.GDLevel2TitleObjects3= [];
gdjs.LevelSelectCode.GDLevel2TitleObjects4= [];
gdjs.LevelSelectCode.GDLevel2CoinsObjects1= [];
gdjs.LevelSelectCode.GDLevel2CoinsObjects2= [];
gdjs.LevelSelectCode.GDLevel2CoinsObjects3= [];
gdjs.LevelSelectCode.GDLevel2CoinsObjects4= [];
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects1= [];
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2= [];
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects3= [];
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects4= [];
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects1= [];
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects2= [];
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects3= [];
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects4= [];
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects1= [];
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects2= [];
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects3= [];
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects4= [];
gdjs.LevelSelectCode.GDLevel3CardObjects1= [];
gdjs.LevelSelectCode.GDLevel3CardObjects2= [];
gdjs.LevelSelectCode.GDLevel3CardObjects3= [];
gdjs.LevelSelectCode.GDLevel3CardObjects4= [];
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects1= [];
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects2= [];
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects3= [];
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects4= [];
gdjs.LevelSelectCode.GDLevel3ImageObjects1= [];
gdjs.LevelSelectCode.GDLevel3ImageObjects2= [];
gdjs.LevelSelectCode.GDLevel3ImageObjects3= [];
gdjs.LevelSelectCode.GDLevel3ImageObjects4= [];
gdjs.LevelSelectCode.GDLevel3TitleObjects1= [];
gdjs.LevelSelectCode.GDLevel3TitleObjects2= [];
gdjs.LevelSelectCode.GDLevel3TitleObjects3= [];
gdjs.LevelSelectCode.GDLevel3TitleObjects4= [];
gdjs.LevelSelectCode.GDLevel3CoinsObjects1= [];
gdjs.LevelSelectCode.GDLevel3CoinsObjects2= [];
gdjs.LevelSelectCode.GDLevel3CoinsObjects3= [];
gdjs.LevelSelectCode.GDLevel3CoinsObjects4= [];
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects1= [];
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2= [];
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects3= [];
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects4= [];
gdjs.LevelSelectCode.GDCreditsTextObjects1= [];
gdjs.LevelSelectCode.GDCreditsTextObjects2= [];
gdjs.LevelSelectCode.GDCreditsTextObjects3= [];
gdjs.LevelSelectCode.GDCreditsTextObjects4= [];
gdjs.LevelSelectCode.GDQuitGameTextObjects1= [];
gdjs.LevelSelectCode.GDQuitGameTextObjects2= [];
gdjs.LevelSelectCode.GDQuitGameTextObjects3= [];
gdjs.LevelSelectCode.GDQuitGameTextObjects4= [];
gdjs.LevelSelectCode.GDLevelSelectTitleObjects1= [];
gdjs.LevelSelectCode.GDLevelSelectTitleObjects2= [];
gdjs.LevelSelectCode.GDLevelSelectTitleObjects3= [];
gdjs.LevelSelectCode.GDLevelSelectTitleObjects4= [];
gdjs.LevelSelectCode.GDQuitGameObjects1= [];
gdjs.LevelSelectCode.GDQuitGameObjects2= [];
gdjs.LevelSelectCode.GDQuitGameObjects3= [];
gdjs.LevelSelectCode.GDQuitGameObjects4= [];
gdjs.LevelSelectCode.GDBackIconObjects1= [];
gdjs.LevelSelectCode.GDBackIconObjects2= [];
gdjs.LevelSelectCode.GDBackIconObjects3= [];
gdjs.LevelSelectCode.GDBackIconObjects4= [];
gdjs.LevelSelectCode.GDSettingObjects1= [];
gdjs.LevelSelectCode.GDSettingObjects2= [];
gdjs.LevelSelectCode.GDSettingObjects3= [];
gdjs.LevelSelectCode.GDSettingObjects4= [];
gdjs.LevelSelectCode.GDCreditsBtnObjects1= [];
gdjs.LevelSelectCode.GDCreditsBtnObjects2= [];
gdjs.LevelSelectCode.GDCreditsBtnObjects3= [];
gdjs.LevelSelectCode.GDCreditsBtnObjects4= [];
gdjs.LevelSelectCode.GDlevelSelectBGObjects1= [];
gdjs.LevelSelectCode.GDlevelSelectBGObjects2= [];
gdjs.LevelSelectCode.GDlevelSelectBGObjects3= [];
gdjs.LevelSelectCode.GDlevelSelectBGObjects4= [];


gdjs.LevelSelectCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.LevelSelectCode.GDTransitionObjObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDTransitionObjObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDTransitionObjObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Backward", 0, null);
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
gdjs.copyArray(runtimeScene.getObjects("Level1Coins"), gdjs.LevelSelectCode.GDLevel1CoinsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Level1Title"), gdjs.LevelSelectCode.GDLevel1TitleObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel1TitleObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel1TitleObjects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level1").getChild("Title").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel1CoinsObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel1CoinsObjects2[i].getBehavior("Text").setText(gdjs.LevelSelectCode.GDLevel1CoinsObjects2[i].getBehavior("Text").getText() + (gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level1").getChild("CollectedCoins").getAsNumber()) + "/" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level1").getChild("TotalCoins").getAsNumber())));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Level1FastestTime"), gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2[i].getBehavior("Text").setText(gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2[i].getBehavior("Text").getText() + (gdjs.evtsExt__TimeFormatter__SecondsToHHMMSS000.func(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level1").getChild("FastestTime").getAsNumber(), null)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Level2Coins"), gdjs.LevelSelectCode.GDLevel2CoinsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Level2Title"), gdjs.LevelSelectCode.GDLevel2TitleObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel2TitleObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel2TitleObjects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level2").getChild("Title").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel2CoinsObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel2CoinsObjects2[i].getBehavior("Text").setText(gdjs.LevelSelectCode.GDLevel2CoinsObjects2[i].getBehavior("Text").getText() + (gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level2").getChild("CollectedCoins").getAsNumber()) + "/" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level2").getChild("TotalCoins").getAsNumber())));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level2").getChild("FastestTime")) != 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Level2FastestTime"), gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2[i].getBehavior("Text").setText(gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2[i].getBehavior("Text").getText() + (gdjs.evtsExt__TimeFormatter__SecondsToHHMMSS000.func(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level2").getChild("FastestTime").getAsNumber(), null)));
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Level3Coins"), gdjs.LevelSelectCode.GDLevel3CoinsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Level3Title"), gdjs.LevelSelectCode.GDLevel3TitleObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel3TitleObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel3TitleObjects2[i].getBehavior("Text").setText(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level3").getChild("Title").getAsString());
}
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel3CoinsObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel3CoinsObjects2[i].getBehavior("Text").setText(gdjs.LevelSelectCode.GDLevel3CoinsObjects2[i].getBehavior("Text").getText() + (gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level3").getChild("CollectedCoins").getAsNumber()) + "/" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level3").getChild("TotalCoins").getAsNumber())));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level3").getChild("FastestTime")) != 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Level3FastestTime"), gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2[i].getBehavior("Text").setText(gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2[i].getBehavior("Text").getText() + (gdjs.evtsExt__TimeFormatter__SecondsToHHMMSS000.func(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level1").getChild("FastestTime").getAsNumber(), null)));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level1").getChild("Unlocked"), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Level1LockedOverlay"), gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level2").getChild("Unlocked"), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Level2LockedOverlay"), gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects2);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects2.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Levels").getChild("Level3").getChild("Unlocked"), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Level3LockedOverlay"), gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorBoundariesObjects1Objects = Hashtable.newFrom({"CursorBoundaries": gdjs.LevelSelectCode.GDCursorBoundariesObjects1});
gdjs.LevelSelectCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30701900);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects3);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects3[i].activateBehavior("SmoothCamera", true);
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


};gdjs.LevelSelectCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30705068);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30706252);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setString("keyboard");
}
}

}


};gdjs.LevelSelectCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "keyboard");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsString() == "mouse");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].activateBehavior("SmoothCamera", false);
}
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].setCenterPositionInScene(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
{gdjs.evtsExt__EdgeScrollCamera__EnableEdgeScrollCamera.func(runtimeScene, true, null);
}
{gdjs.evtsExt__EdgeScrollCamera__ConfigureEdgeScrollCamera.func(runtimeScene, 100, 600, "", 1, "Constant speed", null);
}

{ //Subevents
gdjs.LevelSelectCode.eventsList2(runtimeScene);} //End of subevents
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel1CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel2CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel3CardObjects3Objects = Hashtable.newFrom({"Level1Card": gdjs.LevelSelectCode.GDLevel1CardObjects3, "Level2Card": gdjs.LevelSelectCode.GDLevel2CardObjects3, "Level3Card": gdjs.LevelSelectCode.GDLevel3CardObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel1LockedOverlayObjects3Objects = Hashtable.newFrom({"Level1LockedOverlay": gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel2LockedOverlayObjects3Objects = Hashtable.newFrom({"Level2LockedOverlay": gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel3LockedOverlayObjects3Objects = Hashtable.newFrom({"Level3LockedOverlay": gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects3});
gdjs.LevelSelectCode.asyncCallback30714164 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Level1Card"), gdjs.LevelSelectCode.GDLevel1CardObjects4);

gdjs.copyArray(asyncObjectsList.getObjects("Level2Card"), gdjs.LevelSelectCode.GDLevel2CardObjects4);

gdjs.copyArray(asyncObjectsList.getObjects("Level3Card"), gdjs.LevelSelectCode.GDLevel3CardObjects4);

{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, (gdjs.RuntimeObject.getVariableString(((gdjs.LevelSelectCode.GDLevel3CardObjects4.length === 0 ) ? ((gdjs.LevelSelectCode.GDLevel2CardObjects4.length === 0 ) ? ((gdjs.LevelSelectCode.GDLevel1CardObjects4.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.LevelSelectCode.GDLevel1CardObjects4[0].getVariables()) : gdjs.LevelSelectCode.GDLevel2CardObjects4[0].getVariables()) : gdjs.LevelSelectCode.GDLevel3CardObjects4[0].getVariables()).get("Level"))), false);
}
gdjs.LevelSelectCode.localVariables.length = 0;
}
gdjs.LevelSelectCode.idToCallbackMap.set(30714164, gdjs.LevelSelectCode.asyncCallback30714164);
gdjs.LevelSelectCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
for (const obj of gdjs.LevelSelectCode.GDLevel1CardObjects3) asyncObjectsList.addObject("Level1Card", obj);
for (const obj of gdjs.LevelSelectCode.GDLevel2CardObjects3) asyncObjectsList.addObject("Level2Card", obj);
for (const obj of gdjs.LevelSelectCode.GDLevel3CardObjects3) asyncObjectsList.addObject("Level3Card", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.LevelSelectCode.asyncCallback30714164(runtimeScene, asyncObjectsList)), 30714164, asyncObjectsList);
}
}

}


};gdjs.LevelSelectCode.eventsList5 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30712684);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.LevelSelectCode.GDTransitionObjObjects3);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDTransitionObjObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDTransitionObjObjects3[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.LevelSelectCode.eventsList4(runtimeScene);} //End of subevents
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects3});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel1CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel2CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel3CardObjects3Objects = Hashtable.newFrom({"Level1Card": gdjs.LevelSelectCode.GDLevel1CardObjects3, "Level2Card": gdjs.LevelSelectCode.GDLevel2CardObjects3, "Level3Card": gdjs.LevelSelectCode.GDLevel3CardObjects3});
gdjs.LevelSelectCode.eventsList6 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects3);
gdjs.copyArray(gdjs.LevelSelectCode.GDLevel1CardObjects2, gdjs.LevelSelectCode.GDLevel1CardObjects3);

gdjs.copyArray(runtimeScene.getObjects("Level1LockedOverlay"), gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects3);
gdjs.copyArray(gdjs.LevelSelectCode.GDLevel2CardObjects2, gdjs.LevelSelectCode.GDLevel2CardObjects3);

gdjs.copyArray(runtimeScene.getObjects("Level2LockedOverlay"), gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects3);
gdjs.copyArray(gdjs.LevelSelectCode.GDLevel3CardObjects2, gdjs.LevelSelectCode.GDLevel3CardObjects3);

gdjs.copyArray(runtimeScene.getObjects("Level3LockedOverlay"), gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects3);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel1CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel2CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel3CardObjects3Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel1LockedOverlayObjects3Objects, true, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel2LockedOverlayObjects3Objects, true, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel3LockedOverlayObjects3Objects, true, runtimeScene, true);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDLevel1CardObjects3 */
/* Reuse gdjs.LevelSelectCode.GDLevel2CardObjects3 */
/* Reuse gdjs.LevelSelectCode.GDLevel3CardObjects3 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel1CardObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel1CardObjects3[i].getBehavior("Animation").setAnimationName("Level1CardHover");
}
for(var i = 0, len = gdjs.LevelSelectCode.GDLevel2CardObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel2CardObjects3[i].getBehavior("Animation").setAnimationName("Level1CardHover");
}
for(var i = 0, len = gdjs.LevelSelectCode.GDLevel3CardObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel3CardObjects3[i].getBehavior("Animation").setAnimationName("Level1CardHover");
}
}

{ //Subevents
gdjs.LevelSelectCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects3);
gdjs.copyArray(gdjs.LevelSelectCode.GDLevel1CardObjects2, gdjs.LevelSelectCode.GDLevel1CardObjects3);

gdjs.copyArray(gdjs.LevelSelectCode.GDLevel2CardObjects2, gdjs.LevelSelectCode.GDLevel2CardObjects3);

gdjs.copyArray(gdjs.LevelSelectCode.GDLevel3CardObjects2, gdjs.LevelSelectCode.GDLevel3CardObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects3Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDLevel1CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel2CardObjects3ObjectsGDgdjs_9546LevelSelectCode_9546GDLevel3CardObjects3Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDLevel1CardObjects3 */
/* Reuse gdjs.LevelSelectCode.GDLevel2CardObjects3 */
/* Reuse gdjs.LevelSelectCode.GDLevel3CardObjects3 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDLevel1CardObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel1CardObjects3[i].getBehavior("Animation").setAnimationName("Level1Card");
}
for(var i = 0, len = gdjs.LevelSelectCode.GDLevel2CardObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel2CardObjects3[i].getBehavior("Animation").setAnimationName("Level1Card");
}
for(var i = 0, len = gdjs.LevelSelectCode.GDLevel3CardObjects3.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDLevel3CardObjects3[i].getBehavior("Animation").setAnimationName("Level1Card");
}
}
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDBackIconObjects1Objects = Hashtable.newFrom({"BackIcon": gdjs.LevelSelectCode.GDBackIconObjects1});
gdjs.LevelSelectCode.asyncCallback30719244 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 2);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "SaveSlotSelectMenu", false);
}
gdjs.LevelSelectCode.localVariables.length = 0;
}
gdjs.LevelSelectCode.idToCallbackMap.set(30719244, gdjs.LevelSelectCode.asyncCallback30719244);
gdjs.LevelSelectCode.eventsList7 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.LevelSelectCode.asyncCallback30719244(runtimeScene, asyncObjectsList)), 30719244, asyncObjectsList);
}
}

}


};gdjs.LevelSelectCode.eventsList8 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30717604);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.LevelSelectCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.LevelSelectCode.eventsList7(runtimeScene);} //End of subevents
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDChangeSaveSlotTextObjects1Objects = Hashtable.newFrom({"ChangeSaveSlotText": gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDQuitGameObjects1Objects = Hashtable.newFrom({"QuitGame": gdjs.LevelSelectCode.GDQuitGameObjects1});
gdjs.LevelSelectCode.eventsList9 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30722572);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDQuitGameTextObjects1Objects = Hashtable.newFrom({"QuitGameText": gdjs.LevelSelectCode.GDQuitGameTextObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDSettingObjects1Objects = Hashtable.newFrom({"Setting": gdjs.LevelSelectCode.GDSettingObjects1});
gdjs.LevelSelectCode.asyncCallback30727796 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "GameSettingsMenu", false);
}
gdjs.LevelSelectCode.localVariables.length = 0;
}
gdjs.LevelSelectCode.idToCallbackMap.set(30727796, gdjs.LevelSelectCode.asyncCallback30727796);
gdjs.LevelSelectCode.eventsList10 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.LevelSelectCode.asyncCallback30727796(runtimeScene, asyncObjectsList)), 30727796, asyncObjectsList);
}
}

}


};gdjs.LevelSelectCode.eventsList11 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30726644);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.LevelSelectCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.LevelSelectCode.eventsList10(runtimeScene);} //End of subevents
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDGameSettingsTextObjects1Objects = Hashtable.newFrom({"GameSettingsText": gdjs.LevelSelectCode.GDGameSettingsTextObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCreditsBtnObjects1Objects = Hashtable.newFrom({"CreditsBtn": gdjs.LevelSelectCode.GDCreditsBtnObjects1});
gdjs.LevelSelectCode.asyncCallback30732812 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Credits", false);
}
gdjs.LevelSelectCode.localVariables.length = 0;
}
gdjs.LevelSelectCode.idToCallbackMap.set(30732812, gdjs.LevelSelectCode.asyncCallback30732812);
gdjs.LevelSelectCode.eventsList12 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.LevelSelectCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.25), (runtimeScene) => (gdjs.LevelSelectCode.asyncCallback30732812(runtimeScene, asyncObjectsList)), 30732812, asyncObjectsList);
}
}

}


};gdjs.LevelSelectCode.eventsList13 = function(runtimeScene) {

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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(30731404);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.LevelSelectCode.GDTransitionObjObjects1);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), false);
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDTransitionObjObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDTransitionObjObjects1[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Forward", 0, null);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "MenuSelectSound2.wav", false, 100 * runtimeScene.getGame().getVariables().getFromIndex(0).getChild("soundFXVolume").getAsNumber(), 1);
}

{ //Subevents
gdjs.LevelSelectCode.eventsList12(runtimeScene);} //End of subevents
}

}


};gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.LevelSelectCode.GDCursorObjects1});
gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCreditsTextObjects1Objects = Hashtable.newFrom({"CreditsText": gdjs.LevelSelectCode.GDCreditsTextObjects1});
gdjs.LevelSelectCode.eventsList14 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.LevelSelectCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.LevelSelectCode.GDCursorObjects1.length !== 0 ? gdjs.LevelSelectCode.GDCursorObjects1[0] : null), true, "", 0);
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorBoundariesObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorBoundariesObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].hide();
}
}
{gdjs.evtTools.window.setGameResolutionSize(runtimeScene, 1920, 1080);
}

{ //Subevents
gdjs.LevelSelectCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BlueFlame"), gdjs.LevelSelectCode.GDBlueFlameObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("CursorBoundaries"), gdjs.LevelSelectCode.GDCursorBoundariesObjects1);
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 1536, "", 0);
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].separateFromObjectsList(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorBoundariesObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.LevelSelectCode.GDBlueFlameObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDBlueFlameObjects1[i].setPosition((( gdjs.LevelSelectCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.LevelSelectCode.GDCursorObjects1[0].getCenterXInScene()),(( gdjs.LevelSelectCode.GDCursorObjects1.length === 0 ) ? 0 :gdjs.LevelSelectCode.GDCursorObjects1[0].getCenterYInScene()) + 10);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Gamepads__C_Axis_pushed.func(runtimeScene, 1, "Left", "Any", null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateStick(gdjs.evtsExt__Gamepads__StickAngle.func(runtimeScene, 1, "Left", null), gdjs.evtsExt__Gamepads__StickForce.func(runtimeScene, 1, "Left", null));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateUpKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateDownKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateLeftKey();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.LevelSelectCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCursorObjects1[i].getBehavior("TopDownMovement").simulateRightKey();
}
}
}

}


{


gdjs.LevelSelectCode.eventsList3(runtimeScene);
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

gdjs.copyArray(runtimeScene.getObjects("Level1Card"), gdjs.LevelSelectCode.GDLevel1CardObjects1);
gdjs.copyArray(runtimeScene.getObjects("Level2Card"), gdjs.LevelSelectCode.GDLevel2CardObjects1);
gdjs.copyArray(runtimeScene.getObjects("Level3Card"), gdjs.LevelSelectCode.GDLevel3CardObjects1);

gdjs.LevelSelectCode.forEachTotalCount2 = 0;
gdjs.LevelSelectCode.forEachObjects2.length = 0;
gdjs.LevelSelectCode.forEachCount0_2 = gdjs.LevelSelectCode.GDLevel1CardObjects1.length;
gdjs.LevelSelectCode.forEachTotalCount2 += gdjs.LevelSelectCode.forEachCount0_2;
gdjs.LevelSelectCode.forEachObjects2.push.apply(gdjs.LevelSelectCode.forEachObjects2,gdjs.LevelSelectCode.GDLevel1CardObjects1);
gdjs.LevelSelectCode.forEachCount1_2 = gdjs.LevelSelectCode.GDLevel2CardObjects1.length;
gdjs.LevelSelectCode.forEachTotalCount2 += gdjs.LevelSelectCode.forEachCount1_2;
gdjs.LevelSelectCode.forEachObjects2.push.apply(gdjs.LevelSelectCode.forEachObjects2,gdjs.LevelSelectCode.GDLevel2CardObjects1);
gdjs.LevelSelectCode.forEachCount2_2 = gdjs.LevelSelectCode.GDLevel3CardObjects1.length;
gdjs.LevelSelectCode.forEachTotalCount2 += gdjs.LevelSelectCode.forEachCount2_2;
gdjs.LevelSelectCode.forEachObjects2.push.apply(gdjs.LevelSelectCode.forEachObjects2,gdjs.LevelSelectCode.GDLevel3CardObjects1);
for (gdjs.LevelSelectCode.forEachIndex2 = 0;gdjs.LevelSelectCode.forEachIndex2 < gdjs.LevelSelectCode.forEachTotalCount2;++gdjs.LevelSelectCode.forEachIndex2) {
gdjs.LevelSelectCode.GDLevel1CardObjects2.length = 0;

gdjs.LevelSelectCode.GDLevel2CardObjects2.length = 0;

gdjs.LevelSelectCode.GDLevel3CardObjects2.length = 0;


if (gdjs.LevelSelectCode.forEachIndex2 < gdjs.LevelSelectCode.forEachCount0_2) {
    gdjs.LevelSelectCode.GDLevel1CardObjects2.push(gdjs.LevelSelectCode.forEachObjects2[gdjs.LevelSelectCode.forEachIndex2]);
}
else if (gdjs.LevelSelectCode.forEachIndex2 < gdjs.LevelSelectCode.forEachCount0_2+gdjs.LevelSelectCode.forEachCount1_2) {
    gdjs.LevelSelectCode.GDLevel2CardObjects2.push(gdjs.LevelSelectCode.forEachObjects2[gdjs.LevelSelectCode.forEachIndex2]);
}
else if (gdjs.LevelSelectCode.forEachIndex2 < gdjs.LevelSelectCode.forEachCount0_2+gdjs.LevelSelectCode.forEachCount1_2+gdjs.LevelSelectCode.forEachCount2_2) {
    gdjs.LevelSelectCode.GDLevel3CardObjects2.push(gdjs.LevelSelectCode.forEachObjects2[gdjs.LevelSelectCode.forEachIndex2]);
}
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.LevelSelectCode.eventsList6(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("BackIcon"), gdjs.LevelSelectCode.GDBackIconObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDBackIconObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ChangeSaveSlotText"), gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDChangeSaveSlotTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuitGame"), gdjs.LevelSelectCode.GDQuitGameObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDQuitGameObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList9(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("QuitGameText"), gdjs.LevelSelectCode.GDQuitGameTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDQuitGameTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDQuitGameTextObjects1 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDQuitGameTextObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDQuitGameTextObjects1[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Setting"), gdjs.LevelSelectCode.GDSettingObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDSettingObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList11(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("GameSettingsText"), gdjs.LevelSelectCode.GDGameSettingsTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDGameSettingsTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDGameSettingsTextObjects1 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDGameSettingsTextObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDGameSettingsTextObjects1[i].setColor("255;255;255");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CreditsBtn"), gdjs.LevelSelectCode.GDCreditsBtnObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCreditsBtnObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.LevelSelectCode.eventsList13(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CreditsText"), gdjs.LevelSelectCode.GDCreditsTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.LevelSelectCode.GDCursorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCursorObjects1Objects, gdjs.LevelSelectCode.mapOfGDgdjs_9546LevelSelectCode_9546GDCreditsTextObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.LevelSelectCode.GDCreditsTextObjects1 */
{for(var i = 0, len = gdjs.LevelSelectCode.GDCreditsTextObjects1.length ;i < len;++i) {
    gdjs.LevelSelectCode.GDCreditsTextObjects1[i].setColor("255;255;255");
}
}
}

}


};

gdjs.LevelSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LevelSelectCode.GDCursorObjects1.length = 0;
gdjs.LevelSelectCode.GDCursorObjects2.length = 0;
gdjs.LevelSelectCode.GDCursorObjects3.length = 0;
gdjs.LevelSelectCode.GDCursorObjects4.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects1.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects2.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects3.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects4.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects1.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects2.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects3.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects4.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects1.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects2.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects3.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects4.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects1.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects2.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects3.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects4.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects2.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects3.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects4.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects1.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects2.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects3.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects4.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects1.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects2.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects3.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects4.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects1.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects2.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects3.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects4.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects4.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects1.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects2.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects3.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects4.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects1.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects2.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects3.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects4.length = 0;
gdjs.LevelSelectCode.GDSettingObjects1.length = 0;
gdjs.LevelSelectCode.GDSettingObjects2.length = 0;
gdjs.LevelSelectCode.GDSettingObjects3.length = 0;
gdjs.LevelSelectCode.GDSettingObjects4.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects1.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects2.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects3.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects4.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects1.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects2.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects3.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects4.length = 0;

gdjs.LevelSelectCode.eventsList14(runtimeScene);
gdjs.LevelSelectCode.GDCursorObjects1.length = 0;
gdjs.LevelSelectCode.GDCursorObjects2.length = 0;
gdjs.LevelSelectCode.GDCursorObjects3.length = 0;
gdjs.LevelSelectCode.GDCursorObjects4.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects1.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects2.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects3.length = 0;
gdjs.LevelSelectCode.GDCursorBoundariesObjects4.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects1.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects2.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects3.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTextObjects4.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects1.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects2.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects3.length = 0;
gdjs.LevelSelectCode.GDBlueFlameObjects4.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects1.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects2.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects3.length = 0;
gdjs.LevelSelectCode.GDTransitionObjObjects4.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects1.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects2.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects3.length = 0;
gdjs.LevelSelectCode.GDChangeSaveSlotTextObjects4.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects1.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects2.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects3.length = 0;
gdjs.LevelSelectCode.GDGameSettingsTextObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1ImageObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1CardObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1TitleObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1CoinsObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1FastestTimeObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2CardObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2ImageObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2TitleObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2CoinsObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2FastestTimeObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel1LockedOverlayObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel2LockedOverlayObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3CardObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3LockedOverlayObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3ImageObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3TitleObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3CoinsObjects4.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects1.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects2.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects3.length = 0;
gdjs.LevelSelectCode.GDLevel3FastestTimeObjects4.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects1.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects2.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects3.length = 0;
gdjs.LevelSelectCode.GDCreditsTextObjects4.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects1.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects2.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects3.length = 0;
gdjs.LevelSelectCode.GDQuitGameTextObjects4.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects1.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects2.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects3.length = 0;
gdjs.LevelSelectCode.GDLevelSelectTitleObjects4.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects1.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects2.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects3.length = 0;
gdjs.LevelSelectCode.GDQuitGameObjects4.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects1.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects2.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects3.length = 0;
gdjs.LevelSelectCode.GDBackIconObjects4.length = 0;
gdjs.LevelSelectCode.GDSettingObjects1.length = 0;
gdjs.LevelSelectCode.GDSettingObjects2.length = 0;
gdjs.LevelSelectCode.GDSettingObjects3.length = 0;
gdjs.LevelSelectCode.GDSettingObjects4.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects1.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects2.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects3.length = 0;
gdjs.LevelSelectCode.GDCreditsBtnObjects4.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects1.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects2.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects3.length = 0;
gdjs.LevelSelectCode.GDlevelSelectBGObjects4.length = 0;


return;

}

gdjs['LevelSelectCode'] = gdjs.LevelSelectCode;
