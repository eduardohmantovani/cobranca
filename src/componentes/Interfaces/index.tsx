export interface CreateContratoDto {
  contractCode: string;
  type: string;
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  number: string;
  complement?: string;
}



export interface Contrato {
  id: number;
  contractCode: string;
  type: string;
  cpfCnpj: string;
  companyName: string;
  companyCode: string;
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  number: string;
  state: string;
  complemento?: string;
  startDate:string;
  endDate:string;
}

export interface CreateInquilinoPayload {

  cpfCnpj: string;
  phone: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
}


export interface Inquilino{
  id:number;
  cpfcnpj:string;
  userid:number;
  phone:string;
  user:RegisterUserDto;
  enderecoid:number;
  endereco:Endereco;
}

export interface Endereco{
  logradouro:string;
  numero:string;
  complemento:string;
  bairro:string;
  cidade:string;
  uf:string;
  cep:string;
}

export type AccessType = "Sistema" | "Inquilino";

export interface RegisterUserDto {
  name: string;
  email: string;
  accessType: AccessType;
  password?: string;
  cpfCnpj?: string;
  phone?: string;

}

export interface UsuarioDTo {
  id:number,
  name: string;
  email: string;
  type: "Sistema" | "Inquilino";
  active:boolean;
  dateCreated:Date;
  Inquilino:Inquilino;
}

export type InquilinoAtivoDto = {
  inquilinoId: number;
  nome: string;
  documento: string;
};


export type CreateContratoForm = {
  contractCode: string;
  tenantId: number | null;
  type: string;
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  number: string;
  state: string;
  complement: string;
  startDate: string;
  endDate: string;

  rentAmount: number | null;
  dueDay: number;
  finePercentage: number;
  interestPercentage: number;
  generateBillingAutomatically: boolean;
  // ========================
  // Itens adicionais
  // ========================
  additionalCharges: AdditionalCharge[];
};

export interface AdditionalCharge {
  description: string;
  amount: number;
  recurrenceType: RecurrenceType;

  // usado quando monthly ou fixedMonths
  startDate?: string;

  // usado quando fixedMonths
  numberOfMonths?: number;
}
export type RecurrenceType = "monthly" | "fixedMonths" | "single";