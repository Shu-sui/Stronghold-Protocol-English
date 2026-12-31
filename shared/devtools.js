// i18n-ignore-file: Chinese labels for the local host's developer tools and mock switcher.
// Keep the console's direct links and the mock's phase buttons on the same catalogue.
export const DEV_PAGES = [
  ['game-mock.html', 'Match Interface Mock', 'Switch between match start, Strategy, preparation, battle and results to preview the real interface with mock data.'],
  ['sim-check.html', 'Battle Simulation Check', 'Checks that the browser battle simulation matches the reference results; check data must be generated first.'],
  ['render-demo.html', 'Battlefield Render Preview', 'Plays recorded battles to check the board, camera, Operator models and animations.'],
  ['fx-viewer.html', 'Official Effects Viewer', 'Preview official battle effects by effect key, Operator or skill; needs the matching assets.'],
  ['battle-perf.html', 'Battle Performance Test', 'Runs heavy battle scenes to observe frame rate and timing.'],
  ['uikit.html', 'UI Component Gallery', 'View the styles and states of buttons, panels, icons and other components.'],
];

export const DEV_SCENES = [
  ['Confirm match information', 'INFO_CHECK', ''],
  ['Choose Strategy (Team)', 'BAND_DRAFT', ''],
  ['Choose Strategy (Solo)', 'BAND_DRAFT', 'solo'],
  ['Protocol start animation', 'BATTLE_CHECK', ''],
  ['Rest Phase · Normal preparation', 'PREP', ''],
  ['Rest Phase · Promotion reward', 'PREP', 'reward'],
  ['Rest Phase · Temporary Bench', 'PREP', 'temp'],
  ['Rest Phase · Shop frozen', 'PREP', 'frozen'],
  ['Rest Phase · Eliminated', 'PREP', 'dead'],
  ['Leader battle preparation · Left', 'PREP', 'boss'],
  ['Leader battle preparation · Right', 'PREP', 'bossR'],
  ['Standard Simulation · Shapeshifter and Harmony', 'PREP', 'funny,morph,harmony'],
  ['Improv draft · Bounty', 'SP_DRAFT', 'bounty'],
  ['Improv draft · Supplies', 'SP_DRAFT', 'supply'],
  ['Improv draft · Secret Shop', 'SP_DRAFT', 'shop'],
  ['Improv draft · Tactical Decision', 'SP_DRAFT', 'tactic'],
  ['Improv draft · Solo Simulation', 'SP_DRAFT', 'solo'],
  ['Battle Phase', 'COMBAT', ''],
  ['Battle Phase · Finished', 'COMBAT', 'done'],
  ['Unite Phase', 'UNITE', ''],
  ['Unite Phase · Leak count', 'UNITE', 'leaker'],
  ['Round battle settlement', 'SETTLE', ''],
  ['Final Assault', 'FINAL_ASSAULT', ''],
  ['Final Assault · Almost out of time', 'FINAL_ASSAULT', 'overtime'],
  ['Final Assault · Overtime LP loss', 'FINAL_ASSAULT', 'drain'],
  ['Hidden Core', 'HIDDEN_CORE', ''],
  ['Solo Simulation · Actions while paused', 'COMBAT', 'solo'],
  ['Solo Simulation · Final Assault paused', 'FINAL_ASSAULT', 'solo,paused'],
  ['Victory results', 'RESULT', ''],
  ['Defeat results', 'RESULT', 'defeat'],
];

export function devSceneUrl(phase, variant = '') {
  return `/dev/game-mock.html?phase=${encodeURIComponent(phase)}${variant ? `&variant=${encodeURIComponent(variant)}` : ''}`;
}
