import { useCallback, useEffect, useMemo, useState } from 'react'
import { LoadingScreen } from './components/LoadingScreen'
import { ProfileEditDialog } from './components/ProfileEditDialog'
import { useGuessGame } from './hooks/useGuessGame'
import { GuessingPage } from './pages/GuessingPage'
import { IntroPage } from './pages/IntroPage'
import { LandingPage } from './pages/LandingPage'
import { NumberInputPage } from './pages/NumberInputPage'
import { ResultPage } from './pages/ResultPage'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [playerProfile, setPlayerProfile] = useState<{ name: string; avatar: string } | null>(null)
  const [showIntro, setShowIntro] = useState(false)
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false)
  const { state, startGame, guessActions, restartGame, acknowledgeError } = useGuessGame()

  useEffect(() => {
    // Pick a random global theme for the body
    const themes = ['theme-yellow', 'theme-cyan', 'theme-pink', 'theme-green']
    const selectedTheme = themes[Math.floor(Math.random() * themes.length)]
    document.body.classList.add(selectedTheme)

    // Simulate an initial app loading state to show off the playful loader
    const timer = window.setTimeout(() => setIsLoading(false), 2000)
    return () => {
      window.clearTimeout(timer)
      document.body.classList.remove(selectedTheme)
    }
  }, [])

  const openProfileEditor = useCallback(() => setIsProfileDialogOpen(true), [])
  const closeProfileEditor = useCallback(() => setIsProfileDialogOpen(false), [])
  const saveProfile = useCallback((name: string, avatar: string) => {
    setPlayerProfile({ name, avatar })
    setIsProfileDialogOpen(false)
  }, [])

  const profileDialog = useMemo(() => {
    if (!playerProfile || !isProfileDialogOpen) {
      return null
    }

    return (
      <ProfileEditDialog
        initialName={playerProfile.name}
        initialAvatar={playerProfile.avatar}
        onClose={closeProfileEditor}
        onSave={saveProfile}
      />
    )
  }, [closeProfileEditor, isProfileDialogOpen, playerProfile, saveProfile])

  if (isLoading) {
    return <LoadingScreen />
  }

  if (!playerProfile) {
    return (
      <LandingPage
        onStart={(name, avatar) => {
          setPlayerProfile({ name, avatar })
          setShowIntro(true)
        }}
      />
    )
  }

  if (showIntro) {
    return <IntroPage avatar={playerProfile.avatar} onDone={() => setShowIntro(false)} />
  }

  if (state.phase === 'input') {
    return (
      <>
        <NumberInputPage
          min={state.minNumber}
          max={state.maxNumber}
          profileName={playerProfile.name}
          profileAvatar={playerProfile.avatar}
          onOpenProfileEditor={openProfileEditor}
          onConfirm={startGame}
        />
        {profileDialog}
      </>
    )
  }

  if (state.phase === 'guessing' && state.currentGuess !== null) {
    return (
      <>
        <GuessingPage
          currentGuess={state.currentGuess}
          history={state.history}
          errorMessage={state.errorMessage}
          cheatingCount={state.cheatingCount}
          profileName={playerProfile.name}
          profileAvatar={playerProfile.avatar}
          onOpenProfileEditor={openProfileEditor}
          onHigher={guessActions.higher}
          onLower={guessActions.lower}
          onAcknowledgeCheating={acknowledgeError}
        />
        {profileDialog}
      </>
    )
  }

  if (state.targetNumber === null) {
    return (
      <>
        <NumberInputPage
          min={state.minNumber}
          max={state.maxNumber}
          profileName={playerProfile.name}
          profileAvatar={playerProfile.avatar}
          onOpenProfileEditor={openProfileEditor}
          onConfirm={startGame}
        />
        {profileDialog}
      </>
    )
  }

  return (
    <>
      <ResultPage
        rounds={state.rounds}
        targetNumber={state.targetNumber}
        name={playerProfile.name}
        avatar={playerProfile.avatar}
        onOpenProfileEditor={openProfileEditor}
        onRestart={restartGame}
      />
      {profileDialog}
    </>
  )
}

export default App
