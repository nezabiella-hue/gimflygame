gdjs.CreditsCode = {};
gdjs.CreditsCode.localVariables = [];
gdjs.CreditsCode.idToCallbackMap = new Map();
gdjs.CreditsCode.GDCreditsTextObjects1= [];
gdjs.CreditsCode.GDCreditsTextObjects2= [];
gdjs.CreditsCode.GDCreditsTextObjects3= [];
gdjs.CreditsCode.GDSkipTextObjects1= [];
gdjs.CreditsCode.GDSkipTextObjects2= [];
gdjs.CreditsCode.GDSkipTextObjects3= [];
gdjs.CreditsCode.GDTransitionObjObjects1= [];
gdjs.CreditsCode.GDTransitionObjObjects2= [];
gdjs.CreditsCode.GDTransitionObjObjects3= [];
gdjs.CreditsCode.GDcreditsObjects1= [];
gdjs.CreditsCode.GDcreditsObjects2= [];
gdjs.CreditsCode.GDcreditsObjects3= [];
gdjs.CreditsCode.GDCreditsBGObjects1= [];
gdjs.CreditsCode.GDCreditsBGObjects2= [];
gdjs.CreditsCode.GDCreditsBGObjects3= [];


gdjs.CreditsCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("TransitionObj"), gdjs.CreditsCode.GDTransitionObjObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDTransitionObjObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDTransitionObjObjects2[i].getBehavior("FlashTransitionPainter").PaintEffect("0;0;0", 0.25, "Flash", "Backward", 0, null);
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


};gdjs.CreditsCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SkipText"), gdjs.CreditsCode.GDSkipTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("credits"), gdjs.CreditsCode.GDcreditsObjects1);
{for(var i = 0, len = gdjs.CreditsCode.GDcreditsObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDcreditsObjects1[i].addForce(0, -100, 1);
}
}
{for(var i = 0, len = gdjs.CreditsCode.GDSkipTextObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDSkipTextObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}

{ //Subevents
gdjs.CreditsCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getScene().getVariables().getFromIndex(0), true);
if (isConditionTrue_0) {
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(31073748);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "LevelSelect", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getScene().getVariables().getFromIndex(0), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyReleased(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtsExt__Gamepads__C_any_button_released.func(runtimeScene, 1, null);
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
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(31075436);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SkipText"), gdjs.CreditsCode.GDSkipTextObjects1);
{for(var i = 0, len = gdjs.CreditsCode.GDSkipTextObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDSkipTextObjects1[i].getBehavior("Opacity").setOpacity(255);
}
}
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getScene().getVariables().getFromIndex(0), true);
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
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(3), true);
}
}

}


};

gdjs.CreditsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CreditsCode.GDCreditsTextObjects1.length = 0;
gdjs.CreditsCode.GDCreditsTextObjects2.length = 0;
gdjs.CreditsCode.GDCreditsTextObjects3.length = 0;
gdjs.CreditsCode.GDSkipTextObjects1.length = 0;
gdjs.CreditsCode.GDSkipTextObjects2.length = 0;
gdjs.CreditsCode.GDSkipTextObjects3.length = 0;
gdjs.CreditsCode.GDTransitionObjObjects1.length = 0;
gdjs.CreditsCode.GDTransitionObjObjects2.length = 0;
gdjs.CreditsCode.GDTransitionObjObjects3.length = 0;
gdjs.CreditsCode.GDcreditsObjects1.length = 0;
gdjs.CreditsCode.GDcreditsObjects2.length = 0;
gdjs.CreditsCode.GDcreditsObjects3.length = 0;
gdjs.CreditsCode.GDCreditsBGObjects1.length = 0;
gdjs.CreditsCode.GDCreditsBGObjects2.length = 0;
gdjs.CreditsCode.GDCreditsBGObjects3.length = 0;

gdjs.CreditsCode.eventsList1(runtimeScene);
gdjs.CreditsCode.GDCreditsTextObjects1.length = 0;
gdjs.CreditsCode.GDCreditsTextObjects2.length = 0;
gdjs.CreditsCode.GDCreditsTextObjects3.length = 0;
gdjs.CreditsCode.GDSkipTextObjects1.length = 0;
gdjs.CreditsCode.GDSkipTextObjects2.length = 0;
gdjs.CreditsCode.GDSkipTextObjects3.length = 0;
gdjs.CreditsCode.GDTransitionObjObjects1.length = 0;
gdjs.CreditsCode.GDTransitionObjObjects2.length = 0;
gdjs.CreditsCode.GDTransitionObjObjects3.length = 0;
gdjs.CreditsCode.GDcreditsObjects1.length = 0;
gdjs.CreditsCode.GDcreditsObjects2.length = 0;
gdjs.CreditsCode.GDcreditsObjects3.length = 0;
gdjs.CreditsCode.GDCreditsBGObjects1.length = 0;
gdjs.CreditsCode.GDCreditsBGObjects2.length = 0;
gdjs.CreditsCode.GDCreditsBGObjects3.length = 0;


return;

}

gdjs['CreditsCode'] = gdjs.CreditsCode;
