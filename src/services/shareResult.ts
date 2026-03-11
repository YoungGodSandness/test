export type ShareMethod = 'native' | 'clipboard' | 'unsupported'

export interface ShareResult {
  method: ShareMethod
  message: string
}

export async function shareGameResult(rounds: number): Promise<ShareResult> {
  const message = `My phone guessed my number in ${rounds} rounds in the Guess My Number game.`

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    await navigator.share({
      title: 'Guess My Number',
      text: message,
    })

    return {
      method: 'native',
      message: 'Share dialog opened.',
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(message)

    return {
      method: 'clipboard',
      message: 'Result copied to clipboard.',
    }
  }

  return {
    method: 'unsupported',
    message,
  }
}
