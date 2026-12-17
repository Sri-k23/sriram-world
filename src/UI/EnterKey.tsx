/** "↵ Enter" key chip for primary buttons: tells keyboard users they can just press Enter. Hidden on touch screens. */
export function EnterKey() {
  return <kbd className="enter-key k-desk" aria-hidden="true">↵ Enter</kbd>;
}
