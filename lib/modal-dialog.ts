/** Open a native dialog safely, including an existing non-modal open state. */
export function mountModalDialog(node: HTMLDialogElement | null): () => void {
  if (!node || !node.isConnected) return () => {}

  // `open` alone does not mean the dialog is modal. showModal() rejects a
  // non-modal dialog; close that state before entering the modal top layer.
  if (node.open && !node.matches(':modal')) node.close()
  if (!node.open) node.showModal()

  // Capture the element, because React can clear the ref before cleanup.
  return () => { if (node.open) node.close() }
}
