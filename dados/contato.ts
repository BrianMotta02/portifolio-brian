export const numeroWhatsapp = '5551998160686'

export function montarLinkWhatsapp(mensagem: string): string {
  const mensagemCodificada = encodeURIComponent(mensagem)
  return `https://wa.me/${numeroWhatsapp}?text=${mensagemCodificada}`
}
