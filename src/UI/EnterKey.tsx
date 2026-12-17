/** "↵ Enter" key chip for primary buttons: tells keyboard users they can just press Enter. Hidden on touch screens.
 *  `symbol` shows just "↵" for tight buttons. */
export function EnterKey({ symbol = false }: { symbol?: boolean }) {
  return <kbd className={`enter-key k-desk ${symbol ? "symbol" : ""}`} aria-hidden="true">{symbol ? "↵" : "↵ Enter"}</kbd>;
}
