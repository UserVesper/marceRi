// Configurações de contato do ateliê
export const CONTATO_ATELIE = {
  telefone: "(11) 94071-0139",
  email: "contato@ferrerlim.com.br",
  cidade: "São Paulo — SP (Visitas sob agendamento prévio)",
  get whatsappLink(): string {
    const digitos = this.telefone.replace(/\D/g, "");
    return digitos.startsWith("55") ? digitos : `55${digitos}`;
  }
};
