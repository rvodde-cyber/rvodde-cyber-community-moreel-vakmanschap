/** Zet *tekst* (markdown-cursief uit het publicatiepakket) om naar <em>, zonder de tekst te wijzigen. */
export default function InlineCursief({ tekst }) {
  if (!tekst) return null;
  const delen = String(tekst).split(/\*([^*]+)\*/g);
  return delen.map((deel, i) => (i % 2 === 1 ? <em key={i}>{deel}</em> : deel));
}
