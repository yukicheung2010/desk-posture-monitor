input.onGesture(Gesture.LogoUp, function () {
    basic.clearScreen()
    music.stopAllSounds()
})
input.onGesture(Gesture.ScreenUp, function () {
    basic.showLeds(`
        # . . . #
        . # . # .
        . # . # .
        . . . . .
        # # # # #
        `)
    music.setVolume(179)
    music.play(music.stringPlayable("B A G A G F A C5 ", 120), music.PlaybackMode.LoopingInBackground)
})
