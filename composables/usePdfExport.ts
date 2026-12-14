export const usePdfExport = () => {
  const exportPdf = (): void => {
    window.print()
  }

  return { exportPdf }
}