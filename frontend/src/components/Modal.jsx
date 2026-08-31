export default function Modal({ titulo, aberto, aoFechar, children, largura = 520 }) {
  if (!aberto) return null;
  return (
    <div className="modal-overlay" onMouseDown={aoFechar}>
      <div
        className="modal"
        style={{ maxWidth: largura }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>{titulo}</h3>
          <button className="modal-close" onClick={aoFechar} aria-label="Fechar">×</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
