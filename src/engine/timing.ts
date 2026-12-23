/** The distinct numbers of frames a cut can be held for, using the exporter's timing (cut = floor(time * cps)). */
export function framesPerCut(cps: number, fps: number): number[] {
  const held = new Set<number>()
  let cut = 0
  let run = 0
  // Whole seconds repeat the same pattern, so one second (plus the frame that closes it) covers every case.
  for (let i = 0; i <= fps; i++) {
    const c = Math.floor((i / fps) * cps)
    if (c !== cut) {
      held.add(run)
      cut = c
      run = 0
    }
    run++
  }
  return [...held].sort((a, b) => a - b)
}
