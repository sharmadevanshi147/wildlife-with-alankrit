export function MessagePreview({ text }: { text: string }) {
  return (
    <div>
      <h3 className="h-md">Your message</h3>
      <p className="mt-2 text-mist">This opens in WhatsApp. Nothing is sent until you press send there.</p>
      <div className="mt-6 whitespace-pre-line break-words rounded-2xl rounded-tr-sm bg-[#17402d] p-5 leading-relaxed">{text}</div>
    </div>
  );
}
