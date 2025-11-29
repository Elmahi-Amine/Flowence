export const OperationTypes ={
    PURCHASE:"purchase",
    SALE :"sale",
    RETURN :"return ",
    EDIT :"edit"
} as const;
export type OperationType = (typeof OperationTypes)[keyof typeof OperationTypes];

export type Operation ={
    id:number, 
    name:string,
    description:string,
    partner:string,
    date:string,
    type: OperationType, 
    documentPath:string 
}