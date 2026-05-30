// MusicEngine — audio disabled for debugging
// All functions are no-ops that return immediately

export async function createMenuMusic() {
  return { start: () => {}, stop: () => {}, dispose: () => {} };
}

export async function createGameplayMusic() {
  return { start: () => {}, stop: () => {}, dispose: () => {}, duck: () => {}, unduck: () => {}, isDucked: () => false };
}

export async function playCoinSound() {}
export async function playBuildSound() {}
export async function playErrorSound() {}
export async function playSuccessSound() {}
export async function playTaskComplete() {}
export async function playClickSound() {}
